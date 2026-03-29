import { Router } from "express";
import archiver from "archiver";
import { PassThrough } from "stream";
import { createPdfBuffer, createPptBuffer } from "../services/reportService.js";

const router = Router();

router.post("/generate-report", async (req, res) => {
  const { age = 22, language = "hinglish", messages = [] } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages are required to generate report" });
  }

  const pdfBuffer = await createPdfBuffer({ age, language, messages });
  const pptBuffer = await createPptBuffer({ age, messages });

  res.setHeader("Content-Type", "application/zip");
  res.setHeader("Content-Disposition", "attachment; filename=eyra-report.zip");

  const archive = archiver("zip", { zlib: { level: 9 } });
  const stream = new PassThrough();
  stream.pipe(res);
  archive.pipe(stream);

  archive.on("error", () => {
    if (!res.headersSent) {
      res.status(500).json({ error: "report generation failed" });
    }
  });

  archive.append(pdfBuffer, { name: "eyra-report.pdf" });
  archive.append(pptBuffer, { name: "eyra-report.pptx" });
  await archive.finalize();

  return undefined;
});

export default router;
