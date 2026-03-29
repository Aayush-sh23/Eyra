function ChatBubble({ role, text, mood }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-lg transition-all md:max-w-[75%] ${
          isUser
            ? "rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-500 text-white"
            : "rounded-bl-md border border-slate-700 bg-slate-800/95 text-slate-100"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{text}</p>
        {!isUser && mood && (
          <span className="mt-2 inline-block rounded-full bg-slate-700 px-2 py-0.5 text-[10px] uppercase tracking-wide text-emerald-300">
            {mood}
          </span>
        )}
      </div>
    </div>
  );
}

export default ChatBubble;
