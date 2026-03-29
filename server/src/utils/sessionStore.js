import { randomUUID } from "crypto";

const voiceSessions = new Map();

export function createVoiceSession() {
  const id = randomUUID();
  const expiresAt = Date.now() + 5 * 60 * 1000;
  voiceSessions.set(id, { id, expiresAt });
  return { id, expiresAt };
}

export function getVoiceSession(id) {
  const session = voiceSessions.get(id);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    voiceSessions.delete(id);
    return null;
  }
  return session;
}
