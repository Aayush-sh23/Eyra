import { useEffect, useMemo, useRef, useState } from "react";

const DURATION_SECONDS = 300;

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function VoiceControls({ onTranscript, onAutoStop, activeLanguage = "hinglish" }) {
  const [isListening, setIsListening] = useState(false);
  const [remaining, setRemaining] = useState(DURATION_SECONDS);
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);

  const speechSupported = useMemo(
    () => Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    []
  );

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    let timer;
    if (isListening) {
      timer = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            stopListening();
            onAutoStop?.();
            return DURATION_SECONDS;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isListening, onAutoStop]);

  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    if (activeLanguage === "hindi") utterance.lang = "hi-IN";
    if (activeLanguage === "english") utterance.lang = "en-US";
    if (activeLanguage === "hinglish") utterance.lang = "hi-IN";
    window.speechSynthesis.speak(utterance);
  };

  const stopListening = () => {
    isListeningRef.current = false;
    recognitionRef.current?.stop();
    setIsListening(false);
    setRemaining(DURATION_SECONDS);
  };

  const startListening = () => {
    if (!speechSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = activeLanguage === "english" ? "en-US" : "hi-IN";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      onTranscript(transcript, speakText);
    };

    recognition.onend = () => {
      if (isListeningRef.current) recognition.start();
    };

    recognition.start();
    recognitionRef.current = recognition;
    isListeningRef.current = true;
    setIsListening(true);
    setRemaining(DURATION_SECONDS);
  };

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 text-sm text-slate-200">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium">Voice Mode (5 min)</span>
        <span className="text-indigo-300">{formatTime(remaining)}</span>
      </div>

      {!speechSupported && (
        <p className="text-xs text-amber-300">Speech API not supported in this browser.</p>
      )}

      <div className="mt-2 flex gap-2">
        <button
          className="rounded-lg bg-indigo-500 px-3 py-2 font-medium text-white disabled:opacity-40"
          onClick={startListening}
          disabled={!speechSupported || isListening}
        >
          Start Voice Mode
        </button>
        <button
          className="rounded-lg bg-slate-700 px-3 py-2 font-medium text-slate-100 disabled:opacity-40"
          onClick={stopListening}
          disabled={!isListening}
        >
          Stop
        </button>
      </div>
    </div>
  );
}

export default VoiceControls;
