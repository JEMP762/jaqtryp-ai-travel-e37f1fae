import * as React from "react";
import { authedJsonHeaders } from "@/lib/authed-fetch";
import { toast } from "sonner";
import { transcribeVoice } from "@/lib/voice-transcription";

/** Split text into <=170 char chunks at sentence/word boundaries for /api/tts. */
function chunkText(text: string, max = 170): string[] {
  const clean = text
    .replace(/[*_#`>|\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const out: string[] = [];
  let rest = clean;
  while (rest.length > max) {
    let cut = Math.max(
      rest.lastIndexOf(". ", max),
      rest.lastIndexOf("? ", max),
      rest.lastIndexOf("! ", max),
      rest.lastIndexOf(", ", max),
    );
    if (cut < 40) cut = rest.lastIndexOf(" ", max);
    if (cut < 1) cut = max;
    out.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) out.push(rest);
  return out;
}

let currentAudio: HTMLAudioElement | null = null;
let playToken = 0;
let stopPlayback: (() => void) | null = null;
const jaqAudioCache = new Map<string, Blob>();

export function stopSpeaking() {
  playToken++;
  stopPlayback?.();
  stopPlayback = null;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
}

/** Speak text aloud using the app's TTS endpoint. Resolves when finished or stopped. */
export async function speak(text: string, lang = "pt-BR", rate = 1, voice: "default" | "jaq" = "default"): Promise<void> {
  stopSpeaking();
  const token = playToken;
  if (voice === "jaq") {
    const clean = text.replace(/[*_#`>|\[\]()]/g, " ").replace(/\s+/g, " ").trim();
    if (!clean) return;
    const key = JSON.stringify([lang, clean]);
    try {
      let blob = jaqAudioCache.get(key);
      if (!blob) {
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: await authedJsonHeaders(),
          body: JSON.stringify({ text: clean, lang }),
        });
        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.error || "A voz do JAQ está indisponível no momento.");
        }
        blob = await response.blob();
        if (jaqAudioCache.size >= 30) {
          const oldest = jaqAudioCache.keys().next().value;
          if (oldest) jaqAudioCache.delete(oldest);
        }
        jaqAudioCache.set(key, blob);
      }
      if (token !== playToken) return;
      const audioUrl = URL.createObjectURL(blob);
      try {
        await new Promise<void>((resolve, reject) => {
          const audio = new Audio(audioUrl);
          currentAudio = audio;
          stopPlayback = resolve;
          audio.playbackRate = rate;
          audio.onended = () => resolve();
          audio.onerror = () => reject(new Error("Não foi possível reproduzir o áudio do JAQ."));
          audio.play().catch(reject);
        });
      } finally {
        URL.revokeObjectURL(audioUrl);
        if (token === playToken) { currentAudio = null; stopPlayback = null; }
      }
    } catch (error) {
      if (token === playToken) toast.error(error instanceof Error ? error.message : "Não foi possível ouvir o JAQ.");
    }
    return;
  }
  for (const part of chunkText(text)) {
    if (token !== playToken) return;
    await new Promise<void>((resolve) => {
      const audio = new Audio(`/api/tts?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(part)}`);
      audio.playbackRate = rate;
      currentAudio = audio;
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }
  if (token === playToken) currentAudio = null;
}

/** Record from the microphone and transcribe via /api/public/stt. */
export function useVoiceRecorder(lang: string, onText: (text: string) => void) {
  const [recording, setRecording] = React.useState(false);
  const [transcribing, setTranscribing] = React.useState(false);
  const recRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<Blob[]>([]);
  const onTextRef = React.useRef(onText);
  onTextRef.current = onText;

  const start = async (): Promise<string | null> => {
    if (recording || transcribing) return null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/webm", "audio/mp4", "audio/ogg"].find((m) =>
        typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m),
      );
      const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunksRef.current = [];
      rec.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const type = rec.mimeType || mime || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        setTranscribing(true);
        try {
          const headers = await authedJsonHeaders();
          delete headers["Content-Type"];
          onTextRef.current(await transcribeVoice(blob, lang, headers));
        } catch (error) {
          toast.error(error instanceof Error ? error.message : "Não foi possível transcrever o áudio. Tente novamente ou digite sua resposta.");
        } finally {
          setTranscribing(false);
        }
      };
      rec.start();
      recRef.current = rec;
      setRecording(true);
      return null;
    } catch (e) {
      return (e as Error).message || "Microfone indisponível.";
    }
  };

  const stop = () => {
    recRef.current?.stop();
    recRef.current = null;
    setRecording(false);
  };

  React.useEffect(() => () => recRef.current?.stop(), []);

  return { recording, transcribing, start, stop };
}
