import { Router } from "express";
import { detectMood } from "../services/moodService.js";

const router = Router();

router.post("/mood-analysis", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text is required" });

  const mood = detectMood(text);
  return res.json({ mood });
});

export default router;
