import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject } from "@/lib/db/store";
import { JobBoard } from "@/components/job-board";

export const dynamic = "force-dynamic";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const anyRunning = project.jobs.some(
    (j) => j.stage !== "done" && j.stage !== "failed",
  );

  return (
    <div className="mx-auto max-w-[1100px] px-8 py-10">
      <Link href="/dashboard" className="label hover:text-ink">← Back to projects</Link>

      <header className="mt-4 grid md:grid-cols-[1fr_auto] gap-6 items-end pb-7 border-b border-ink">
        <div>
          <span className="label">Project · {project.id}</span>
          <h1 className="h-display-md mt-2">{project.title}</h1>
          <p
            className="mt-2 label normal-case tracking-normal text-ink-soft"
            style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}
          >
            {project.sourceUrl} · original {project.sourceLanguage.toUpperCase()} ·{" "}
            {Math.floor(project.durationSec / 60)}m {project.durationSec % 60}s
          </p>
        </div>
        {anyRunning ? (
          <span className="inline-flex items-center gap-2 label text-red">
            <span className="h-2 w-2 bg-red animate-pulse" />
            Processing — refresh to see new languages
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 label">
            <span className="h-2 w-2 bg-ink" />
            All languages done
          </span>
        )}
      </header>

      <div className="mt-8 grid lg:grid-cols-[5fr_7fr] gap-8 items-start">
        {/* Reel preview */}
        <div className="border border-ink bg-paper-2">
          <div className="border-b border-ink px-4 py-2.5 flex items-center justify-between">
            <span className="label">Preview</span>
            <span className="label">
              00:{String(Math.floor(project.durationSec / 60)).padStart(2, "0")}:
              {String(project.durationSec % 60).padStart(2, "0")}
            </span>
          </div>
          <div className="aspect-[16/10] bg-ink relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full border border-paper/40 w-[60%] aspect-square flex items-center justify-center">
                <div className="rounded-full bg-paper/10 w-[36%] aspect-square flex items-center justify-center">
                  <span
                    className="font-display font-extrabold text-paper text-3xl"
                    style={{ fontStretch: "75%" }}
                  >
                    ▶
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="h-3 perfs opacity-90" />
        </div>

        {/* Track sheet */}
        <JobBoard initial={project} />
      </div>
    </div>
  );
}
