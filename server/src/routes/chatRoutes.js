import { Router } from "express";
import { generateReply } from "../services/chatService.js";
import { detectLanguage } from "../services/languageService.js";

const router = Router();

router.post("/chat", async (req, res) => {
  const { message, age = 22, mood = "neutral", language = "hinglish", history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ error: "message is required" });
  }

  const finalLanguage = language === "auto" ? detectLanguage(message) : language;
  const reply = await generateReply({ message, age, mood, language: finalLanguage, history });

  return res.json({ reply, language: finalLanguage });
});

export default router;
