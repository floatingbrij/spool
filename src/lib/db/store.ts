import type { Project, DubJob, PipelineStage } from "@/lib/types";

// Simple in-memory store. Replace with a real DB (Postgres/Drizzle) later.
// Persisted on the module instance — survives across requests in dev,
// reset on server restart.

export type GlossaryTerm = {
  id: string;
  term: string;
  translation: string;
  note?: string;
  createdAt: number;
};

type Store = {
  projects: Map<string, Project>;
  glossary: Map<string, GlossaryTerm>;
};

const globalForStore = globalThis as unknown as { __spoolStore?: Store };

export const store: Store =
  globalForStore.__spoolStore ?? { projects: new Map(), glossary: new Map() };

// HMR-safe: if a previous instance was created before we introduced glossary,
// patch it so the new code doesn't crash.
if (!store.glossary) store.glossary = new Map();
if (!store.projects) store.projects = new Map();

if (!globalForStore.__spoolStore) {
  globalForStore.__spoolStore = store;
  seed();
  seedGlossary();
} else if (store.glossary.size === 0) {
  seedGlossary();
}

function seed() {
  const now = Date.now();
  store.projects.set("demo-1", {
    id: "demo-1",
    title: "How I Built a $10M SaaS in 90 Days",
    sourceUrl: "demo-saas.mp4",
    sourceLanguage: "en",
    durationSec: 842,
    thumbnailColor: "#7c3aed",
    createdAt: now - 1000 * 60 * 60 * 24 * 2,
    jobs: [
      {
        id: "j1",
        language: { code: "es", name: "Spanish", flag: "🇪🇸" },
        stage: "done",
        progress: 100,
        outputUrl: "/dubs/demo-1-es.mp4",
        updatedAt: now - 1000 * 60 * 60 * 24,
      },
      {
        id: "j2",
        language: { code: "hi", name: "Hindi", flag: "🇮🇳" },
        stage: "done",
        progress: 100,
        outputUrl: "/dubs/demo-1-hi.mp4",
        updatedAt: now - 1000 * 60 * 60 * 24,
      },
      {
        id: "j3",
        language: { code: "pt", name: "Portuguese", flag: "🇧🇷" },
        stage: "lip_syncing",
        progress: 72,
        updatedAt: now - 1000 * 60 * 5,
      },
    ],
  });
}

export function listProjects(): Project[] {
  return Array.from(store.projects.values()).sort(
    (a, b) => b.createdAt - a.createdAt,
  );
}

export function getProject(id: string): Project | undefined {
  return store.projects.get(id);
}

export function createProject(p: Project) {
  store.projects.set(p.id, p);
}

export function updateJob(
  projectId: string,
  jobId: string,
  patch: Partial<DubJob>,
) {
  const p = store.projects.get(projectId);
  if (!p) return;
  const job = p.jobs.find((j) => j.id === jobId);
  if (!job) return;
  Object.assign(job, patch, { updatedAt: Date.now() });
}

export function setJobStage(
  projectId: string,
  jobId: string,
  stage: PipelineStage,
  progress: number,
) {
  updateJob(projectId, jobId, { stage, progress });
}

export function updateSegment(
  projectId: string,
  jobId: string,
  index: number,
  text: string,
) {
  const p = store.projects.get(projectId);
  if (!p) return;
  const job = p.jobs.find((j) => j.id === jobId);
  if (!job || !job.transcript || !job.transcript[index]) return;
  job.transcript[index] = { ...job.transcript[index], text };
  job.updatedAt = Date.now();
}

// ---- Glossary ----

export function listGlossary(): GlossaryTerm[] {
  return Array.from(store.glossary.values()).sort(
    (a, b) => b.createdAt - a.createdAt,
  );
}

export function addGlossaryTerm(t: Omit<GlossaryTerm, "id" | "createdAt">) {
  const id = Math.random().toString(36).slice(2, 10);
  store.glossary.set(id, { ...t, id, createdAt: Date.now() });
}

export function removeGlossaryTerm(id: string) {
  store.glossary.delete(id);
}

export function glossaryAsRecord(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const t of store.glossary.values()) out[t.term] = t.translation;
  return out;
}

function seedGlossary() {
  addGlossaryTerm({ term: "Spool", translation: "Spool", note: "Brand name — keep verbatim" });
  addGlossaryTerm({ term: "take", translation: "toma", note: "Film term: a single recording" });
}

// ---- Derived voices (one per unique source) ----

export type DerivedVoice = {
  source: string;
  language: string;
  takes: number;
  langsUsed: string[];
  lastUsed: number;
};

export function listVoices(): DerivedVoice[] {
  const map = new Map<string, DerivedVoice>();
  for (const p of store.projects.values()) {
    const key = `${p.sourceLanguage}::${p.sourceUrl}`;
    const existing = map.get(key);
    const langs = p.jobs.map((j) => j.language.code);
    if (existing) {
      existing.takes += p.jobs.length;
      existing.langsUsed = Array.from(new Set([...existing.langsUsed, ...langs]));
      existing.lastUsed = Math.max(existing.lastUsed, p.createdAt);
    } else {
      map.set(key, {
        source: p.sourceUrl,
        language: p.sourceLanguage,
        takes: p.jobs.length,
        langsUsed: Array.from(new Set(langs)),
        lastUsed: p.createdAt,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.lastUsed - a.lastUsed);
}
