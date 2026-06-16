export const isSpeechSupported = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

export const speakDutch = (text) => {
  if (!isSpeechSupported() || !text) {
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const dutchVoice = voices.find((voice) => voice.lang?.toLocaleLowerCase().startsWith('nl'));

  if (dutchVoice) {
    utterance.voice = dutchVoice;
  }

  utterance.lang = dutchVoice?.lang || 'nl-NL';
  utterance.rate = 0.9;
  utterance.pitch = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);

  return true;
};
