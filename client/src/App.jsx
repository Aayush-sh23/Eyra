import { useEffect, useMemo, useRef, useState } from "react";
import ChatBubble from "./components/ChatBubble";
import BackgroundScene from "./components/BackgroundScene";
import VoiceControls from "./components/VoiceControls";
import {
  downloadReport,
  runMoodAnalysis,
  sendChat,
  startVoiceMode
} from "./lib/api";

const SESSION_KEY = "eyra_session_messages_v1";

const proactiveOpeners = {
  teen: [
    "Boards prep ka scene kaisa chal raha hai?",
    "Aaj padhai focus hui ya mind idhar-udhar gaya?",
    "Future ko leke confusion normal hai yaar, batana chahega?"
  ],
  adult: [
    "Aaj workload ne kitna pressure diya?",
    "Career aur personal life balance karna tough lag raha hai kya?",
    "Aaj ka biggest stress point kya tha?"
  ]
};

function loadSessionMessages() {
  try {
    const stored = window.sessionStorage.getItem(SESSION_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (_error) {
    return null;
  }
}

function App() {
  const bottomRef = useRef(null);
  const [messages, setMessages] = useState(() => {
    const saved = loadSessionMessages();
    if (saved?.length) return saved;
    return [
      {
        id: crypto.randomUUID(),
        role: "assistant",
        text: "Hey, main Eyra hoon 💜 Tu kaise feel kar raha hai aaj?",
        mood: "neutral"
      }
    ];
  });
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("hinglish");
  const [age, setAge] = useState(22);
  const [loading, setLoading] = useState(false);
  const [lastMood, setLastMood] = useState("neutral");

  useEffect(() => {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") return prev;

        const pool = age <= 18 ? proactiveOpeners.teen : proactiveOpeners.adult;
        const next = pool[Math.floor(Math.random() * pool.length)];
        return [...prev, { id: crypto.randomUUID(), role: "assistant", text: next, mood: "neutral" }];
      });
    }, 90000);

    return () => clearInterval(interval);
  }, [age]);

  const moodStats = useMemo(() => {
    const counts = {};
    messages.forEach((msg) => {
      if (msg.role !== "user") return;
      counts[msg.mood || "neutral"] = (counts[msg.mood || "neutral"] || 0) + 1;
    });
    return counts;
  }, [messages]);

  const handleSend = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || loading) return null;
    setLoading(true);

    const userMessage = { id: crypto.randomUUID(), role: "user", text, mood: null };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");

    try {
      const moodResult = await runMoodAnalysis({ text });
      userMessage.mood = moodResult.data.mood;
      setLastMood(moodResult.data.mood);

      const chatResult = await sendChat({
        message: text,
        age,
        language,
        mood: moodResult.data.mood,
        history: updatedMessages.slice(-12)
      });

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: chatResult.data.reply,
        mood: moodResult.data.mood
      };

      setMessages([...updatedMessages, assistantMessage]);
      return assistantMessage.text;
    } catch (_error) {
      const fallback = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: "Oops, thoda glitch ho gaya. Ek baar fir try karein?",
        mood: "neutral"
      };
      setMessages([...updatedMessages, fallback]);
      return fallback.text;
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = async () => {
    const userMessages = messages.filter((m) => m.role === "user");
    if (!userMessages.length) return;

    const blobResponse = await downloadReport({
      age,
      language,
      messages: userMessages,
      moodStats
    });

    const url = window.URL.createObjectURL(new Blob([blobResponse.data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = "eyra-report.zip";
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const onVoiceTranscript = async (transcript, speakText) => {
    const replyText = await handleSend(transcript);
    if (replyText) speakText(replyText);
  };

  const startVoiceSession = async () => {
    try {
      await startVoiceMode();
    } catch (error) {
      console.error("Voice session failed", error);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <BackgroundScene />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 p-4 md:p-8">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <div>
            <h1 className="text-2xl font-bold">Eyra - AI Companion</h1>
            <p className="text-sm text-slate-300">Your smart emotional friend.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
            >
              {[16, 18, 22, 25].map((option) => (
                <option key={option} value={option}>
                  Eyra Age {option}
                </option>
              ))}
            </select>

            <select
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="hinglish">Hinglish</option>
              <option value="hindi">Hindi</option>
              <option value="english">English</option>
            </select>

            <button
              className="rounded-lg bg-emerald-600 px-3 py-2 font-medium"
              onClick={handleDownloadReport}
            >
              Download Report
            </button>
          </div>
        </header>

        <div className="grid flex-1 gap-4 md:grid-cols-[1fr_300px]">
          <section className="flex min-h-[65vh] flex-col rounded-2xl border border-slate-800 bg-slate-900/80">
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <ChatBubble key={msg.id} role={msg.role} text={msg.text} mood={msg.mood} />
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-slate-800 p-4">
              <div className="flex items-center gap-2">
                <input
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-indigo-500"
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                  className="rounded-xl bg-indigo-500 px-5 py-3 font-medium text-white disabled:opacity-50"
                  disabled={loading}
                  onClick={() => handleSend()}
                >
                  {loading ? "..." : "Send"}
                </button>
              </div>
            </div>
          </section>

          <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-sm text-slate-300">
              Last detected mood: <b>{lastMood}</b>
            </p>

            <VoiceControls
              activeLanguage={language}
              onTranscript={onVoiceTranscript}
              onAutoStop={startVoiceSession}
            />

            <div className="rounded-xl border border-slate-700 p-3 text-sm">
              <p className="font-medium">Mood Snapshot</p>
              <ul className="mt-2 space-y-1 text-slate-300">
                {Object.keys(moodStats).length === 0 && <li>No entries yet</li>}
                {Object.entries(moodStats).map(([mood, count]) => (
                  <li key={mood}>
                    {mood}: {count}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default App;
