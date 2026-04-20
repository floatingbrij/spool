import Link from "next/link";
import { listProjects } from "@/lib/db/store";
import { ProjectList } from "@/components/project-list";

export const dynamic = "force-dynamic";

export default function ProjectsPage() {
  const projects = listProjects();
  const totalLangs = projects.reduce((n, p) => n + p.jobs.length, 0);
  const done = projects.reduce(
    (n, p) => n + p.jobs.filter((j) => j.stage === "done").length,
    0,
  );
  const running = totalLangs - done;

  return (
    <div className="mx-auto max-w-[1100px] px-8 py-10">
      <PageHead />
      <Stats total={projects.length} langs={totalLangs} done={done} running={running} />
      <ProjectList projects={projects} />
    </div>
  );
}

function PageHead() {
  return (
    <div className="flex items-end justify-between gap-4 mb-10">
      <div>
        <span className="label">Section 01</span>
        <h1 className="h-display-md mt-2">Your projects.</h1>
        <p className="mt-2 text-ink-soft prose-narrow">
          Every video you've dubbed with Spool. Newest first. Click one to open it.
        </p>
      </div>
      <Link href="/dashboard/new" className="btn">+ New video</Link>
    </div>
  );
}

function Stats({
  total, langs, done, running,
}: { total: number; langs: number; done: number; running: number }) {
  const items = [
    { k: "Videos",          v: total },
    { k: "Language tracks", v: langs },
    { k: "Finished",        v: done },
    { k: "In progress",     v: running },
  ];
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-ink divide-x divide-rule">
      {items.map((it) => (
        <div key={it.k} className="px-5 py-5">
          <dt className="label">{it.k}</dt>
          <dd className="font-display font-extrabold mt-1 leading-none" style={{ fontStretch: "75%", fontSize: "2.5rem", letterSpacing: "-0.02em" }}>
            {String(it.v).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
