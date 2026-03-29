export function detectLanguage(text = "") {
  const hasHindiScript = /[\u0900-\u097F]/.test(text);
  const hindiTerms = ["kya", "kaise", "nahi", "yaar", "main", "haan", "tum", "aaj"];
  const englishTerms = ["the", "and", "work", "school", "today", "because", "stress"];

  const lower = text.toLowerCase();
  const hindiScore = hindiTerms.filter((word) => lower.includes(word)).length;
  const englishScore = englishTerms.filter((word) => lower.includes(word)).length;

  if (hasHindiScript) return "hindi";
  if (hindiScore >= englishScore && hindiScore > 0) return "hinglish";
  if (englishScore > hindiScore) return "english";
  return "hinglish";
}
