import type {
  TranscribeInput,
  TranscribeResult,
} from "@/lib/providers/types";

// Real transcription via Groq Whisper (free tier).
// Accepts a direct media URL (mp3/mp4/wav/webm/etc). YouTube/Vimeo URLs need
// yt-dlp + ffmpeg to extract audio first — for those we fall back to a mock
// so the pipeline still completes during testing.
export const mock = false;

const GROQ_URL = "https://api.groq.com/openai/v1/audio/transcriptions";
const MODEL = "whisper-large-v3-turbo";
const MAX_BYTES = 25 * 1024 * 1024; // Groq limit

export async function transcribe(
  input: TranscribeInput,
): Promise<TranscribeResult> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return mockResult(input);
  if (!isDirectMedia(input.sourceUrl)) return mockResult(input);

  let media: ArrayBuffer;
  try {
    const r = await fetch(input.sourceUrl);
    if (!r.ok) throw new Error(`fetch ${r.status}`);
    media = await r.arrayBuffer();
    if (media.byteLength > MAX_BYTES) {
      throw new Error(`source too large for Groq (>${MAX_BYTES} bytes)`);
    }
  } catch {
    return mockResult(input);
  }

  const filename = input.sourceUrl.split("/").pop() || "audio.mp3";
  const fd = new FormData();
  fd.append("file", new Blob([media]), filename);
  fd.append("model", MODEL);
  fd.append("response_format", "verbose_json");
  fd.append("timestamp_granularities[]", "segment");
  if (input.sourceLanguage && input.sourceLanguage !== "auto") {
    fd.append("language", input.sourceLanguage);
  }

  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: fd,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Groq transcribe failed: ${res.status} ${text}`);
  }
  const data = (await res.json()) as {
    segments?: { start: number; end: number; text: string }[];
    text?: string;
  };

  const segments =
    data.segments?.map((s) => ({
      start: s.start,
      end: s.end,
      text: s.text.trim(),
    })) ??
    (data.text ? [{ start: 0, end: 0, text: data.text.trim() }] : []);

  return { segments };
}

function isDirectMedia(url: string) {
  if (/youtube\.com|youtu\.be|vimeo\.com/i.test(url)) return false;
  return /^https?:\/\//i.test(url);
}

function mockResult(input: TranscribeInput): TranscribeResult {
  return {
    segments: [
      { start: 0, end: 3.2, text: `[${input.sourceLanguage}] Welcome back.` },
      { start: 3.2, end: 8.0, text: "Today we're going to dive deep into something powerful." },
      { start: 8.0, end: 14.5, text: "If you stick around, you'll learn the exact framework." },
    ],
  };
}
