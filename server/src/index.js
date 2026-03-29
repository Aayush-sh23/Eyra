import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import voiceRoutes from "./routes/voiceRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.use("/api", chatRoutes);
app.use("/api", moodRoutes);
app.use("/api", reportRoutes);
app.use("/api", voiceRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "Eyra API" });
});

app.listen(PORT, () => {
  console.log(`Eyra backend running on http://localhost:${PORT}`);
});
