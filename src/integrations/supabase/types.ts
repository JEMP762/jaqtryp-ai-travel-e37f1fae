export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activation_events: {
        Row: {
          campaign: string | null
          created_at: string
          event_name: string
          feature: string | null
          id: string
          properties: NonNullable<Json>
          source: string | null
          user_id: string | null
          variant: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          created_at?: string
          event_name: string
          feature?: string | null
          id?: string
          properties?: NonNullable<Json>
          source?: string | null
          user_id?: string | null
          variant?: string
          visitor_id?: string | null
        }
        Update: {
          campaign?: string | null
          created_at?: string
          event_name?: string
          feature?: string | null
          id?: string
          properties?: NonNullable<Json>
          source?: string | null
          user_id?: string | null
          variant?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      affiliate_clicks: {
        Row: {
          clicked_at: string
          currency: string | null
          estimated_value: number | null
          id: string
          kind: string
          partner: string
          payload: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          currency?: string | null
          estimated_value?: number | null
          id?: string
          kind: string
          partner: string
          payload?: NonNullable<Json>
          user_id: string
        }
        Update: {
          clicked_at?: string
          currency?: string | null
          estimated_value?: number | null
          id?: string
          kind?: string
          partner?: string
          payload?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      booking_commissions: {
        Row: {
          created_at: string
          currency: string
          final_amount: number
          id: string
          markup_amount: number
          net_profit: number
          order_id: string | null
          order_kind: string
          original_amount: number
          payment_session_id: string | null
          provider: string
          service_fee_amount: number
          upsells: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency: string
          final_amount: number
          id?: string
          markup_amount?: number
          net_profit?: number
          order_id?: string | null
          order_kind: string
          original_amount: number
          payment_session_id?: string | null
          provider?: string
          service_fee_amount?: number
          upsells?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          final_amount?: number
          id?: string
          markup_amount?: number
          net_profit?: number
          order_id?: string | null
          order_kind?: string
          original_amount?: number
          payment_session_id?: string | null
          provider?: string
          service_fee_amount?: number
          upsells?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          trip_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          trip_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          trip_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversations_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_settings: {
        Row: {
          default_currency: string
          id: string
          markup_type: string
          markup_value: number
          service_fee_type: string
          service_fee_value: number
          updated_at: string
          updated_by: string | null
          upsells_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          default_currency?: string
          id?: string
          markup_type?: string
          markup_value?: number
          service_fee_type?: string
          service_fee_value?: number
          updated_at?: string
          updated_by?: string | null
          upsells_enabled?: boolean
        }
        Update: {
          default_currency?: string
          id?: string
          markup_type?: string
          markup_value?: number
          service_fee_type?: string
          service_fee_value?: number
          updated_at?: string
          updated_by?: string | null
          upsells_enabled?: boolean
        }
        Relationships: []
      }
      credit_costs: {
        Row: {
          active: boolean
          cost: number
          created_at: string
          description: string | null
          feature_key: string
          label: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          cost: number
          created_at?: string
          description?: string | null
          feature_key: string
          label: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          cost?: number
          created_at?: string
          description?: string | null
          feature_key?: string
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      credit_ledger: {
        Row: {
          created_at: string
          delta: number
          id: string
          metadata: NonNullable<Json>
          reason: string
          stripe_session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delta: number
          id?: string
          metadata?: NonNullable<Json>
          reason: string
          stripe_session_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          delta?: number
          id?: string
          metadata?: NonNullable<Json>
          reason?: string
          stripe_session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          kind: string
          payload: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          payload: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          payload?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      file_translations: {
        Row: {
          created_at: string
          credits_spent: number
          error_message: string | null
          file_name: string
          file_size_bytes: number | null
          file_type: string
          id: string
          source_lang: string | null
          status: string
          storage_path_original: string | null
          storage_path_translated: string | null
          target_lang: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_spent?: number
          error_message?: string | null
          file_name: string
          file_size_bytes?: number | null
          file_type: string
          id?: string
          source_lang?: string | null
          status?: string
          storage_path_original?: string | null
          storage_path_translated?: string | null
          target_lang: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits_spent?: number
          error_message?: string | null
          file_name?: string
          file_size_bytes?: number | null
          file_type?: string
          id?: string
          source_lang?: string | null
          status?: string
          storage_path_original?: string | null
          storage_path_translated?: string | null
          target_lang?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      flight_alerts: {
        Row: {
          active: boolean
          created_at: string
          destination: string
          end_date: string | null
          id: string
          max_price: number | null
          origin: string
          start_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          destination: string
          end_date?: string | null
          id?: string
          max_price?: number | null
          origin: string
          start_date?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          destination?: string
          end_date?: string | null
          id?: string
          max_price?: number | null
          origin?: string
          start_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      flight_orders: {
        Row: {
          booking_reference: string | null
          created_at: string
          duffel_order_id: string
          id: string
          passengers: NonNullable<Json>
          raw: Json | null
          slices: NonNullable<Json>
          status: string
          total_amount: number | null
          total_currency: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_reference?: string | null
          created_at?: string
          duffel_order_id: string
          id?: string
          passengers?: NonNullable<Json>
          raw?: Json | null
          slices?: NonNullable<Json>
          status?: string
          total_amount?: number | null
          total_currency?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_reference?: string | null
          created_at?: string
          duffel_order_id?: string
          id?: string
          passengers?: NonNullable<Json>
          raw?: Json | null
          slices?: NonNullable<Json>
          status?: string
          total_amount?: number | null
          total_currency?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fx_rates: {
        Row: {
          base_currency: string
          fetched_at: string
          id: string
          quote_currency: string
          rate: number
        }
        ComputedFields: never
        Insert: {
          base_currency: string
          fetched_at?: string
          id?: string
          quote_currency: string
          rate: number
        }
        Update: {
          base_currency?: string
          fetched_at?: string
          id?: string
          quote_currency?: string
          rate?: number
        }
        Relationships: []
      }
      itineraries: {
        Row: {
          activities: NonNullable<Json>
          created_at: string
          day_date: string | null
          day_number: number
          estimated_cost: number | null
          id: string
          title: string | null
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activities?: NonNullable<Json>
          created_at?: string
          day_date?: string | null
          day_number: number
          estimated_cost?: number | null
          id?: string
          title?: string | null
          trip_id: string
          user_id: string
        }
        Update: {
          activities?: NonNullable<Json>
          created_at?: string
          day_date?: string | null
          day_number?: number
          estimated_cost?: number | null
          id?: string
          title?: string | null
          trip_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "itineraries_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      jax_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jax_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          page_path: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          page_path?: string | null
          role: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          page_path?: string | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jax_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "jax_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      live_room_messages: {
        Row: {
          created_at: string
          from_lang: string
          from_name: string
          from_user_id: string
          id: string
          original_text: string
          per_recipient: NonNullable<Json>
          room_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_lang: string
          from_name: string
          from_user_id: string
          id?: string
          original_text: string
          per_recipient?: NonNullable<Json>
          room_code: string
        }
        Update: {
          created_at?: string
          from_lang?: string
          from_name?: string
          from_user_id?: string
          id?: string
          original_text?: string
          per_recipient?: NonNullable<Json>
          room_code?: string
        }
        Relationships: []
      }
      live_room_state: {
        Row: {
          call_mode: string
          daily_url: string | null
          host_user_id: string | null
          room_code: string
          updated_at: string
          video_host_id: string | null
        }
        ComputedFields: never
        Insert: {
          call_mode?: string
          daily_url?: string | null
          host_user_id?: string | null
          room_code: string
          updated_at?: string
          video_host_id?: string | null
        }
        Update: {
          call_mode?: string
          daily_url?: string | null
          host_user_id?: string | null
          room_code?: string
          updated_at?: string
          video_host_id?: string | null
        }
        Relationships: []
      }
      mercadopago_connections: {
        Row: {
          access_token_encrypted: string
          connected_at: string
          mp_user_id: string
          owner_id: string
          refresh_token_encrypted: string | null
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token_encrypted: string
          connected_at?: string
          mp_user_id: string
          owner_id: string
          refresh_token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token_encrypted?: string
          connected_at?: string
          mp_user_id?: string
          owner_id?: string
          refresh_token_encrypted?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      mystifly_api_logs: {
        Row: {
          booking_id: string | null
          created_at: string
          duration_ms: number | null
          endpoint: string
          environment: string
          error: string | null
          http_status: number | null
          id: string
          method: string
          mf_reference: string | null
          request: NonNullable<Json>
          response: Json | null
          success: boolean
          trip_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint: string
          environment?: string
          error?: string | null
          http_status?: number | null
          id?: string
          method?: string
          mf_reference?: string | null
          request?: NonNullable<Json>
          response?: Json | null
          success?: boolean
          trip_id?: string | null
          user_id?: string | null
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint?: string
          environment?: string
          error?: string | null
          http_status?: number | null
          id?: string
          method?: string
          mf_reference?: string | null
          request?: NonNullable<Json>
          response?: Json | null
          success?: boolean
          trip_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      mystifly_settings: {
        Row: {
          cache_ttl_seconds: number
          connection_message: string | null
          connection_status: string
          created_at: string
          environment: string
          id: string
          last_sync_at: string | null
          max_retries: number
          singleton: boolean
          timeout_ms: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cache_ttl_seconds?: number
          connection_message?: string | null
          connection_status?: string
          created_at?: string
          environment?: string
          id?: string
          last_sync_at?: string | null
          max_retries?: number
          singleton?: boolean
          timeout_ms?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cache_ttl_seconds?: number
          connection_message?: string | null
          connection_status?: string
          created_at?: string
          environment?: string
          id?: string
          last_sync_at?: string | null
          max_retries?: number
          singleton?: boolean
          timeout_ms?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      pending_flight_bookings: {
        Row: {
          breakdown: NonNullable<Json>
          created_at: string
          duffel_order_id: string | null
          error: string | null
          final_amount: number
          final_currency: string
          id: string
          offer_id: string
          original_amount: number
          original_currency: string
          passengers: NonNullable<Json>
          payment_session_id: string | null
          payment_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          breakdown?: NonNullable<Json>
          created_at?: string
          duffel_order_id?: string | null
          error?: string | null
          final_amount: number
          final_currency: string
          id?: string
          offer_id: string
          original_amount: number
          original_currency: string
          passengers?: NonNullable<Json>
          payment_session_id?: string | null
          payment_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          breakdown?: NonNullable<Json>
          created_at?: string
          duffel_order_id?: string | null
          error?: string | null
          final_amount?: number
          final_currency?: string
          id?: string
          offer_id?: string
          original_amount?: number
          original_currency?: string
          passengers?: NonNullable<Json>
          payment_session_id?: string | null
          payment_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pix_payments: {
        Row: {
          amount_brl: number
          created_at: string
          credited_at: string | null
          credits: number
          expires_at: string | null
          id: string
          lookup_key: string
          mp_payment_id: string | null
          payment_method: string
          provider: string
          qr_code: string | null
          qr_code_base64: string | null
          status: string
          ticket_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_brl: number
          created_at?: string
          credited_at?: string | null
          credits: number
          expires_at?: string | null
          id?: string
          lookup_key: string
          mp_payment_id?: string | null
          payment_method?: string
          provider?: string
          qr_code?: string | null
          qr_code_base64?: string | null
          status?: string
          ticket_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_brl?: number
          created_at?: string
          credited_at?: string | null
          credits?: number
          expires_at?: string | null
          id?: string
          lookup_key?: string
          mp_payment_id?: string | null
          payment_method?: string
          provider?: string
          qr_code?: string | null
          qr_code_base64?: string | null
          status?: string
          ticket_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          preferred_currency: string
          preferred_language: string
          referral_code: string | null
          referred_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          preferred_currency?: string
          preferred_language?: string
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          preferred_currency?: string
          preferred_language?: string
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          last_used_at: string
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          last_used_at?: string
          p256dh: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          last_used_at?: string
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      referral_rewards: {
        Row: {
          created_at: string
          credits: number
          id: string
          metadata: NonNullable<Json>
          referred_id: string
          referrer_id: string
          source: string
          stripe_ref: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits: number
          id?: string
          metadata?: NonNullable<Json>
          referred_id: string
          referrer_id: string
          source: string
          stripe_ref?: string | null
        }
        Update: {
          created_at?: string
          credits?: number
          id?: string
          metadata?: NonNullable<Json>
          referred_id?: string
          referrer_id?: string
          source?: string
          stripe_ref?: string | null
        }
        Relationships: []
      }
      room_participants: {
        Row: {
          id: string
          joined_at: string
          room_code: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          room_code: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          room_code?: string
          user_id?: string
        }
        Relationships: []
      }
      shared_results: {
        Row: {
          active: boolean
          created_at: string
          feature: string | null
          id: string
          kind: string
          owner_id: string
          public_payload: NonNullable<Json>
          referral_code_snapshot: string | null
          slug: string
          source_result_id: string | null
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          feature?: string | null
          id?: string
          kind: string
          owner_id: string
          public_payload?: NonNullable<Json>
          referral_code_snapshot?: string | null
          slug: string
          source_result_id?: string | null
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          feature?: string | null
          id?: string
          kind?: string
          owner_id?: string
          public_payload?: NonNullable<Json>
          referral_code_snapshot?: string | null
          slug?: string
          source_result_id?: string | null
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      stay_orders: {
        Row: {
          accommodation_name: string | null
          check_in_date: string | null
          check_out_date: string | null
          created_at: string
          duffel_booking_id: string
          guests: number | null
          id: string
          raw: Json | null
          reference: string | null
          rooms: number | null
          status: string
          total_amount: number | null
          total_currency: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accommodation_name?: string | null
          check_in_date?: string | null
          check_out_date?: string | null
          created_at?: string
          duffel_booking_id: string
          guests?: number | null
          id?: string
          raw?: Json | null
          reference?: string | null
          rooms?: number | null
          status?: string
          total_amount?: number | null
          total_currency?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accommodation_name?: string | null
          check_in_date?: string | null
          check_out_date?: string | null
          created_at?: string
          duffel_booking_id?: string
          guests?: number | null
          id?: string
          raw?: Json | null
          reference?: string | null
          rooms?: number | null
          status?: string
          total_amount?: number | null
          total_currency?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      translations_history: {
        Row: {
          context_explanation: string | null
          created_at: string
          id: string
          kind: string
          source_lang: string | null
          source_text: string
          target_lang: string
          translated_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context_explanation?: string | null
          created_at?: string
          id?: string
          kind?: string
          source_lang?: string | null
          source_text: string
          target_lang: string
          translated_text: string
          user_id: string
        }
        Update: {
          context_explanation?: string | null
          created_at?: string
          id?: string
          kind?: string
          source_lang?: string | null
          source_text?: string
          target_lang?: string
          translated_text?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_widget_generations: {
        Row: {
          created_at: string
          credits_spent: number
          currency: string
          days: number
          destination: string
          id: string
          owner_id: string
          payment_unlocked_at: string | null
          protected_original_text: string | null
          protected_text: string | null
          result_hash: string | null
          source_language: string
          status: string
          translated_languages: string[]
          translation_credits: number
          unlock_attempt_count: number
          unlock_window_started_at: string | null
          visitor_hash: string | null
          widget_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_spent?: number
          currency?: string
          days: number
          destination: string
          id?: string
          owner_id: string
          payment_unlocked_at?: string | null
          protected_original_text?: string | null
          protected_text?: string | null
          result_hash?: string | null
          source_language?: string
          status?: string
          translated_languages?: string[]
          translation_credits?: number
          unlock_attempt_count?: number
          unlock_window_started_at?: string | null
          visitor_hash?: string | null
          widget_id: string
        }
        Update: {
          created_at?: string
          credits_spent?: number
          currency?: string
          days?: number
          destination?: string
          id?: string
          owner_id?: string
          payment_unlocked_at?: string | null
          protected_original_text?: string | null
          protected_text?: string | null
          result_hash?: string | null
          source_language?: string
          status?: string
          translated_languages?: string[]
          translation_credits?: number
          unlock_attempt_count?: number
          unlock_window_started_at?: string | null
          visitor_hash?: string | null
          widget_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_widget_generations_widget_id_fkey"
            columns: ["widget_id"]
            isOneToOne: false
            referencedRelation: "trip_widgets"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_widgets: {
        Row: {
          active: boolean
          allowed_domains: string[]
          created_at: string
          headline: string | null
          id: string
          intro: string | null
          itinerary_price: number | null
          max_per_day: number
          max_per_hour: number
          mercadopago_connected: boolean
          monetization_enabled: boolean
          owner_id: string
          payment_url: string | null
          slug: string
          unlock_password_hash: string | null
          unlock_password_salt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allowed_domains?: string[]
          created_at?: string
          headline?: string | null
          id?: string
          intro?: string | null
          itinerary_price?: number | null
          max_per_day?: number
          max_per_hour?: number
          mercadopago_connected?: boolean
          monetization_enabled?: boolean
          owner_id: string
          payment_url?: string | null
          slug: string
          unlock_password_hash?: string | null
          unlock_password_salt?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          allowed_domains?: string[]
          created_at?: string
          headline?: string | null
          id?: string
          intro?: string | null
          itinerary_price?: number | null
          max_per_day?: number
          max_per_hour?: number
          mercadopago_connected?: boolean
          monetization_enabled?: boolean
          owner_id?: string
          payment_url?: string | null
          slug?: string
          unlock_password_hash?: string | null
          unlock_password_salt?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      trips: {
        Row: {
          ai_summary: Json | null
          budget_currency: string
          budget_total: number | null
          cover_image_url: string | null
          created_at: string
          destination: string
          end_date: string
          id: string
          origin: string
          start_date: string
          status: string
          title: string
          travel_style: string | null
          travelers: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_summary?: Json | null
          budget_currency?: string
          budget_total?: number | null
          cover_image_url?: string | null
          created_at?: string
          destination: string
          end_date: string
          id?: string
          origin: string
          start_date: string
          status?: string
          title: string
          travel_style?: string | null
          travelers?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_summary?: Json | null
          budget_currency?: string
          budget_total?: number | null
          cover_image_url?: string | null
          created_at?: string
          destination?: string
          end_date?: string
          id?: string
          origin?: string
          start_date?: string
          status?: string
          title?: string
          travel_style?: string | null
          travelers?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_branding: {
        Row: {
          company_name: string | null
          created_at: string
          logo_path: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          created_at?: string
          logo_path?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company_name?: string | null
          created_at?: string
          logo_path?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          balance: number | null
          created_at: string
          free_balance: number
          lifetime_purchased: number
          lifetime_spent: number
          monthly_balance: number
          monthly_grant: number
          monthly_reset_at: string | null
          topup_balance: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: never
          created_at?: string
          free_balance?: number
          lifetime_purchased?: number
          lifetime_spent?: number
          monthly_balance?: number
          monthly_grant?: number
          monthly_reset_at?: string | null
          topup_balance?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: never
          created_at?: string
          free_balance?: number
          lifetime_purchased?: number
          lifetime_spent?: number
          monthly_balance?: number
          monthly_grant?: number
          monthly_reset_at?: string | null
          topup_balance?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_onboarding: {
        Row: {
          completed_at: string | null
          current_step: number
          draft: NonNullable<Json>
          intent: string
          source_context: NonNullable<Json>
          started_at: string
          status: string
          updated_at: string
          user_id: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          current_step?: number
          draft?: NonNullable<Json>
          intent?: string
          source_context?: NonNullable<Json>
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
          variant?: string
        }
        Update: {
          completed_at?: string | null
          current_step?: number
          draft?: NonNullable<Json>
          intent?: string
          source_context?: NonNullable<Json>
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
          variant?: string
        }
        Relationships: []
      }
      user_results: {
        Row: {
          id: string
          kind: string
          occurred_at: string
          payload: NonNullable<Json>
          summary: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          kind: string
          occurred_at?: string
          payload?: NonNullable<Json>
          summary?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          kind?: string
          occurred_at?: string
          payload?: NonNullable<Json>
          summary?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      viral_events: {
        Row: {
          created_at: string
          event_name: string
          feature: string | null
          id: string
          idempotency_key: string | null
          journey_id: string | null
          properties: NonNullable<Json>
          referred_id: string | null
          referrer_id: string | null
          share_id: string | null
          source: string | null
          visitor_hash: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          feature?: string | null
          id?: string
          idempotency_key?: string | null
          journey_id?: string | null
          properties?: NonNullable<Json>
          referred_id?: string | null
          referrer_id?: string | null
          share_id?: string | null
          source?: string | null
          visitor_hash?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          feature?: string | null
          id?: string
          idempotency_key?: string | null
          journey_id?: string | null
          properties?: NonNullable<Json>
          referred_id?: string | null
          referrer_id?: string | null
          share_id?: string | null
          source?: string | null
          visitor_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "viral_events_journey_id_fkey"
            columns: ["journey_id"]
            isOneToOne: false
            referencedRelation: "viral_referrals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "viral_events_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "shared_results"
            referencedColumns: ["id"]
          },
        ]
      }
      viral_referrals: {
        Row: {
          activated_at: string | null
          created_at: string
          feature: string | null
          id: string
          referral_code: string
          referred_id: string | null
          referrer_id: string
          registered_at: string | null
          reject_reason: string | null
          reward_credits: number
          rewarded_at: string | null
          share_id: string | null
          source: string | null
          status: string
          updated_at: string
          visitor_hash: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          created_at?: string
          feature?: string | null
          id?: string
          referral_code: string
          referred_id?: string | null
          referrer_id: string
          registered_at?: string | null
          reject_reason?: string | null
          reward_credits?: number
          rewarded_at?: string | null
          share_id?: string | null
          source?: string | null
          status?: string
          updated_at?: string
          visitor_hash?: string | null
        }
        Update: {
          activated_at?: string | null
          created_at?: string
          feature?: string | null
          id?: string
          referral_code?: string
          referred_id?: string | null
          referrer_id?: string
          registered_at?: string | null
          reject_reason?: string | null
          reward_credits?: number
          rewarded_at?: string | null
          share_id?: string | null
          source?: string | null
          status?: string
          updated_at?: string
          visitor_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "viral_referrals_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "shared_results"
            referencedColumns: ["id"]
          },
        ]
      }
      viral_reward_settings: {
        Row: {
          credits: number
          enabled: boolean
          event_key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          credits?: number
          enabled?: boolean
          event_key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          credits?: number
          enabled?: boolean
          event_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      wallet_alerts: {
        Row: {
          created_at: string
          id: string
          kind: string
          message: string
          read: boolean
          severity: string
          user_id: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          message: string
          read?: boolean
          severity?: string
          user_id: string
          wallet_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          message?: string
          read?: boolean
          severity?: string
          user_id?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_alerts_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_budgets: {
        Row: {
          created_at: string
          currency: string
          daily_budget: number
          emergency_reserve: number
          end_date: string | null
          id: string
          start_date: string | null
          total_budget: number
          trip_id: string | null
          updated_at: string
          user_id: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          daily_budget?: number
          emergency_reserve?: number
          end_date?: string | null
          id?: string
          start_date?: string | null
          total_budget?: number
          trip_id?: string | null
          updated_at?: string
          user_id: string
          wallet_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          daily_budget?: number
          emergency_reserve?: number
          end_date?: string | null
          id?: string
          start_date?: string | null
          total_budget?: number
          trip_id?: string | null
          updated_at?: string
          user_id?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_budgets_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: true
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_expenses: {
        Row: {
          amount: number
          amount_in_main: number
          category: string
          country: string | null
          created_at: string
          currency: string
          fx_rate_used: number
          id: string
          merchant: string | null
          notes: string | null
          occurred_at: string
          raw_ocr: Json | null
          receipt_url: string | null
          source: string
          trip_id: string | null
          updated_at: string
          user_id: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_in_main: number
          category?: string
          country?: string | null
          created_at?: string
          currency: string
          fx_rate_used?: number
          id?: string
          merchant?: string | null
          notes?: string | null
          occurred_at?: string
          raw_ocr?: Json | null
          receipt_url?: string | null
          source?: string
          trip_id?: string | null
          updated_at?: string
          user_id: string
          wallet_id: string
        }
        Update: {
          amount?: number
          amount_in_main?: number
          category?: string
          country?: string | null
          created_at?: string
          currency?: string
          fx_rate_used?: number
          id?: string
          merchant?: string | null
          notes?: string | null
          occurred_at?: string
          raw_ocr?: Json | null
          receipt_url?: string | null
          source?: string
          trip_id?: string | null
          updated_at?: string
          user_id?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_expenses_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          created_at: string
          id: string
          initial_balance: number
          main_currency: string
          name: string
          trip_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          initial_balance?: number
          main_currency?: string
          name: string
          trip_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          initial_balance?: number
          main_currency?: string
          name?: string
          trip_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      widget_itinerary_purchases: {
        Row: {
          amount_brl: number
          created_at: string
          expires_at: string | null
          generation_id: string
          id: string
          owner_id: string
          paid_at: string | null
          provider: string
          provider_payment_id: string | null
          qr_code: string | null
          qr_code_base64: string | null
          status: string
          ticket_url: string | null
          unlocked_at: string | null
          updated_at: string
          visitor_hash: string
          widget_id: string
        }
        ComputedFields: never
        Insert: {
          amount_brl: number
          created_at?: string
          expires_at?: string | null
          generation_id: string
          id?: string
          owner_id: string
          paid_at?: string | null
          provider?: string
          provider_payment_id?: string | null
          qr_code?: string | null
          qr_code_base64?: string | null
          status?: string
          ticket_url?: string | null
          unlocked_at?: string | null
          updated_at?: string
          visitor_hash: string
          widget_id: string
        }
        Update: {
          amount_brl?: number
          created_at?: string
          expires_at?: string | null
          generation_id?: string
          id?: string
          owner_id?: string
          paid_at?: string | null
          provider?: string
          provider_payment_id?: string | null
          qr_code?: string | null
          qr_code_base64?: string | null
          status?: string
          ticket_url?: string | null
          unlocked_at?: string | null
          updated_at?: string
          visitor_hash?: string
          widget_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "widget_itinerary_purchases_generation_id_fkey"
            columns: ["generation_id"]
            isOneToOne: true
            referencedRelation: "trip_widget_generations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "widget_itinerary_purchases_widget_id_fkey"
            columns: ["widget_id"]
            isOneToOne: false
            referencedRelation: "trip_widgets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      activate_viral_referral: { Args: { _user: string }; Returns: Json }
      add_credits: {
        Args: {
          _amount: number
          _bucket?: string
          _meta?: Json
          _reason: string
          _session?: string
          _user: string
        }
        Returns: undefined
      }
      apply_referral_code: { Args: { _code: string }; Returns: Json }
      capture_viral_click: {
        Args: {
          _code: string
          _share_slug: string
          _source?: string
          _visitor_hash: string
        }
        Returns: Json
      }
      claim_room_host: { Args: { _code: string }; Returns: string }
      generate_referral_code: { Args: { _uid: string }; Returns: string }
      get_public_trip_widget: {
        Args: { _slug: string }
        Returns: {
          company_name: string
          headline: string
          intro: string
          logo_path: string
          slug: string
        }[]
      }
      grant_monthly_credits: {
        Args: { _amount: number; _user: string }
        Returns: undefined
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_premium_access: { Args: { user_uuid: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_room_member: { Args: { _code: string }; Returns: boolean }
      process_monthly_resets: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      record_viral_payment: {
        Args: { _external_ref: string; _kind: string; _paid_user: string }
        Returns: undefined
      }
      register_viral_referral: {
        Args: { _code: string; _share_slug?: string; _visitor_hash?: string }
        Returns: Json
      }
      reward_referrer: {
        Args: {
          _kind: string
          _pack_credits: number
          _paid_user: string
          _stripe_ref: string
        }
        Returns: Json
      }
      spend_credits: {
        Args: { _amount: number; _meta?: Json; _reason: string; _user: string }
        Returns: boolean
      }
      spend_for_feature: {
        Args: { _feature: string; _meta?: Json; _user: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "free" | "premium" | "ultra" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["free", "premium", "ultra", "admin"],
    },
  },
} as const
