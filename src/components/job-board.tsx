"use client";

import { useEffect, useState, useTransition } from "react";
import type { Project, PipelineStage } from "@/lib/types";
import { STAGE_LABELS } from "@/lib/types";
import { revoiceJobAction, retryJobAction, updateSegmentAction } from "@/lib/actions";

export function JobBoard({ initial }: { initial: Project }) {
  const [project, setProject] = useState<Project>(initial);
  const anyRunning = project.jobs.some(
    (j) => j.stage !== "done" && j.stage !== "failed",
  );

  // Poll while anything is processing.
  useEffect(() => {
    if (!anyRunning) return;
    let alive = true;
    const tick = async () => {
      try {
        const r = await fetch(`/api/projects/${project.id}`, { cache: "no-store" });
        if (!r.ok) return;
        const fresh = (await r.json()) as Project;
        if (alive) setProject(fresh);
      } catch {}
    };
    const id = setInterval(tick, 2500);
    void tick();
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [anyRunning, project.id]);

  // Allow manual refresh callback from children
  async function refresh() {
    const r = await fetch(`/api/projects/${project.id}`, { cache: "no-store" });
    if (r.ok) setProject((await r.json()) as Project);
  }

  return (
    <section>
      <div className="flex items-baseline justify-between mb-3">
        <span className="label">Languages</span>
        <span className="label inline-flex items-center gap-2">
          {anyRunning && (
            <span className="h-1.5 w-1.5 bg-red animate-pulse rounded-full" />
          )}
          {anyRunning ? "Live" : `${project.jobs.length} total`}
        </span>
      </div>
      <ul className="border border-ink divide-y divide-rule">
        {project.jobs.map((job, i) => (
          <JobRow
            key={job.id}
            i={i}
            projectId={project.id}
            job={job}
            onChanged={refresh}
          />
        ))}
      </ul>
    </section>
  );
}

function JobRow({
  i,
  projectId,
  job,
  onChanged,
}: {
  i: number;
  projectId: string;
  job: Project["jobs"][number];
  onChanged: () => void | Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <li className="px-4 py-4">
      <div className="flex items-center gap-4">
        <span
          className="font-display font-extrabold text-ink-muted tabular-nums w-8"
          style={{ fontStretch: "75%", fontSize: "1.5rem" }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-lg" style={{ fontStretch: "85%" }}>
              {job.language.name}
            </span>
            <span className="label">· {job.language.code}</span>
          </div>
          <div
            className="label normal-case tracking-normal mt-0.5 text-ink-soft"
            style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}
          >
            {STAGE_LABELS[job.stage]}
            {job.stage !== "done" && job.stage !== "failed" && (
              <span className="ml-2 text-ink-muted">· {job.progress}%</span>
            )}
          </div>
        </div>
        <StageStamp stage={job.stage} />
      </div>

      <div className="mt-3 ml-12 h-2 border border-ink relative overflow-hidden bg-paper">
        <div
          className={
            "h-full transition-[width] duration-700 " +
            (job.stage === "done"
              ? "bg-ink"
              : job.stage === "failed"
                ? "bg-red"
                : "bg-yellow")
          }
          style={{ width: `${job.progress}%` }}
        />
      </div>

      {/* Actions */}
      <div className="mt-3 ml-12 flex flex-wrap items-center gap-2">
        {job.outputUrl && (
          <>
            {job.outputUrl.startsWith("/") ? (
              <a href={job.outputUrl} download className="btn-ghost text-sm" style={{ padding: "6px 12px" }}>
                ⬇ Audio
              </a>
            ) : (
              <button className="btn-ghost text-sm" style={{ padding: "6px 12px" }}>⬇ Audio</button>
            )}
          </>
        )}
        {job.transcript && job.transcript.length > 0 && (
          <>
            <a
              href={`/api/projects/${projectId}/jobs/${job.id}/subtitles?fmt=srt`}
              download
              className="btn-ghost text-sm"
              style={{ padding: "6px 12px" }}
            >
              ⬇ .srt
            </a>
            <a
              href={`/api/projects/${projectId}/jobs/${job.id}/subtitles?fmt=vtt`}
              download
              className="btn-ghost text-sm"
              style={{ padding: "6px 12px" }}
            >
              ⬇ .vtt
            </a>
            <button
              className="btn-ghost text-sm"
              style={{ padding: "6px 12px" }}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Hide" : "Edit"} script ({job.transcript.length})
            </button>
            <button
              disabled={pending}
              className="btn-ghost text-sm"
              style={{ padding: "6px 12px" }}
              onClick={() =>
                startTransition(async () => {
                  await revoiceJobAction(projectId, job.id);
                  await onChanged();
                })
              }
            >
              {pending ? "Re-rendering…" : "↻ Re-voice"}
            </button>
          </>
        )}
        {job.stage === "failed" && (
          <button
            disabled={pending}
            className="btn-ghost text-sm"
            style={{ padding: "6px 12px", borderColor: "var(--red)", color: "var(--red)" }}
            onClick={() =>
              startTransition(async () => {
                await retryJobAction(projectId, job.id);
                await onChanged();
              })
            }
          >
            {pending ? "Retrying…" : "↻ Retry"}
          </button>
        )}
      </div>

      {job.outputUrl && job.outputUrl.startsWith("/") && (
        <audio
          controls
          preload="metadata"
          src={job.outputUrl}
          className="w-full mt-3 ml-12"
          style={{ maxWidth: "calc(100% - 3rem)" }}
        />
      )}

      {open && job.transcript && (
        <ScriptEditor
          projectId={projectId}
          jobId={job.id}
          segments={job.transcript}
          onSaved={onChanged}
        />
      )}

      {job.error && (
        <div
          className="mt-3 ml-12 label text-red normal-case tracking-normal"
          style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}
        >
          {job.error}
        </div>
      )}
    </li>
  );
}

