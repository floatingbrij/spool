"use server";

import { revalidatePath } from "next/cache";
import {
  createProject,
  getProject,
  updateJob,
  updateSegment,
  addGlossaryTerm,
  removeGlossaryTerm,
} from "@/lib/db/store";
import { runDubJob } from "@/lib/pipeline/run";
import { synthesize } from "@/lib/providers/voice";
import { LANGUAGES } from "@/lib/types";
import { redirect } from "next/navigation";

function id() {
  return Math.random().toString(36).slice(2, 10);
}

export async function createProjectAction(formData: FormData) {
  const title = String(formData.get("title") ?? "Untitled video").trim();
  const sourceUrl = String(formData.get("sourceUrl") ?? "").trim();
  const sourceLanguage = String(formData.get("sourceLanguage") ?? "en");
  const targets = formData.getAll("targets").map(String);

  if (!sourceUrl || targets.length === 0) {
    throw new Error("Source video and at least one target language required");
  }

  const projectId = id();
  const colors = ["#7c3aed", "#0ea5e9", "#f59e0b", "#ef4444", "#10b981", "#ec4899"];
  const project = {
    id: projectId,
    title: title || "Untitled video",
    sourceUrl,
    sourceLanguage,
    durationSec: 600,
    thumbnailColor: colors[Math.floor(Math.random() * colors.length)],
    createdAt: Date.now(),
    jobs: targets.map((code) => {
      const lang = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
      return {
        id: id(),
        language: lang,
        stage: "queued" as const,
        progress: 0,
        updatedAt: Date.now(),
      };
    }),
  };

  createProject(project);

  // Fire-and-forget the pipeline for each job. In production this hands off
  // to a queue (e.g. Inngest / Trigger.dev / SQS) — here we just run async.
  for (const job of project.jobs) {
    void runDubJob(projectId, job.id);
  }

  revalidatePath("/dashboard");
  redirect(`/dashboard/projects/${projectId}`);
}

// ---- Transcript editing & re-voice ----

export async function updateSegmentAction(
  projectId: string,
  jobId: string,
  index: number,
  text: string,
) {
  updateSegment(projectId, jobId, index, text.trim());
  revalidatePath(`/dashboard/projects/${projectId}`);
}

export async function revoiceJobAction(projectId: string, jobId: string) {
  const project = getProject(projectId);
  if (!project) throw new Error("project not found");
  const job = project.jobs.find((j) => j.id === jobId);
  if (!job) throw new Error("job not found");
  if (!job.transcript || job.transcript.length === 0) {
    throw new Error("job has no transcript yet");
  }
  updateJob(projectId, jobId, { stage: "voice_cloning", progress: 60 });
  const voice = await synthesize({
    segments: job.transcript,
    voiceSampleUrl: project.sourceUrl,
    targetLanguage: job.language.code,
  });
  updateJob(projectId, jobId, {
    stage: "done",
    progress: 100,
    outputUrl: voice.audioUrl,
  });
  revalidatePath(`/dashboard/projects/${projectId}`);
}

// ---- Glossary ----

export async function addGlossaryAction(formData: FormData) {
  const term = String(formData.get("term") ?? "").trim();
  const translation = String(formData.get("translation") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim() || undefined;
  if (!term || !translation) return;
  addGlossaryTerm({ term, translation, note });
  revalidatePath("/dashboard/glossary");
}

export async function removeGlossaryAction(id: string) {
  removeGlossaryTerm(id);
  revalidatePath("/dashboard/glossary");
}

// ---- Retry / re-run a failed or stuck job ----

export async function retryJobAction(projectId: string, jobId: string) {
  updateJob(projectId, jobId, { stage: "queued", progress: 0, error: undefined });
  void runDubJob(projectId, jobId);
  revalidatePath(`/dashboard/projects/${projectId}`);
}
