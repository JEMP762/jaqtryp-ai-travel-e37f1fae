import { z } from "zod";

// George: a fixed male voice, independent of the translation/training voices.
export const JAQ_VOICE_ID = "JBFqnCBsd6RMkjVDRZzb";
export const jaqSpeechInput = z.object({
  text: z.string().trim().min(1).max(5000),
  lang: z.enum(["pt-BR", "en-US", "es-ES", "fr-FR", "it-IT", "de-DE", "ja-JP", "zh-CN", "ko-KR", "ar-SA", "ru-RU", "nl-NL", "tr-TR", "hi-IN"]),
});

export function jaqSpeechBody(text: string) {
  return {
    text,
    model_id: "eleven_multilingual_v2",
    voice_settings: { stability: 0.5, similarity_boost: 0.75, use_speaker_boost: true },
  };
}