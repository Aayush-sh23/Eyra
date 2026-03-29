import { Router } from "express";
import { createVoiceSession, getVoiceSession } from "../utils/sessionStore.js";

const router = Router();

router.post("/voice/start", (_req, res) => {
  const session = createVoiceSession();
  res.json({ sessionId: session.id, expiresAt: session.expiresAt });
});

router.get("/voice/status/:id", (req, res) => {
  const session = getVoiceSession(req.params.id);
  if (!session) return res.status(404).json({ active: false });
  return res.json({ active: true, ...session, remainingMs: session.expiresAt - Date.now() });
});

export default router;
