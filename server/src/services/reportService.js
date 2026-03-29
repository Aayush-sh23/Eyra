import PDFDocument from "pdfkit";
import PptxGenJS from "pptxgenjs";
import { summarizeMood } from "./moodService.js";

export function buildSuggestions(topMood) {
  const map = {
    stressed: ["Break tasks in 25-minute sprints.", "Take short breathing breaks."],
    sad: ["Talk to a close person daily for 10 mins.", "Keep a gratitude note."],
    lonely: ["Reach out to one friend this week.", "Join one group/community activity."],
    confused: ["Write top 3 priorities.", "Pick one next action for today."],
    happy: ["Keep momentum with healthy routines.", "Celebrate small wins."],
    neutral: ["Track mood daily.", "Keep sharing with Eyra consistently."]
  };
  return map[topMood] || map.neutral;
}

export function createPdfBuffer({ age, language, messages }) {
  return new Promise((resolve) => {
    const { totals, topMood } = summarizeMood(messages);
    const suggestions = buildSuggestions(topMood);

    const doc = new PDFDocument({ margin: 50 });
    const buffers = [];

    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    doc.fontSize(20).text("Eyra Emotional Companion Report");
    doc.moveDown();
    doc.fontSize(12).text(`Selected Eyra Age Persona: ${age}`);
    doc.text(`Preferred Language: ${language}`);
    doc.text(`Dominant Mood: ${topMood}`);

    doc.moveDown().fontSize(14).text("Mood Summary", { underline: true });
    Object.entries(totals).forEach(([mood, count]) => {
      doc.fontSize(12).text(`- ${mood}: ${count}`);
    });

    doc.moveDown().fontSize(14).text("Possible Reasons", { underline: true });
    messages.slice(-5).forEach((m, i) => {
      doc.fontSize(11).text(`${i + 1}. ${m.text}`);
    });

    doc.moveDown().fontSize(14).text("Suggestions", { underline: true });
    suggestions.forEach((tip) => doc.fontSize(12).text(`• ${tip}`));

    doc.end();
  });
}

export async function createPptBuffer({ age, messages }) {
  const { totals, topMood } = summarizeMood(messages);
  const suggestions = buildSuggestions(topMood);

  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";

  const slide1 = pptx.addSlide();
  slide1.addText("Eyra Session Report", { x: 0.5, y: 0.6, w: 12, h: 0.8, fontSize: 34, bold: true, color: "FFFFFF" });
  slide1.background = { color: "1E1B4B" };
  slide1.addText(`Persona Age: ${age}`, { x: 0.5, y: 1.6, w: 5, h: 0.5, color: "D1D5DB", fontSize: 18 });

  const slide2 = pptx.addSlide();
  slide2.addText("Mood Analysis", { x: 0.6, y: 0.4, w: 8, h: 0.6, fontSize: 28, bold: true });
  slide2.addText(Object.entries(totals).map(([m, c]) => `${m}: ${c}`).join("\n"), { x: 0.8, y: 1.3, w: 6, h: 3, fontSize: 20 });

  const slide3 = pptx.addSlide();
  slide3.addText("Key Problems", { x: 0.6, y: 0.4, w: 8, h: 0.6, fontSize: 28, bold: true });
  slide3.addText(messages.slice(-4).map((m) => `• ${m.text}`).join("\n"), { x: 0.8, y: 1.3, w: 11.5, h: 4, fontSize: 18 });

  const slide4 = pptx.addSlide();
  slide4.addText("Suggestions", { x: 0.6, y: 0.4, w: 8, h: 0.6, fontSize: 28, bold: true });
  slide4.addText(`Top Mood: ${topMood}\n\n${suggestions.map((t) => `• ${t}`).join("\n")}`, { x: 0.8, y: 1.3, w: 11.5, h: 4, fontSize: 20 });

  const arrayBuffer = await pptx.write({ outputType: "arraybuffer" });
  return Buffer.from(arrayBuffer);
}
