import { test } from "node:test";
import assert from "node:assert/strict";
import { JAQ_VOICE_ID, jaqSpeechBody, jaqSpeechInput } from "./jaq-voice";

test("JAQ uses George's fixed male voice", () => {
  assert.equal(JAQ_VOICE_ID, "JBFqnCBsd6RMkjVDRZzb");
});

test("spoken responses preserve the selected-language text", () => {
  const input = jaqSpeechInput.parse({ text: "Hola, soy JAQ.", lang: "es-ES" });
  assert.equal(jaqSpeechBody(input.text).text, "Hola, soy JAQ.");
  assert.equal(jaqSpeechBody(input.text).model_id, "eleven_multilingual_v2");
});

test("speech rejects empty or oversized requests and unsupported languages", () => {
  assert.equal(jaqSpeechInput.safeParse({ text: " ", lang: "pt-BR" }).success, false);
  assert.equal(jaqSpeechInput.safeParse({ text: "a".repeat(5001), lang: "pt-BR" }).success, false);
  assert.equal(jaqSpeechInput.safeParse({ text: "Olá", lang: "unknown" }).success, false);
});