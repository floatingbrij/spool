import { transcribe } from "@/lib/providers/transcribe";
import { translate } from "@/lib/providers/translate";
import { synthesize } from "@/lib/providers/voice";
import { lipSync } from "@/lib/providers/lipsync";
import {
  getProject,
  setJobStage,
  updateJob,
  glossaryAsRecord,
} from "@/lib/db/store";

// Run the full dub pipeline for a single job. Idempotent stages — if you call
// this twice for the same job it just re-runs from where it makes sense.
export async function runDubJob(projectId: string, jobId: string) {
  const project = getProject(projectId);
  if (!project) throw new Error("project not found");
  const job = project.jobs.find((j) => j.id === jobId);
  if (!job) throw new Error("job not found");

  try {
    setJobStage(projectId, jobId, "transcribing", 10);
    const transcript = await transcribe({
      sourceUrl: project.sourceUrl,
      sourceLanguage: project.sourceLanguage,
    });

    setJobStage(projectId, jobId, "translating", 30);
    const translated = await translate({
      segments: transcript.segments,
      targetLanguage: job.language.code,
      glossary: glossaryAsRecord(),
    });

    setJobStage(projectId, jobId, "voice_cloning", 55);
    const voice = await synthesize({
      segments: translated.segments,
      voiceSampleUrl: project.sourceUrl,
      targetLanguage: job.language.code,
    });

    // Save the translated script so it can be shown in the UI.
    updateJob(projectId, jobId, { transcript: translated.segments });

    setJobStage(projectId, jobId, "lip_syncing", 80);
    const synced = await lipSync({
      sourceUrl: project.sourceUrl,
      audioUrl: voice.audioUrl,
    });

    setJobStage(projectId, jobId, "delivering", 95);
    updateJob(projectId, jobId, {
      stage: "done",
      progress: 100,
      outputUrl: synced.videoUrl,
    });
  } catch (err) {
    updateJob(projectId, jobId, {
      stage: "failed",
      error: err instanceof Error ? err.message : "Unknown error",
    });
  }
}
