import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import type { VoiceInput, VoiceResult } from "@/lib/providers/types";

export const mock = false;

// Microsoft Edge "Read Aloud" neural voices — free, no key, runs over a
// WebSocket from the Node process. One natural-sounding voice per language.
const VOICE_BY_LANG: Record<string, string> = {
  en: "en-US-AriaNeural",
  es: "es-ES-ElviraNeural",
  fr: "fr-FR-DeniseNeural",
  de: "de-DE-KatjaNeural",
  it: "it-IT-ElsaNeural",
  pt: "pt-BR-FranciscaNeural",
  ja: "ja-JP-NanamiNeural",
  ko: "ko-KR-SunHiNeural",
  zh: "zh-CN-XiaoxiaoNeural",
  hi: "hi-IN-SwaraNeural",
  ar: "ar-EG-SalmaNeural",
  ru: "ru-RU-SvetlanaNeural",
  nl: "nl-NL-ColetteNeural",
  pl: "pl-PL-AgnieszkaNeural",
  tr: "tr-TR-EmelNeural",
};

function pickVoice(lang: string): string {
  const code = lang.toLowerCase().slice(0, 2);
  return VOICE_BY_LANG[code] ?? VOICE_BY_LANG.en;
}

function escapeForSSML(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function synthesize(input: VoiceInput): Promise<VoiceResult> {
  const text = input.segments
    .map((s) => escapeForSSML(s.text.trim()))
    .filter(Boolean)
    .join(". ");

  if (!text) {
    return { audioUrl: `mock://voice/empty/${input.targetLanguage}.mp3` };
  }

  const voice = pickVoice(input.targetLanguage);
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

  const chunks: Buffer[] = [];
  const { audioStream } = tts.toStream(text);

  await new Promise<void>((resolve, reject) => {
    audioStream.on("data", (chunk: Buffer) => chunks.push(chunk));
    audioStream.on("close", () => resolve());
    audioStream.on("error", reject);
  });

  tts.close();

  const mp3 = Buffer.concat(chunks);
  const fileName = `${randomUUID()}.mp3`;
  const outDir = path.join(process.cwd(), "public", "dubs");
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, fileName), mp3);

  return { audioUrl: `/dubs/${fileName}` };
}
