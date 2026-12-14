export function speakText(text: string, lang: 'zh' | 'en' = 'zh'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : 'zh-TW';
    utterance.rate = lang === 'en' ? 0.96 : 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      lang === 'en'
        ? voices.find((v) => v.lang.startsWith('en-US') || v.lang.startsWith('en'))
        : voices.find((v) => v.lang.includes('zh-TW') || v.lang.includes('zh'));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function speakTraditionalChinese(text: string): boolean {
  return speakText(text, 'zh');
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
