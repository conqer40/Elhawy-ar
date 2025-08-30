
import { useCallback } from 'react';

export const useSpeechSynthesis = () => {
  const speak = useCallback((text: string, lang: string = 'ar-SA') => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      window.speechSynthesis.cancel(); // Cancel any previous speech
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn('Speech Synthesis not supported in this browser.');
    }
  }, []);

  return { speak };
};
