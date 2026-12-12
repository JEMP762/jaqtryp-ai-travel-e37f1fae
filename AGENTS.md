# Architecture rules

- Travel-agent speech opts into authenticated POST TTS and session-memory audio reuse; the shared GET speech path stays unchanged to isolate translation and training audio.

- Referral reward settings expose only the two user-facing reward types and their display columns to identified non-guest users; audit fields and management stay server-only to preserve referrals without exposing internal configuration.

- Live-room recording snapshots VAD evidence before microphone cleanup and reconciles persisted messages without re-running translation, so automatic speech and missed broadcasts do not lose results.
- Live-room message deduplication resets only for a different room or participant, never for language/name subscription changes, to prevent replay during reconciliation.
- Enabled widget sales fail closed before AI generation or credit charging when payment setup is unavailable; persisted protected results require confirmed payment independently of current sale settings, to prevent accidental free delivery.
- Entry context records its first capture time and login compares it to account creation time; only accounts created after that entry receive contextual onboarding, so referral attribution cannot redirect returning accounts into setup.
- Live-room transcripts are discarded only when empty or filler-only, and mic instructions follow the participant's chosen language with tap-to-talk as default, so guests' short answers and first taps reach translation.
- Microphone transcription uses a shared validated helper and reports asynchronous failures through the recorder's UI error handler, so both training and chat avoid silent failures.

- SMART ROUTE lives in its own components and library directory under the existing `/_app` shell; only an additive menu entry touches the shell, to preserve existing flows.
- SMART ROUTE geographic queries use authenticated server functions with the Google Maps connector and no AI or credit/payment mutations, to keep provider data and existing billing isolated.
- SMART ROUTE reads existing owner-scoped itinerary results but holds confirmed stops and live GPS only in session memory, to avoid changing saved planner data or retaining location history.
- SMART ROUTE pauses browser GPS when hidden and cleans up on exit; background navigation is delegated to an external maps app rather than promising browser capabilities it does not have.- Checkout, billing-portal and OAuth return URLs pass `src/lib/safe-return-url.ts`, so payment flows can only send people back to the app's own domains.
- Credit spending, role and subscription checks are bound to the caller in the database, and free-plan wallet limits plus live-room host assignment are enforced by triggers, so direct database calls cannot bypass server checks.
- Flight checkout prices come from the provider's offer, never the client; stay bookings stay admin-only until a customer payment step exists.
