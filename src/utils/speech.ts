let currentOnEnd: (() => void) | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore speech cancel errors
  }
  if (currentOnEnd) {
    const cb = currentOnEnd;
    currentOnEnd = null;
    cb();
  }
}

export function speakText(text: string, rate = 1.0, onEnd?: () => void): void {
  if (!isSpeechSupported()) {
    onEnd?.();
    return;
  }

  try {
    stopSpeaking();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    currentOnEnd = onEnd ?? null;

    utter.onend = () => {
      if (currentOnEnd === onEnd) {
        currentOnEnd = null;
      }
      onEnd?.();
    };

    utter.onerror = () => {
      if (currentOnEnd === onEnd) {
        currentOnEnd = null;
      }
      onEnd?.();
    };

    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}
