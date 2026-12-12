CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT CASE
    WHEN auth.uid() IS NOT NULL AND _user_id IS DISTINCT FROM auth.uid()
         AND NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin')
      THEN false
    ELSE EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
  END;
$$;

CREATE OR REPLACE FUNCTION public.has_active_subscription(user_uuid uuid, check_env text DEFAULT 'live'::text)
 RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path TO 'public'
AS $$
  select case
    when auth.uid() is not null and user_uuid is distinct from auth.uid()
         and not exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
      then false
    else exists (
      select 1 from public.subscriptions
      where user_id = user_uuid and environment = check_env
      and ((status in ('active','trialing') and (current_period_end is null or current_period_end > now()))
           or (status = 'canceled' and current_period_end > now())))
  end;
$$;

CREATE OR REPLACE FUNCTION public.spend_for_feature(_user uuid, _feature text, _meta jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_cost int; v_have int; v_ok boolean;
BEGIN
  IF auth.uid() IS NOT NULL AND _user IS DISTINCT FROM auth.uid() THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'forbidden');
  END IF;
  SELECT cost INTO v_cost FROM credit_costs WHERE feature_key = _feature AND active = true;
  IF v_cost IS NULL THEN RETURN jsonb_build_object('ok', false, 'reason', 'unknown_feature'); END IF;
  SELECT balance INTO v_have FROM user_credits WHERE user_id = _user;
  v_have := COALESCE(v_have, 0);
  IF v_have < v_cost THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'insufficient', 'needed', v_cost, 'have', v_have);
  END IF;
  v_ok := public.spend_credits(_user, v_cost, 'feature:' || _feature, _meta || jsonb_build_object('feature', _feature));
  IF NOT v_ok THEN RETURN jsonb_build_object('ok', false, 'reason', 'spend_failed'); END IF;
  SELECT balance INTO v_have FROM user_credits WHERE user_id = _user;
  RETURN jsonb_build_object('ok', true, 'spent', v_cost, 'balance', v_have);
END;
$function$;

-- Live room host can only be set once, to the caller.
CREATE OR REPLACE FUNCTION public.guard_live_room_host()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    IF NEW.host_user_id IS NOT NULL AND NEW.host_user_id <> auth.uid() THEN
      RAISE EXCEPTION 'host must be the caller';
    END IF;
  ELSIF NEW.host_user_id IS DISTINCT FROM OLD.host_user_id THEN
    IF OLD.host_user_id IS NOT NULL OR NEW.host_user_id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'room host cannot be changed';
    END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS guard_live_room_host ON public.live_room_state;
CREATE TRIGGER guard_live_room_host BEFORE INSERT OR UPDATE ON public.live_room_state
  FOR EACH ROW EXECUTE FUNCTION public.guard_live_room_host();

DROP POLICY IF EXISTS "host deletes state" ON public.live_room_state;
CREATE POLICY "host deletes state" ON public.live_room_state FOR DELETE TO authenticated
  USING (host_user_id = (select auth.uid()) AND public.is_room_member(room_code));

-- Free plan quotas enforced in the database.
CREATE OR REPLACE FUNCTION public.enforce_wallet_quota()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_premium_access(NEW.user_id) THEN RETURN NEW; END IF;
  IF TG_TABLE_NAME = 'wallets' THEN
    IF (SELECT count(*) FROM public.wallets WHERE user_id = NEW.user_id) >= 1 THEN
      RAISE EXCEPTION 'free wallet limit reached';
    END IF;
  ELSE
    IF (SELECT count(*) FROM public.wallet_expenses WHERE user_id = NEW.user_id
          AND created_at >= date_trunc('month', now())) >= 20 THEN
      RAISE EXCEPTION 'free monthly expense limit reached';
    END IF;
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.enforce_wallet_quota() FROM public, anon, authenticated;
DROP TRIGGER IF EXISTS enforce_wallet_quota ON public.wallets;
CREATE TRIGGER enforce_wallet_quota BEFORE INSERT ON public.wallets FOR EACH ROW EXECUTE FUNCTION public.enforce_wallet_quota();
DROP TRIGGER IF EXISTS enforce_expense_quota ON public.wallet_expenses;
CREATE TRIGGER enforce_expense_quota BEFORE INSERT ON public.wallet_expenses FOR EACH ROW EXECUTE FUNCTION public.enforce_wallet_quota();

-- Widget price bounds.
CREATE OR REPLACE FUNCTION public.validate_widget_price()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.itinerary_price IS NOT NULL AND (NEW.itinerary_price < 0.01 OR NEW.itinerary_price > 999999.99) THEN
    RAISE EXCEPTION 'invalid itinerary price';
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS validate_widget_price ON public.trip_widgets;
CREATE TRIGGER validate_widget_price BEFORE INSERT OR UPDATE ON public.trip_widgets FOR EACH ROW EXECUTE FUNCTION public.validate_widget_price();

