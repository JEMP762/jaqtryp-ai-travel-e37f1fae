import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { transcribeVoice } from "./voice-transcription";

const originalFetch = globalThis.fetch;
const audio = new Blob([new Uint8Array(2000)], { type: "audio/webm" });
describe("voice transcription errors", () => {
  afterEach(() => { globalThis.fetch = originalFetch; });
  it("reports insufficient credits rather than resolving silently", async () => {
    globalThis.fetch = async () => Response.json({ error: "Créditos insuficientes" }, { status: 402 });
    await assert.rejects(transcribeVoice(audio, "en-US", {}), /Créditos insuficientes/);
  });
  it("reports short recordings without a network request", async () => {
    globalThis.fetch = async () => { assert.fail("Short audio must not be submitted"); };
    await assert.rejects(transcribeVoice(new Blob(["short"]), "en-US", {}), /Áudio muito curto/);
  });
  it("reports empty successful transcriptions", async () => {
    globalThis.fetch = async () => Response.json({ text: " " });
    await assert.rejects(transcribeVoice(audio, "en-US", {}), /Nenhuma fala reconhecida/);
  });
  it("returns the recognized answer", async () => {
    globalThis.fetch = async () => Response.json({ text: "I am visiting for tourism." });
    assert.equal(await transcribeVoice(audio, "en-US", {}), "I am visiting for tourism.");
  });
});