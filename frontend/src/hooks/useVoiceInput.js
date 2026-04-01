// Voice recognition hook using Web Speech API
import { useState, useRef, useCallback, useEffect } from 'react';

export function useVoiceInput({ onTranscript }) {
  const [isListening, setIsListening]     = useState(false);
  const [isSupported, setIsSupported]     = useState(false);
  const [interimText, setInterimText]     = useState('');
  const recognitionRef = useRef(null);

  // Detect browser support once
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
  }, []);

  const startListening = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous      = false;
    recognition.interimResults  = true;
    recognition.lang            = 'en-US';
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      let interim = '';
      let final   = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) final += t;
        else interim += t;
      }
      setInterimText(interim);
      if (final) {
        onTranscript(final);
        setInterimText('');
      }
    };

    recognition.onerror = (e) => {
      console.warn('Speech error:', e.error);
      setIsListening(false);
      setInterimText('');
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimText('');
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [onTranscript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimText('');
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) stopListening();
    else             startListening();
  }, [isListening, startListening, stopListening]);

  return { isListening, isSupported, interimText, toggleListening, stopListening };
}
