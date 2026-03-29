import axios from "axios";

const api = axios.create({
  baseURL: "/api"
});

export const sendChat = (payload) => api.post("/chat", payload);
export const runMoodAnalysis = (payload) => api.post("/mood-analysis", payload);
export const startVoiceMode = () => api.post("/voice/start");
export const getVoiceStatus = (sessionId) => api.get(`/voice/status/${sessionId}`);
export const downloadReport = (payload) =>
  api.post("/generate-report", payload, { responseType: "blob" });
