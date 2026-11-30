export async function transcribeVoice(blob: Blob, lang: string, headers: Record<string, string>): Promise<string> {
  if (blob.size < 1200) throw new Error("Áudio muito curto. Grave novamente ou digite sua resposta.");
  const fd = new FormData();
  const ext = blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm";
  fd.append("audio", blob, `audio.${ext}`);
  fd.append("lang", lang);
  const resp = await fetch("/api/public/stt", { method: "POST", body: fd, headers });
  const data = (await resp.json().catch(() => ({}))) as { text?: string; error?: string };
  if (!resp.ok) throw new Error(data.error || "Não foi possível transcrever o áudio. Tente novamente ou digite sua resposta.");
  if (!data.text?.trim()) throw new Error("Nenhuma fala reconhecida. Grave novamente ou digite sua resposta.");
  return data.text;
}