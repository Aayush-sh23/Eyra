const moodKeywords = {
  happy: ["happy", "great", "awesome", "excited", "mast", "khush", "good day"],
  sad: ["sad", "down", "cry", "hurt", "dukhi", "depressed", "alone"],
  stressed: ["stress", "anxious", "deadline", "pressure", "overwhelmed", "tension"],
  lonely: ["lonely", "no one", "isolated", "akela", "ignored"],
  confused: ["confused", "unsure", "stuck", "pata nahi", "what should i do", "lost"]
};

export function detectMood(text = "") {
  const lower = text.toLowerCase();

  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    if (keywords.some((keyword) => lower.includes(keyword))) {
      return mood;
    }
  }

  return "neutral";
}

export function summarizeMood(messages = []) {
  const totals = messages.reduce((acc, msg) => {
    const mood = msg.mood || detectMood(msg.text);
    acc[mood] = (acc[mood] || 0) + 1;
    return acc;
  }, {});

  const topMood = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] || "neutral";
  return { totals, topMood };
}