function ScriptEditor({
  projectId,
  jobId,
  segments,
  onSaved,
}: {
  projectId: string;
  jobId: string;
  segments: { start: number; end: number; text: string }[];
  onSaved: () => void | Promise<void>;
}) {
  const [drafts, setDrafts] = useState(() => segments.map((s) => s.text));
  const [savingIdx, setSavingIdx] = useState<number | null>(null);

  // Sync if upstream changes (e.g. after re-voice)
  useEffect(() => {
    setDrafts(segments.map((s) => s.text));
  }, [segments]);

  async function save(idx: number) {
    setSavingIdx(idx);
    try {
      await updateSegmentAction(projectId, jobId, idx, drafts[idx]);
      await onSaved();
    } finally {
      setSavingIdx(null);
    }
  }

  return (
    <ol className="mt-3 ml-12 space-y-2 text-sm">
      {segments.map((seg, idx) => {
        const dirty = drafts[idx] !== seg.text;
        return (
          <li key={idx} className="grid grid-cols-[60px_1fr_auto] gap-3 items-start">
            <span className="label tabular-nums shrink-0 text-ink-muted pt-2.5">
              {fmt(seg.start)}
            </span>
            <textarea
              value={drafts[idx]}
              onChange={(e) =>
                setDrafts((d) => {
                  const n = [...d];
                  n[idx] = e.target.value;
                  return n;
                })
              }
              rows={Math.max(1, Math.ceil(drafts[idx].length / 70))}
              className="seg-input"
            />
            <button
              disabled={!dirty || savingIdx === idx}
              onClick={() => save(idx)}
              className="btn-ghost text-xs self-start"
              style={{ padding: "6px 10px", minWidth: 64 }}
            >
              {savingIdx === idx ? "…" : dirty ? "Save" : "Saved"}
            </button>
          </li>
        );
      })}
      <li className="text-ink-muted label normal-case tracking-normal pt-2"
          style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}>
        Edited a line? Hit <strong className="text-ink">Re-voice</strong> above to re-render the audio with the new script.
      </li>
      <style>{`
        .seg-input {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--rule);
          color: var(--ink);
          padding: 8px 10px;
          font-family: var(--font-body);
          font-size: 0.875rem;
          line-height: 1.45;
          outline: none;
          resize: vertical;
          transition: border-color 120ms;
        }
        .seg-input:focus { border-color: var(--ink); box-shadow: inset 0 -2px 0 var(--yellow); }
      `}</style>
    </ol>
  );
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function StageStamp({ stage }: { stage: PipelineStage }) {
  if (stage === "done") {
    return (
      <span className="stamp" style={{ background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}>
        Done
      </span>
    );
  }
  if (stage === "failed") return <span className="stamp stamp-red">Failed</span>;
  if (stage === "queued") {
    return <span className="stamp" style={{ background: "var(--paper-2)", color: "var(--ink)" }}>Queued</span>;
  }
  return <span className="stamp">Processing</span>;
}
