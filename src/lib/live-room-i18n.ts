export type LiveRoomMicText = {
  mode: string;
  modeHold: string;
  modeToggle: string;
  modeAuto: string;
  waitingGuest: string;
  waitingJoin: string;
  holdIdle: string;
  holdListening: string;
  tapIdle: string;
  tapListening: string;
  autoListening: string;
  autoReady: string;
  autoOff: string;
  autoTurnOn: string;
  autoTurnOff: string;
  guideHold: string;
  guideTap: string;
  keepTalkingTapToSend: string;
  holdLonger: string;
  finishing: string;
  transcribing: string;
  translating: string;
  nothingCaptured: string;
  micDenied: string;
  micError: string;
};

const pt: LiveRoomMicText = {
  mode: "Modo:",
  modeHold: "Segurar p/ falar",
  modeToggle: "Toque p/ falar",
  modeAuto: "Automático",
  waitingGuest: "Aguardando convidado…",
  waitingJoin: "Aguardando alguém entrar com o link…",
  holdIdle: "Segure o microfone e fale (ou barra de espaço)",
  holdListening: "🎙 Ouvindo… solte para enviar",
  tapIdle: "Toque no microfone para começar a falar",
  tapListening: "🎙 Ouvindo… toque para parar e enviar",
  autoListening: "Ouvindo — pare de falar para enviar",
  autoReady: "Tradução automática ligada — pode falar",
  autoOff: "Toque em “Ligar tradução automática” para começar",
  autoTurnOn: "🎙 Ligar tradução automática",
  autoTurnOff: "Desligar tradução automática",
  guideHold: "Segure o botão do microfone abaixo e fale.",
  guideTap: "Toque no microfone abaixo para começar a falar.",
  keepTalkingTapToSend: "🎙 Gravando… fale e toque de novo para enviar",
  holdLonger: "Fale um pouco mais antes de enviar",
  finishing: "Finalizando…",
  transcribing: "Transcrevendo…",
  translating: "Traduzindo e gerando voz…",
  nothingCaptured: "Nada foi captado. Fale mais perto do microfone.",
  micDenied: "Permissão de microfone negada",
  micError: "Erro no microfone",
};

const en: LiveRoomMicText = {
  mode: "Mode:",
  modeHold: "Hold to talk",
  modeToggle: "Tap to talk",
  modeAuto: "Automatic",
  waitingGuest: "Waiting for the other person…",
  waitingJoin: "Waiting for someone to join with the link…",
  holdIdle: "Hold the microphone and speak (or spacebar)",
  holdListening: "🎙 Listening… release to send",
  tapIdle: "Tap the microphone to start speaking",
  tapListening: "🎙 Listening… tap again to stop and send",
  autoListening: "Listening — stop talking to send",
  autoReady: "Automatic translation on — go ahead and speak",
  autoOff: "Tap “Turn on automatic translation” to start",
  autoTurnOn: "🎙 Turn on automatic translation",
  autoTurnOff: "Turn off automatic translation",
  guideHold: "Hold the microphone button below and speak.",
  guideTap: "Tap the microphone below to start speaking.",
  keepTalkingTapToSend: "🎙 Recording… speak, then tap again to send",
  holdLonger: "Speak a little longer before sending",
  finishing: "Finishing…",
  transcribing: "Transcribing…",
  translating: "Translating and creating voice…",
  nothingCaptured: "Nothing was heard. Speak closer to the microphone.",
  micDenied: "Microphone permission denied",
  micError: "Microphone error",
};

const es: LiveRoomMicText = {
  mode: "Modo:",
  modeHold: "Mantener para hablar",
  modeToggle: "Tocar para hablar",
  modeAuto: "Automático",
  waitingGuest: "Esperando a la otra persona…",
  waitingJoin: "Esperando que alguien entre con el enlace…",
  holdIdle: "Mantén el micrófono pulsado y habla (o barra espaciadora)",
  holdListening: "🎙 Escuchando… suelta para enviar",
  tapIdle: "Toca el micrófono para empezar a hablar",
  tapListening: "🎙 Escuchando… toca otra vez para parar y enviar",
  autoListening: "Escuchando — deja de hablar para enviar",
  autoReady: "Traducción automática activada — puedes hablar",
  autoOff: "Toca “Activar traducción automática” para empezar",
  autoTurnOn: "🎙 Activar traducción automática",
  autoTurnOff: "Desactivar traducción automática",
  guideHold: "Mantén pulsado el micrófono de abajo y habla.",
  guideTap: "Toca el micrófono de abajo para empezar a hablar.",
  keepTalkingTapToSend: "🎙 Grabando… habla y toca otra vez para enviar",
  holdLonger: "Habla un poco más antes de enviar",
  finishing: "Finalizando…",
  transcribing: "Transcribiendo…",
  translating: "Traduciendo y generando voz…",
  nothingCaptured: "No se escuchó nada. Habla más cerca del micrófono.",
  micDenied: "Permiso de micrófono denegado",
  micError: "Error del micrófono",
};

