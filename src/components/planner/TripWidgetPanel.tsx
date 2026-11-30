import * as React from "react";
import { Copy, Loader2, Link2, LockKeyhole, BadgeCheck } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { disconnectMercadoPago, getMercadoPagoConnectUrl, getWidgetMonetization, saveWidgetMonetization } from "@/lib/widget-monetization.functions";

type Widget = {
  id: string;
  slug: string;
  active: boolean;
  headline: string | null;
  intro: string | null;
  allowed_domains: string[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
}

export function TripWidgetPanel({ companyName }: { companyName: string }) {
  const [widget, setWidget] = React.useState<Widget | null>(null);
  const [slug, setSlug] = React.useState("");
  const [headline, setHeadline] = React.useState("");
  const [intro, setIntro] = React.useState("");
  const [domains, setDomains] = React.useState("");
  const [active, setActive] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [stats, setStats] = React.useState({ total: 0, credits: 0 });
  const [costs, setCosts] = React.useState({ itinerary: 0, translation: 0 });
  const [salesEnabled, setSalesEnabled] = React.useState(false);
  const [price, setPrice] = React.useState("");
  const [mercadoPagoConnected, setMercadoPagoConnected] = React.useState(false);
  const [mercadoPagoAvailable, setMercadoPagoAvailable] = React.useState(false);
  const [savingSales, setSavingSales] = React.useState(false);
  const loadMonetization = useServerFn(getWidgetMonetization);
  const saveMonetization = useServerFn(saveWidgetMonetization);
  const connectMercadoPago = useServerFn(getMercadoPagoConnectUrl);
  const disconnectMp = useServerFn(disconnectMercadoPago);

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const publicUrl = slug ? `${origin}/r/${slug}` : "";
  const embedCode = slug
    ? `<iframe src="${origin}/r/${slug}?embed=1" style="width:100%;height:900px;border:0" loading="lazy" title="Roteiro de viagem"></iframe>`
    : "";

  React.useEffect(() => {
    (async () => {
      const { data: auth } = await supabase.auth.getUser();
      const user = auth?.user;
      if (!user) {
        setLoading(false);
        return;
      }
      const { data: creditCosts } = await supabase
        .from("credit_costs")
        .select("feature_key, cost")
        .in("feature_key", ["trip_create_branded", "translate_text"])
        .eq("active", true);
      setCosts({
        itinerary: creditCosts?.find((item) => item.feature_key === "trip_create_branded")?.cost ?? 0,
        translation: creditCosts?.find((item) => item.feature_key === "translate_text")?.cost ?? 0,
      });
      const { data } = await supabase
        .from("trip_widgets")
        .select("id, slug, active, headline, intro, allowed_domains")
        .eq("owner_id", user.id)
        .maybeSingle();
      if (data) {
        const w = data as Widget;
        setWidget(w);
        setSlug(w.slug);
        setHeadline(w.headline ?? "");
        setIntro(w.intro ?? "");
        setActive(w.active);
        setDomains((w.allowed_domains ?? []).join(", "));

        const { data: gens } = await supabase
          .from("trip_widget_generations")
          .select("credits_spent")
          .eq("widget_id", w.id);
        setStats({
          total: gens?.length ?? 0,
          credits: (gens ?? []).reduce((a, g) => a + (g.credits_spent ?? 0), 0),
        });
        const sales = await loadMonetization();
        setSalesEnabled(sales.enabled);
        setPrice(sales.price);
        setMercadoPagoConnected(sales.connected);
        setMercadoPagoAvailable(sales.connectionAvailable);
      } else {
        setSlug(slugify(companyName) || "");
      }
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSales = async () => {
    setSavingSales(true);
    try {
      if (!salesEnabled) {
        await saveMonetization({ data: { enabled: false } });
        setPrice("");
        toast.success("Venda desativada. O roteiro voltou ao modo gratuito.");
        return;
      }
      const numericPrice = Number(price.replace(",", "."));
      if (!mercadoPagoConnected) throw new Error("Conecte sua conta Mercado Pago antes de ativar a venda.");
      if (!Number.isFinite(numericPrice) || numericPrice <= 0 || numericPrice > 999999.99) {
        throw new Error("Informe um valor válido para o roteiro.");
      }
      const result = await saveMonetization({ data: {
        enabled: true,
        price: numericPrice,
      } });
      setSalesEnabled(result.enabled);
      toast.success("Configuração de venda salva");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setSavingSales(false);
    }
  };

  const startMercadoPagoConnection = async () => {
    try {
      const result = await connectMercadoPago({ data: { origin: window.location.origin } });
      window.location.assign(result.url);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const removeMercadoPagoConnection = async () => {
    await disconnectMp();
    setMercadoPagoConnected(false);
    setSalesEnabled(false);
    toast.success("Mercado Pago desconectado. A venda foi desativada.");
  };

  const save = async () => {
    const clean = slugify(slug);
    if (clean.length < 3) {
      toast.error("Escolha um endereço com pelo menos 3 letras.");
      return;
    }
    setSaving(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      const user = auth?.user;
      if (!user) throw new Error("Sessão expirada. Entre novamente.");
      const payload = {
        owner_id: user.id,
        slug: clean,
        active,
        headline: headline.trim() || null,
        intro: intro.trim() || null,
        allowed_domains: domains
          .split(",")
          .map((d) => d.trim().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, ""))
          .filter(Boolean),
      };
      const { data, error } = await supabase
        .from("trip_widgets")
        .upsert(payload, { onConflict: "owner_id" })
        .select("id, slug, active, headline, intro, allowed_domains")
        .single();
      if (error) {
        if (error.code === "23505") throw new Error("Esse endereço já está em uso. Escolha outro.");
        throw new Error(error.message);
      }
      setWidget(data as Widget);
      setSlug((data as Widget).slug);
      toast.success("Link salvo");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copiado`);
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  return (
    <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card/60 p-6">
      <div className="flex items-center gap-2">
        <Link2 className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-semibold">Meu link / Widget de roteiro</h2>
      </div>
      <p className="text-xs text-muted-foreground">
        Publique uma página com a sua marca para que seus clientes gerem roteiros sozinhos. Cada
        roteiro gerado consome {costs.itinerary} créditos da sua conta. Cada novo idioma consome
        mais {costs.translation} créditos.
      </p>

      {loading ? (
        <div className="flex justify-center py-4">
          <Loader2 className="h-4 w-4 animate-spin" />
        </div>
      ) : (
        <>
          <div className="space-y-1.5">
            <Label className="text-xs">Endereço do link</Label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-xs text-muted-foreground">{origin}/r/</span>
              <Input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                onBlur={() => setSlug(slugify(slug))}
                placeholder="minhamarca"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Título da página (opcional)</Label>
            <Input
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Monte seu roteiro com a nossa agência"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Mensagem de boas-vindas (opcional)</Label>
            <Textarea
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              rows={2}
              placeholder="Preencha os dados e receba seu roteiro em segundos."
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Domínios autorizados para o widget (separe por vírgula)</Label>
            <Input
              value={domains}
              onChange={(e) => setDomains(e.target.value)}
              placeholder="minhaagencia.com.br, outrosite.com"
            />
            <p className="text-[11px] text-muted-foreground">
              Deixe vazio para permitir qualquer site.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="widget-active" className="text-xs">
              Página ativa
            </Label>
            <Switch id="widget-active" checked={active} onCheckedChange={setActive} />
          </div>

          <Button onClick={save} disabled={saving} className="w-full">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Salvar link
          </Button>

          {widget && (
            <div className="space-y-3 rounded-xl border border-border/70 bg-background/40 p-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Link público</Label>
                <div className="flex gap-2">
                  <Input readOnly value={publicUrl} className="text-xs" />
                  <Button variant="outline" size="icon" onClick={() => copy(publicUrl, "Link")}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Código do widget (cole no seu site)</Label>
                <div className="flex gap-2">
                  <Textarea readOnly value={embedCode} rows={3} className="text-[11px]" />
                  <Button variant="outline" size="icon" onClick={() => copy(embedCode, "Código")}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.total} roteiro(s) gerado(s) pelo link · {stats.credits} créditos consumidos.
              </p>
            </div>
          )}

          {widget && (
            <section className="space-y-4 border-t border-border pt-5">
              <div className="flex items-center gap-2">
                <LockKeyhole className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold">Configuração de Venda do Link</h3>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <Label htmlFor="widget-sales" className="text-xs">Vender o roteiro gerado</Label>
                  <p className="mt-1 text-[11px] text-muted-foreground">O valor é recebido diretamente na sua conta Mercado Pago.</p>
                </div>
                <Switch id="widget-sales" checked={salesEnabled} onCheckedChange={setSalesEnabled} />
              </div>
              {salesEnabled && (
                <div className="space-y-4">
                  {!mercadoPagoConnected && <p role="alert" className="text-sm text-destructive">Venda pausada: conecte o Mercado Pago para voltar a gerar roteiros pagos. Seu link não entregará novos roteiros gratuitamente. Para oferecer roteiros gratuitos, desative a venda e salve.</p>}
                  <div className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
                    <div className="flex items-center gap-2 text-xs">
                      {mercadoPagoConnected ? <BadgeCheck className="h-4 w-4 text-primary" /> : <LockKeyhole className="h-4 w-4 text-muted-foreground" />}
                      {mercadoPagoConnected ? "Mercado Pago conectado" : "Conecte sua conta para receber por Pix"}
                    </div>
                    <Button type="button" size="sm" variant="outline" disabled={!mercadoPagoConnected && !mercadoPagoAvailable} onClick={mercadoPagoConnected ? removeMercadoPagoConnection : startMercadoPagoConnection}>
                      {mercadoPagoConnected ? "Desconectar" : "Conectar Mercado Pago"}
                    </Button>
                  </div>
                  {!mercadoPagoConnected && !mercadoPagoAvailable ? <p className="text-[11px] text-muted-foreground">Recebimento automático em ativação pelo JAQTRYP.</p> : null}
                  <div className="space-y-1.5">
                    <Label htmlFor="itinerary-price" className="text-xs">Valor do Roteiro</Label>
                    <Input id="itinerary-price" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="39,00" maxLength={12} />
                  </div>
                </div>
              )}
              <Button variant="outline" onClick={saveSales} disabled={savingSales} className="w-full">
                {savingSales ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {salesEnabled ? "Salvar configuração de venda" : "Manter roteiro gratuito"}
              </Button>
            </section>
          )}
        </>
      )}
    </div>
  );
}
