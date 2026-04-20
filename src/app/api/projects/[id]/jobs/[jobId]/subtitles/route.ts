import { getProject } from "@/lib/db/store";

export const dynamic = "force-dynamic";

function pad(n: number, w = 2) {
  return String(Math.floor(n)).padStart(w, "0");
}

function fmt(t: number, sep: "," | ".") {
  const ms = Math.max(0, Math.round((t - Math.floor(t)) * 1000));
  const s = Math.floor(t) % 60;
  const m = Math.floor(t / 60) % 60;
  const h = Math.floor(t / 3600);
  return `${pad(h)}:${pad(m)}:${pad(s)}${sep}${pad(ms, 3)}`;
}

function toSRT(segs: { start: number; end: number; text: string }[]) {
  return segs
    .map((s, i) => {
      const end = s.end > s.start ? s.end : s.start + Math.max(2, s.text.length / 14);
      return `${i + 1}\n${fmt(s.start, ",")} --> ${fmt(end, ",")}\n${s.text}\n`;
    })
    .join("\n");
}

function toVTT(segs: { start: number; end: number; text: string }[]) {
  return (
    "WEBVTT\n\n" +
    segs
      .map((s, i) => {
        const end = s.end > s.start ? s.end : s.start + Math.max(2, s.text.length / 14);
        return `${i + 1}\n${fmt(s.start, ".")} --> ${fmt(end, ".")}\n${s.text}\n`;
      })
      .join("\n")
  );
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string; jobId: string }> },
) {
  const { id, jobId } = await params;
  const fmtParam = (new URL(req.url).searchParams.get("fmt") || "srt").toLowerCase();
  const project = getProject(id);
  if (!project) return new Response("not found", { status: 404 });
  const job = project.jobs.find((j) => j.id === jobId);
  if (!job) return new Response("job not found", { status: 404 });
  if (!job.transcript || job.transcript.length === 0) {
    return new Response("no transcript yet", { status: 409 });
  }

  const filename = `${project.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${job.language.code}.${fmtParam === "vtt" ? "vtt" : "srt"}`;
  const body = fmtParam === "vtt" ? toVTT(job.transcript) : toSRT(job.transcript);
  return new Response(body, {
    headers: {
      "Content-Type": fmtParam === "vtt" ? "text/vtt; charset=utf-8" : "application/x-subrip; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
