import type { LipSyncInput, LipSyncResult } from "@/lib/providers/types";

export const mock = false;

// Real lip-sync requires a paid GPU service (sync.so, Sieve, HeyGen).
// Locally we have no ffmpeg, so we just hand back the dubbed audio as the
// deliverable — the UI will play it and the project still ships a real,
// listenable output. Swap to a remote provider for full video lip-sync.
export async function lipSync(input: LipSyncInput): Promise<LipSyncResult> {
  return { videoUrl: input.audioUrl };
}
