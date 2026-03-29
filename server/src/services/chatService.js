import OpenAI from "openai";
import { buildSystemPrompt, fallbackReply } from "./promptService.js";

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateReply({ message, age, mood, language, history = [] }) {
  if (!client) {
    return fallbackReply({ age, mood, language });
  }

  const systemPrompt = buildSystemPrompt({ age, mood, language });

  try {
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.9,
      messages: [
        { role: "system", content: systemPrompt },
        ...history.map((item) => ({ role: item.role, content: item.text })),
        { role: "user", content: message }
      ]
    });

    return response.choices[0]?.message?.content || fallbackReply({ age, mood, language });
  } catch (_error) {
    return fallbackReply({ age, mood, language });
  }
}
