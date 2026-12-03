import { createFileRoute } from "@tanstack/react-router";
import { requireAuthFromRequest } from "@/lib/auth-route.server";
import { JAQ_VOICE_ID, jaqSpeechBody, jaqSpeechInput } from "@/lib/jaq-voice";

const SUPPORTED_LANGS = new Set([
  "pt-BR",
  "en-US",
  "es-ES",
  "fr-FR",
  "it-IT",
  "de-DE",
  "ja-JP",
  "zh-CN",
  "ko-KR",
  "ar-SA",
  "ru-RU",
  "nl-NL",
  "tr-TR",
  "hi-IN",
]);

export const Route = createFileRoute("/api/tts")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = await requireAuthFromRequest(request);
        if (!auth.ok) return auth.response;
        const parsed = jaqSpeechInput.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Pedido de áudio inválido." }, { status: 400 });
        const apiKey = process.env["ELEVENLABS_API_KEY"];
        if (!apiKey) return Response.json({ error: "A voz do JAQ está indisponível no momento." }, { status: 503 });
        try {
          const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${JAQ_VOICE_ID}?output_format=mp3_44100_128`, {
            method: "POST",
            headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
            body: JSON.stringify(jaqSpeechBody(parsed.data.text)),
          });
          if (!response.ok) {
            console.error("JAQ speech failed", response.status);
            return Response.json({ error: "Não foi possível reproduzir a voz do JAQ. Tente novamente mais tarde." }, { status: 502 });
          }
          return new Response(response.body, { headers: { "content-type": "audio/mpeg", "cache-control": "private, no-store" } });
        } catch {
          return Response.json({ error: "Não foi possível conectar à voz do JAQ." }, { status: 502 });
        }
      },
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const text = (url.searchParams.get("text") || "").trim().slice(0, 180);
        const lang = url.searchParams.get("lang") || "pt-BR";

        if (!text) return new Response("Missing text", { status: 400 });
        if (!SUPPORTED_LANGS.has(lang)) return new Response("Unsupported language", { status: 400 });

        const upstream = new URL("https://translate.google.com/translate_tts");
        upstream.searchParams.set("ie", "UTF-8");
        upstream.searchParams.set("client", "tw-ob");
        upstream.searchParams.set("tl", lang);
        upstream.searchParams.set("q", text);

        const resp = await fetch(upstream, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Safari/537.36",
            Accept: "audio/mpeg,*/*;q=0.8",
          },
        });

        if (!resp.ok || !resp.body) return new Response("TTS unavailable", { status: 502 });

        return new Response(resp.body, {
          headers: {
            "content-type": resp.headers.get("content-type") || "audio/mpeg",
            "cache-control": "public, max-age=86400",
          },
        });
      },
    },
  },
});