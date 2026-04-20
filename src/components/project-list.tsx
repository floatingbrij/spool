"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project, PipelineStage } from "@/lib/types";

type Filter = "all" | "running" | "done" | "failed";

function statusOf(p: Project): PipelineStage {
  const done = p.jobs.filter((j) => j.stage === "done").length;
  const failed = p.jobs.filter((j) => j.stage === "failed").length;
  const total = p.jobs.length;
  if (done === total) return "done";
  if (failed > 0 && done + failed === total) return "failed";
  return "lip_syncing";
}

export function ProjectList({ projects }: { projects: Project[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c = { all: projects.length, running: 0, done: 0, failed: 0 };
    for (const p of projects) {
      const s = statusOf(p);
      if (s === "done") c.done++;
      else if (s === "failed") c.failed++;
      else c.running++;
    }
    return c;
  }, [projects]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "all") {
        const s = statusOf(p);
        if (filter === "done" && s !== "done") return false;
        if (filter === "failed" && s !== "failed") return false;
        if (filter === "running" && (s === "done" || s === "failed")) return false;
      }
      if (!needle) return true;
      const hay = [
        p.title,
        p.sourceUrl,
        p.sourceLanguage,
        ...p.jobs.map((j) => j.language.name + " " + j.language.code),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [projects, q, filter]);

  if (projects.length === 0) {
    return (
      <div className="mt-12 border border-ink p-12 text-center">
        <span className="label">No videos yet</span>
        <h2 className="h-display-md mt-3">Dub your first video.</h2>
        <p className="mt-3 text-ink-soft prose-narrow mx-auto">
          Drop in a video and pick languages. Spool will dub, lip-sync, and have it
          ready to download in about five minutes.
        </p>
        <Link href="/dashboard/new" className="btn mt-7 inline-flex">+ New video</Link>
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 grid sm:grid-cols-[1fr_auto] gap-3 items-center">
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            fill="none" stroke="currentColor" strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3-3" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, URL, or language…"
            className="proj-search"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto">
          <Chip on={filter === "all"} onClick={() => setFilter("all")}>
            All <span className="opacity-60 ml-1">{counts.all}</span>
          </Chip>
          <Chip on={filter === "running"} onClick={() => setFilter("running")}>
            Processing <span className="opacity-60 ml-1">{counts.running}</span>
          </Chip>
          <Chip on={filter === "done"} onClick={() => setFilter("done")}>
            Done <span className="opacity-60 ml-1">{counts.done}</span>
          </Chip>
          <Chip on={filter === "failed"} onClick={() => setFilter("failed")}>
            Failed <span className="opacity-60 ml-1">{counts.failed}</span>
          </Chip>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 label text-center text-ink-muted">No projects match that filter.</p>
      ) : (
        <ul className="mt-6 border-t border-ink">
          {filtered.map((p, i) => (
            <Row key={p.id} index={i} project={p} />
          ))}
        </ul>
      )}

      <style>{`
        .proj-search {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--rule);
          color: var(--ink);
          padding: 11px 13px 11px 36px;
          font-family: var(--font-body);
          font-size: var(--step-sm);
          outline: none;
          transition: border-color 120ms;
        }
        .proj-search:focus { border-color: var(--ink); box-shadow: inset 0 -2px 0 var(--yellow); }
        .proj-search::placeholder { color: var(--ink-muted); }
      `}</style>
    </>
  );
}

function Chip({
  on, onClick, children,
}: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="label whitespace-nowrap px-3 py-2 border transition"
      style={{
        borderColor: on ? "var(--ink)" : "var(--rule)",
        background: on ? "var(--ink)" : "transparent",
        color: on ? "var(--paper)" : "var(--ink-muted)",
      }}
    >
      {children}
    </button>
  );
}

function Row({ index, project }: { index: number; project: Project }) {
  const done = project.jobs.filter((j) => j.stage === "done").length;
  const total = project.jobs.length;
  const status = statusOf(project);
  return (
    <li className="border-b border-rule">
      <Link
        href={`/dashboard/projects/${project.id}`}
        className="grid grid-cols-[80px_140px_1fr_180px_120px] gap-5 items-center px-2 py-5 hover:bg-paper-edge transition"
      >
        <div
          className="font-display font-extrabold text-ink-muted tabular-nums"
          style={{ fontStretch: "75%", fontSize: "2.5rem", letterSpacing: "-0.02em", lineHeight: 0.9 }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        <div className="aspect-[5/3] bg-ink border border-ink relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full border border-paper/40 w-[68%] aspect-square flex items-center justify-center">
              <div className="rounded-full bg-paper/15 w-[36%] aspect-square" />
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <div className="font-display font-bold text-xl text-ink truncate" style={{ fontStretch: "85%" }}>
            {project.title}
          </div>
          <div className="mt-1 label">
            {project.sourceUrl} · {project.sourceLanguage.toUpperCase()} ·{" "}
            {Math.floor(project.durationSec / 60)}m {project.durationSec % 60}s
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {project.jobs.slice(0, 5).map((j) => (
            <span
              key={j.id}
              className={
                "label px-1.5 py-0.5 border " +
                (j.stage === "done"
                  ? "border-ink bg-ink text-paper"
                  : j.stage === "failed"
                    ? "border-red text-red"
                    : "border-rule text-ink-muted")
              }
            >
              {j.language.code}
            </span>
          ))}
          {project.jobs.length > 5 && (
            <span className="label">+{project.jobs.length - 5}</span>
          )}
        </div>
        <div className="text-right">
          {status === "done" ? (
            <span className="inline-flex items-center gap-2 label">
              <span className="h-2 w-2 bg-ink" /> Done · {done}/{total}
            </span>
          ) : status === "failed" ? (
            <span className="inline-flex items-center gap-2 label text-red">
              <span className="h-2 w-2 bg-red" /> Failed · {done}/{total}
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 label text-red">
              <span className="h-2 w-2 bg-red animate-pulse" /> Processing · {done}/{total}
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}
