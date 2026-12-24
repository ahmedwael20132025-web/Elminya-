import { Language } from '../types/heritage';

// Built-in browser Speech Synthesis narration helper for site audio-guide mode
export function speakHeritageText(
  text: string,
  lang: Language,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
  utterance.rate = lang === 'ar' ? 0.94 : 0.96;
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) =>
    v.lang.toLowerCase().startsWith(lang === 'ar' ? 'ar' : 'en')
  );
  if (match) utterance.voice = match;

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopHeritageSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
