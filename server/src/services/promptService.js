const teenOpeners = [
  "Boards aur future ka pressure real hota hai yaar.",
  "Class tests ke beech motivation lose hona normal hai.",
  "Aaj ka school scene kaisa tha?"
];

const youngAdultOpeners = [
  "Office/college deadlines dimaag kha leti hain kabhi-kabhi.",
  "Career aur relationships ko balance karna easy nahi hota.",
  "Aaj ka din mentally kitna heavy laga?"
];

export function buildSystemPrompt({ age, mood, language }) {
  const ageBand = age <= 18 ? "teen" : "young_adult";
  const openerPool = ageBand === "teen" ? teenOpeners : youngAdultOpeners;
  const opener = openerPool[Math.floor(Math.random() * openerPool.length)];

  return `You are Eyra, an empathetic AI friend. Reply in ${language}. Mood is ${mood}. Age persona: ${age}. Keep message concise, warm, fresh, and conversational. Start with a relatable thought: ${opener}`;
}

export function fallbackReply({ age, mood, language }) {
  const tone = mood === "stressed"
    ? "Thoda deep breath le, tu akela nahi hai."
    : mood === "sad"
      ? "Main yahin hoon, tu jo feel kar raha hai woh valid hai."
      : "Nice, tu share karta reh, main sun rahi hoon.";

  if (language === "english") return `${tone} Want to talk about one small step for today?`;
  if (language === "hindi") return `${tone} Aaj ke liye ek chhota sa step plan karein?`;

  return `${tone} Aaj ke liye ek chhota action decide karein?`;
}
