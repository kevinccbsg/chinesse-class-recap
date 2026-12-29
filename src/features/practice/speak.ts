// Chrome drops the sound halfway if nothing holds on to the utterance.
let current: SpeechSynthesisUtterance | null = null;

/** "online": the only Chinese voice needs a connection. "missing": there is none. */
export type VoiceStatus = "ok" | "online" | "missing";

export function speak(text: string, { slow = false } = {}): VoiceStatus {
  if (!("speechSynthesis" in window)) return "missing";
  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  // Android writes zh_CN; zh-HK is Cantonese.
  const mandarin = voices.filter((v) => /^(zh[-_]CN|cmn)/i.test(v.lang));
  const voice = mandarin.find((v) => v.localService) ?? mandarin.at(0);
  // An empty list only means that the browser has not loaded the voices yet.
  if (!voice && voices.length > 0) return "missing";

  synth.cancel();
  current = new SpeechSynthesisUtterance(text);
  current.lang = "zh-CN";
  current.rate = slow ? 0.5 : 0.85;
  if (voice) current.voice = voice;
  synth.speak(current);
  return voice && !voice.localService ? "online" : "ok";
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
