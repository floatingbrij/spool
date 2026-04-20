// Pluggable provider interfaces. All implementations are mocks for now;
// swap mock=false and add real API calls when keys are wired.

export type TranscribeInput = { sourceUrl: string; sourceLanguage: string };
export type TranscribeResult = {
  segments: { start: number; end: number; text: string }[];
};

export type TranslateInput = {
  segments: TranscribeResult["segments"];
  targetLanguage: string;
  glossary?: Record<string, string>;
};
export type TranslateResult = { segments: TranscribeResult["segments"] };

export type VoiceInput = {
  segments: TranscribeResult["segments"];
  voiceSampleUrl: string;
  targetLanguage: string;
};
export type VoiceResult = { audioUrl: string };

export type LipSyncInput = { sourceUrl: string; audioUrl: string };
export type LipSyncResult = { videoUrl: string };
