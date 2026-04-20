import type { TranslateInput, TranslateResult } from "@/lib/providers/types";
import { LANGUAGES } from "@/lib/types";

// Real translation via Groq (Llama 3.3 70B) — free tier.
// Falls back to a passthrough mock if no key is set.
export const mock = false;

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

export async function translate(
  input: TranslateInput,
): Promise<TranslateResult> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || input.segments.length === 0) return mockResult(input);

  const langName =
    LANGUAGES.find((l) => l.code === input.targetLanguage)?.name ??
    input.targetLanguage;

  // Send all segments as a JSON array; ask the model to return the same shape
  // with translated text. This preserves segment count + ordering for sync.
  const userPayload = input.segments.map((s, i) => ({ i, text: s.text }));

  const glossaryEntries = Object.entries(input.glossary ?? {});
  const glossaryLine =
    glossaryEntries.length > 0
      ? `\n\nBrand glossary — ALWAYS render these terms exactly as given (do not translate them, do not transliterate them):\n${glossaryEntries.map(([k, v]) => `  • "${k}" → "${v}"`).join("\n")}`
      : "";

  const sys = `You are a professional dubbing translator. Translate every "text" field into ${langName}. Keep the meaning and tone natural for spoken dubbing — short, idiomatic, no literal calques. Return ONLY a JSON object of the form {"items":[{"i":0,"text":"..."}, ...]} with the SAME number of items in the SAME order.${glossaryLine}`;

  let translatedTexts: string[] = [];
  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: sys },
          { role: "user", content: JSON.stringify({ items: userPayload }) },
        ],
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Groq translate failed: ${res.status} ${text}`);
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(content) as {
      items?: { i: number; text: string }[];
    };
    translatedTexts = (parsed.items ?? []).map((it) => it.text);
  } catch {
    return mockResult(input);
  }

  if (translatedTexts.length !== input.segments.length) {
    return mockResult(input);
  }

  return {
    segments: input.segments.map((s, i) => ({ ...s, text: translatedTexts[i] })),
  };
}

function mockResult(input: TranslateInput): TranslateResult {
  return {
    segments: input.segments.map((s) => ({
      ...s,
      text: `[${input.targetLanguage}] ${s.text}`,
    })),
  };
}