const fr: LiveRoomMicText = {
  ...en,
  mode: "Mode :",
  modeHold: "Maintenir pour parler",
  modeToggle: "Toucher pour parler",
  modeAuto: "Automatique",
  waitingGuest: "En attente de l'autre personne…",
  waitingJoin: "En attente que quelqu'un rejoigne avec le lien…",
  holdIdle: "Maintenez le micro et parlez",
  holdListening: "🎙 Écoute… relâchez pour envoyer",
  tapIdle: "Touchez le micro pour commencer à parler",
  tapListening: "🎙 Écoute… touchez à nouveau pour envoyer",
  autoListening: "Écoute — arrêtez de parler pour envoyer",
  autoReady: "Traduction automatique activée — vous pouvez parler",
  autoOff: "Touchez « Activer la traduction automatique » pour commencer",
  autoTurnOn: "🎙 Activer la traduction automatique",
  autoTurnOff: "Désactiver la traduction automatique",
  guideHold: "Maintenez le bouton micro ci-dessous et parlez.",
  guideTap: "Touchez le micro ci-dessous pour commencer à parler.",
  keepTalkingTapToSend: "🎙 Enregistrement… parlez puis touchez pour envoyer",
  holdLonger: "Parlez un peu plus avant d'envoyer",
  finishing: "Finalisation…",
  transcribing: "Transcription…",
  translating: "Traduction et voix en cours…",
  nothingCaptured: "Rien n'a été entendu. Parlez plus près du micro.",
  micDenied: "Accès au micro refusé",
  micError: "Erreur du micro",
};

const it: LiveRoomMicText = {
  ...en,
  mode: "Modalità:",
  modeHold: "Tieni premuto",
  modeToggle: "Tocca per parlare",
  modeAuto: "Automatico",
  waitingGuest: "In attesa dell'altra persona…",
  waitingJoin: "In attesa che qualcuno entri con il link…",
  holdIdle: "Tieni premuto il microfono e parla",
  holdListening: "🎙 Ascolto… rilascia per inviare",
  tapIdle: "Tocca il microfono per iniziare a parlare",
  tapListening: "🎙 Ascolto… tocca di nuovo per inviare",
  autoListening: "Ascolto — smetti di parlare per inviare",
  autoReady: "Traduzione automatica attiva — puoi parlare",
  autoOff: "Tocca “Attiva traduzione automatica” per iniziare",
  autoTurnOn: "🎙 Attiva traduzione automatica",
  autoTurnOff: "Disattiva traduzione automatica",
  guideHold: "Tieni premuto il microfono qui sotto e parla.",
  guideTap: "Tocca il microfono qui sotto per iniziare a parlare.",
  keepTalkingTapToSend: "🎙 Registrazione… parla e tocca di nuovo per inviare",
  holdLonger: "Parla un po' di più prima di inviare",
  finishing: "Completamento…",
  transcribing: "Trascrizione…",
  translating: "Traduzione e voce in corso…",
  nothingCaptured: "Non si è sentito nulla. Parla più vicino al microfono.",
  micDenied: "Permesso microfono negato",
  micError: "Errore del microfono",
};

const de: LiveRoomMicText = {
  ...en,
  mode: "Modus:",
  modeHold: "Halten zum Sprechen",
  modeToggle: "Tippen zum Sprechen",
  modeAuto: "Automatisch",
  waitingGuest: "Warte auf die andere Person…",
  waitingJoin: "Warte, bis jemand über den Link beitritt…",
  holdIdle: "Mikrofon gedrückt halten und sprechen",
  holdListening: "🎙 Hört zu… loslassen zum Senden",
  tapIdle: "Tippe auf das Mikrofon, um zu sprechen",
  tapListening: "🎙 Hört zu… erneut tippen zum Senden",
  autoListening: "Hört zu — aufhören zu sprechen zum Senden",
  autoReady: "Automatische Übersetzung an — du kannst sprechen",
  autoOff: "Tippe auf „Automatische Übersetzung an“, um zu starten",
  autoTurnOn: "🎙 Automatische Übersetzung an",
  autoTurnOff: "Automatische Übersetzung aus",
  guideHold: "Halte das Mikrofon unten gedrückt und sprich.",
  guideTap: "Tippe unten auf das Mikrofon, um zu sprechen.",
  keepTalkingTapToSend: "🎙 Aufnahme… sprich und tippe erneut zum Senden",
  holdLonger: "Sprich etwas länger vor dem Senden",
  finishing: "Wird beendet…",
  transcribing: "Wird transkribiert…",
  translating: "Übersetzung und Stimme werden erstellt…",
  nothingCaptured: "Nichts gehört. Sprich näher am Mikrofon.",
  micDenied: "Mikrofonzugriff verweigert",
  micError: "Mikrofonfehler",
};

const BY_PREFIX: Record<string, LiveRoomMicText> = { pt, en, es, fr, it, de };

export function liveRoomMicText(lang: string): LiveRoomMicText {
  const prefix = (lang || "").slice(0, 2).toLowerCase();
  return BY_PREFIX[prefix] ?? en;
}
