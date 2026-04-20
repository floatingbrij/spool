export type Language = {
  code: string;
  name: string;
  flag: string;
};

export const LANGUAGES: Language[] = [
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "id", name: "Indonesian", flag: "🇮🇩" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "vi", name: "Vietnamese", flag: "🇻🇳" },
  { code: "th", name: "Thai", flag: "🇹🇭" },
];

export type PipelineStage =
  | "queued"
  | "transcribing"
  | "translating"
  | "voice_cloning"
  | "lip_syncing"
  | "delivering"
  | "done"
  | "failed";

export const STAGE_LABELS: Record<PipelineStage, string> = {
  queued: "Queued",
  transcribing: "Transcribing audio",
  translating: "Translating script",
  voice_cloning: "Cloning voice",
  lip_syncing: "Syncing lips",
  delivering: "Finalizing",
  done: "Ready",
  failed: "Failed",
};

export type DubJob = {
  id: string;
  language: Language;
  stage: PipelineStage;
  progress: number; // 0-100
  outputUrl?: string;
  error?: string;
  transcript?: { start: number; end: number; text: string }[];
  updatedAt: number;
};

export type Project = {
  id: string;
  title: string;
  sourceUrl: string; // url or filename of original
  sourceLanguage: string;
  durationSec: number;
  thumbnailColor: string; // simple color placeholder
  createdAt: number;
  jobs: DubJob[];
};

export type Plan = {
  id: "free" | "creator" | "pro" | "studio";
  name: string;
  price: number; // USD/month
  videosPerMonth: number | "unlimited";
  maxLanguages: number;
  resolution: string;
  features: string[];
  highlight?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    videosPerMonth: 1,
    maxLanguages: 1,
    resolution: "720p",
    features: ["1 video / month", "1 language", "720p", "Watermark"],
  },
  {
    id: "creator",
    name: "Creator",
    price: 29,
    videosPerMonth: 10,
    maxLanguages: 3,
    resolution: "1080p",
    features: ["10 videos / month", "3 languages", "1080p", "No watermark"],
    highlight: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 99,
    videosPerMonth: 50,
    maxLanguages: 10,
    resolution: "4K",
    features: ["50 videos / month", "10 languages", "4K", "API access"],
  },
  {
    id: "studio",
    name: "Studio",
    price: 299,
    videosPerMonth: "unlimited",
    maxLanguages: 30,
    resolution: "4K",
    features: ["Unlimited videos", "30 languages", "4K", "Team seats", "Brand glossary"],
  },
];
