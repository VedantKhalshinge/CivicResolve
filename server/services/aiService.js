/**
 * AI classification service.
 *
 * Uses Google Gemini Vision to classify a civic-problem photo + description into a
 * structured result: { category, confidence, priority, explanation }.
 *
 * If GEMINI_API_KEY is not configured (e.g. local dev without a key), a lightweight
 * heuristic fallback runs instead so the full workflow still works end-to-end.
 */
import { DEPARTMENT_CATEGORY_MAP, PRIORITY } from "../config/constants.js";

const CATEGORIES = Object.keys(DEPARTMENT_CATEGORY_MAP);

const buildPrompt = (description) => `
You are a civic-infrastructure inspector AI. Analyze the attached photo of a possible
civic/municipal problem, together with this citizen description (already translated to
English): "${description}".

Classify it into exactly one of these categories: ${CATEGORIES.join(", ")}.
Respond ONLY with strict JSON, no markdown, no commentary, in this exact shape:
{
  "category": "<one of the categories above>",
  "confidence": <number between 0 and 1>,
  "priority": "<Low|Medium|High|Critical>",
  "explanation": "<one or two sentence explanation>"
}
`;

async function callGemini(imageBase64, mimeType, description) {
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        parts: [
          { text: buildPrompt(description) },
          { inline_data: { mime_type: mimeType, data: imageBase64 } },
        ],
      },
    ],
    generationConfig: { temperature: 0.2 },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  const clean = text.replace(/```json|```/g, "").trim();
  return { parsed: JSON.parse(clean), raw: data };
}

// Very small keyword heuristic used only when no Gemini key is configured, so the
// end-to-end demo still works offline.
function heuristicFallback(description) {
  const text = description.toLowerCase();
  const rules = [
    { keys: ["pothole", "crater", "road hole"], category: "pothole", priority: PRIORITY.HIGH },
    { keys: ["road", "crack", "pavement"], category: "road_damage", priority: PRIORITY.MEDIUM },
    { keys: ["garbage", "trash", "waste", "dump"], category: "garbage", priority: PRIORITY.MEDIUM },
    { keys: ["streetlight", "street light", "lamp"], category: "broken_streetlight", priority: PRIORITY.MEDIUM },
    { keys: ["water", "leak", "pipe"], category: "water_leakage", priority: PRIORITY.HIGH },
    { keys: ["drain", "sewage", "sewer"], category: "drainage_issue", priority: PRIORITY.HIGH },
    { keys: ["dirty", "clean", "sanitation", "toilet"], category: "sanitation_issue", priority: PRIORITY.MEDIUM },
  ];
  const hit = rules.find((r) => r.keys.some((k) => text.includes(k)));
  return {
    category: hit?.category || "other",
    confidence: hit ? 0.72 : 0.4,
    priority: hit?.priority || PRIORITY.LOW,
    explanation: hit
      ? `Classified from description keywords as "${hit.category.replace("_", " ")}".`
      : "Could not confidently classify from the description; flagged for manual officer review.",
  };
}

export const analyzeComplaint = async ({ imageBase64, mimeType, description }) => {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "your_gemini_api_key") {
    try {
      const { parsed, raw } = await callGemini(imageBase64, mimeType, description);
      return {
        category: CATEGORIES.includes(parsed.category) ? parsed.category : "other",
        confidence: Math.min(Math.max(parsed.confidence ?? 0.5, 0), 1),
        priority: Object.values(PRIORITY).includes(parsed.priority) ? parsed.priority : PRIORITY.MEDIUM,
        explanation: parsed.explanation || "",
        raw,
      };
    } catch (err) {
      console.error("Gemini classification failed, falling back to heuristic:", err.message);
      return { ...heuristicFallback(description), raw: { error: err.message } };
    }
  }
  return { ...heuristicFallback(description), raw: { note: "heuristic fallback — no GEMINI_API_KEY set" } };
};

export const resolveDepartmentName = (category) => DEPARTMENT_CATEGORY_MAP[category] || "General Department";