-- Referral journeys cannot be reassigned.
CREATE OR REPLACE FUNCTION public.register_viral_referral(_code text, _visitor_hash text DEFAULT NULL::text, _share_slug text DEFAULT NULL::text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_uid uuid := auth.uid(); v_referrer uuid; v_current uuid; v_journey_id uuid; v_share_id uuid; v_feature text;
  v_credits integer := 0; v_enabled boolean := false; v_reward_key text;
BEGIN
  IF v_uid IS NULL THEN RETURN jsonb_build_object('ok',false,'reason','not_authenticated'); END IF;
  SELECT id INTO v_referrer FROM public.profiles WHERE referral_code=upper(trim(_code));
  IF v_referrer IS NULL THEN RETURN jsonb_build_object('ok',false,'reason','unknown_code'); END IF;
  IF v_referrer=v_uid THEN
    INSERT INTO public.viral_events(referrer_id,referred_id,visitor_hash,event_name,source,idempotency_key,properties)
    VALUES(v_referrer,v_uid,_visitor_hash,'referral_rejected','signup','reject:self:'||v_uid::text,jsonb_build_object('reason','self_referral')) ON CONFLICT(idempotency_key) DO NOTHING;
    RETURN jsonb_build_object('ok',false,'reason','self_referral');
  END IF;
  SELECT referred_by INTO v_current FROM public.profiles WHERE id=v_uid FOR UPDATE;
  IF v_current IS NOT NULL AND v_current<>v_referrer THEN
    INSERT INTO public.viral_events(referrer_id,referred_id,visitor_hash,event_name,source,idempotency_key,properties)
    VALUES(v_referrer,v_uid,_visitor_hash,'referral_rejected','signup','reject:existing:'||v_uid::text,jsonb_build_object('reason','already_referred')) ON CONFLICT(idempotency_key) DO NOTHING;
    RETURN jsonb_build_object('ok',false,'reason','already_referred');
  END IF;
  IF v_current IS NULL THEN UPDATE public.profiles SET referred_by=v_referrer WHERE id=v_uid AND referred_by IS NULL; END IF;
  IF nullif(_share_slug,'') IS NOT NULL THEN
    SELECT id,feature INTO v_share_id,v_feature FROM public.shared_results WHERE slug=_share_slug AND owner_id=v_referrer AND active=true;
  END IF;
  SELECT id INTO v_journey_id FROM public.viral_referrals
   WHERE referred_id=v_uid
      OR (_visitor_hash IS NOT NULL AND visitor_hash=_visitor_hash AND referred_id IS NULL AND referrer_id=v_referrer)
   ORDER BY (referred_id=v_uid) DESC NULLS LAST, created_at LIMIT 1 FOR UPDATE;
  IF v_journey_id IS NULL THEN
    INSERT INTO public.viral_referrals(referrer_id,referred_id,share_id,referral_code,visitor_hash,feature,source,status,registered_at)
    VALUES(v_referrer,v_uid,v_share_id,upper(trim(_code)),NULL,v_feature,'signup','registered',now()) RETURNING id INTO v_journey_id;
  ELSE
    UPDATE public.viral_referrals SET referred_id=v_uid,status=CASE WHEN status='clicked' THEN 'registered' ELSE status END,
      registered_at=coalesce(registered_at,now()),updated_at=now()
     WHERE id=v_journey_id AND referrer_id=v_referrer AND (referred_id IS NULL OR referred_id=v_uid);
  END IF;
  INSERT INTO public.viral_events(journey_id,share_id,referrer_id,referred_id,visitor_hash,event_name,feature,source,idempotency_key)
  VALUES(v_journey_id,v_share_id,v_referrer,v_uid,_visitor_hash,'referral_signup',v_feature,'signup','signup:'||v_uid::text) ON CONFLICT(idempotency_key) DO NOTHING;
  SELECT credits,enabled INTO v_credits,v_enabled FROM public.viral_reward_settings WHERE event_key='registration';
  v_reward_key := 'viral:registration:'||v_uid::text;
  IF coalesce(v_enabled,false) AND coalesce(v_credits,0)>0 AND NOT EXISTS(SELECT 1 FROM public.referral_rewards WHERE stripe_ref=v_reward_key) THEN
    PERFORM public.add_credits(v_referrer,v_credits,'referral_bonus','topup',v_reward_key,jsonb_build_object('kind','registration','referred_user',v_uid,'journey_id',v_journey_id));
    INSERT INTO public.referral_rewards(referrer_id,referred_id,source,credits,stripe_ref,metadata)
    VALUES(v_referrer,v_uid,'registration',v_credits,v_reward_key,jsonb_build_object('journey_id',v_journey_id));
    UPDATE public.viral_referrals SET status='rewarded',rewarded_at=coalesce(rewarded_at,now()),reward_credits=reward_credits+v_credits,updated_at=now() WHERE id=v_journey_id;
    INSERT INTO public.viral_events(journey_id,referrer_id,referred_id,event_name,feature,source,idempotency_key,properties)
    VALUES(v_journey_id,v_referrer,v_uid,'referral_rewarded',v_feature,'registration','reward:registration:'||v_uid::text,jsonb_build_object('credits',v_credits)) ON CONFLICT(idempotency_key) DO NOTHING;
  END IF;
  RETURN jsonb_build_object('ok',true,'referrer_id',v_referrer,'journey_id',v_journey_id);
END;
$function$;

-- Activation requires a real credit-spending use of the app.
CREATE OR REPLACE FUNCTION public.activate_viral_referral(_user uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_caller uuid:=auth.uid(); v_referrer uuid; v_journey_id uuid; v_feature text;
  v_credits integer:=0; v_enabled boolean:=false; v_reward_key text;
BEGIN
  IF v_caller IS NOT NULL AND v_caller<>_user THEN RETURN jsonb_build_object('ok',false,'reason','forbidden'); END IF;
  SELECT referred_by INTO v_referrer FROM public.profiles WHERE id=_user;
  IF v_referrer IS NULL OR v_referrer=_user THEN RETURN jsonb_build_object('ok',false,'reason','no_referrer'); END IF;
  IF NOT EXISTS(SELECT 1 FROM public.user_results WHERE user_id=_user)
     OR NOT EXISTS(SELECT 1 FROM public.credit_ledger WHERE user_id=_user AND delta<0 AND reason LIKE 'feature:%') THEN
    RETURN jsonb_build_object('ok',false,'reason','not_activated');
  END IF;
  SELECT id,feature INTO v_journey_id,v_feature FROM public.viral_referrals WHERE referred_id=_user ORDER BY created_at LIMIT 1 FOR UPDATE;
  IF v_journey_id IS NULL THEN
    INSERT INTO public.viral_referrals(referrer_id,referred_id,referral_code,feature,source,status,registered_at,activated_at)
    SELECT v_referrer,_user,referral_code,NULL,'activation','activated',created_at,now() FROM public.profiles WHERE id=v_referrer RETURNING id INTO v_journey_id;
  ELSE
    UPDATE public.viral_referrals SET status=CASE WHEN status IN('clicked','registered') THEN 'activated' ELSE status END,activated_at=coalesce(activated_at,now()),updated_at=now() WHERE id=v_journey_id;
  END IF;
  INSERT INTO public.viral_events(journey_id,referrer_id,referred_id,event_name,feature,source,idempotency_key)
  VALUES(v_journey_id,v_referrer,_user,'referral_activation',v_feature,'first_result','activation:'||_user::text) ON CONFLICT(idempotency_key) DO NOTHING;
  SELECT credits,enabled INTO v_credits,v_enabled FROM public.viral_reward_settings WHERE event_key='activation';
  v_reward_key := 'viral:activation:'||_user::text;
  IF coalesce(v_enabled,false) AND coalesce(v_credits,0)>0 AND NOT EXISTS(SELECT 1 FROM public.referral_rewards WHERE stripe_ref=v_reward_key) THEN
    PERFORM public.add_credits(v_referrer,v_credits,'referral_bonus','topup',v_reward_key,jsonb_build_object('kind','activation','referred_user',_user,'journey_id',v_journey_id));
    INSERT INTO public.referral_rewards(referrer_id,referred_id,source,credits,stripe_ref,metadata)
    VALUES(v_referrer,_user,'activation',v_credits,v_reward_key,jsonb_build_object('journey_id',v_journey_id));
    UPDATE public.viral_referrals SET status='rewarded',rewarded_at=coalesce(rewarded_at,now()),reward_credits=reward_credits+v_credits,updated_at=now() WHERE id=v_journey_id;
    INSERT INTO public.viral_events(journey_id,referrer_id,referred_id,event_name,feature,source,idempotency_key,properties)
    VALUES(v_journey_id,v_referrer,_user,'referral_rewarded',v_feature,'activation','reward:activation:'||_user::text,jsonb_build_object('credits',v_credits)) ON CONFLICT(idempotency_key) DO NOTHING;
  END IF;
  RETURN jsonb_build_object('ok',true,'journey_id',v_journey_id);
END;
$function$;