export type RecordingSample = {
  automatic: boolean;
  elapsedMs: number;
  speechMs: number;
  peak: number;
  bytes: number;
};

// Capture this sample BEFORE cleaning up the microphone/VAD.
export function acceptsRecording(sample: RecordingSample): boolean {
  if (sample.bytes < 1200) return false;
  if (!sample.automatic) return sample.elapsedMs >= 400;
  return sample.elapsedMs >= 900 && sample.speechMs >= 280 && sample.peak >= 0.032;
}

const FILLER_ONLY = /^(h+m+|hu+m+|u+h+|u+m+|a+h+|e+h+|hã+|m+)$/i;

// Only discard transcripts with no real words; short answers ("Hola", "Yes", "Sí") are valid speech.
export function isLikelyNoiseTranscript(text: string): boolean {
  const clean = text.trim().replace(/[\s.,!?¡¿…"'()-]+/g, " ").trim();
  if (!clean || !/\p{L}|\p{N}/u.test(clean)) return true;
  return clean.split(/\s+/).every((w) => FILLER_ONLY.test(w));
}
