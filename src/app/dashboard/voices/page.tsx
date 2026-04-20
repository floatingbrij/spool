import Link from "next/link";
import { listVoices } from "@/lib/db/store";
import { LANGUAGES } from "@/lib/types";

export const dynamic = "force-dynamic";

function langName(code: string) {
  return LANGUAGES.find((l) => l.code === code)?.name ?? code.toUpperCase();
}

function ago(t: number) {
  const d = Date.now() - t;
  const day = Math.floor(d / 86400_000);
  if (day > 0) return `${day}d ago`;
  const hr = Math.floor(d / 3_600_000);
  if (hr > 0) return `${hr}h ago`;
  const m = Math.max(1, Math.floor(d / 60_000));
  return `${m}m ago`;
}

export default function VoicesPage() {
  const voices = listVoices();

  return (
    <div className="mx-auto max-w-[1100px] px-8 py-10">
      <div className="flex items-end justify-between gap-4 mb-10">
        <div>
          <span className="label">Section 03</span>
          <h1 className="h-display-md mt-2">Voices.</h1>
          <p className="mt-2 text-ink-soft prose-narrow">
            Every voice you've cloned, derived from the videos you've dubbed.
            Reuse one to skip cloning on your next take.
          </p>
        </div>
        <Link href="/dashboard/new" className="btn">+ Add a new voice</Link>
      </div>

      {voices.length === 0 ? (
        <div className="border border-rule p-10 text-center">
          <span className="label">No voices yet</span>
          <p className="mt-3 text-ink-soft">Dub a video and we'll save its voice here automatically.</p>
        </div>
      ) : (
        <ul className="border border-ink divide-y divide-rule">
          {voices.map((v, i) => (
            <li key={v.source} className="grid grid-cols-[60px_1fr_auto_auto] gap-5 items-center px-5 py-5">
              <div
                className="font-display font-extrabold text-ink-muted tabular-nums"
                style={{ fontStretch: "75%", fontSize: "2rem" }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xl truncate" style={{ fontStretch: "85%" }}>
                  {langName(v.language)} voice
                </div>
                <div
                  className="label normal-case tracking-normal mt-0.5 text-ink-soft truncate"
                  style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}
                >
                  Cloned from <strong className="text-ink">{v.source}</strong> · base{" "}
                  {v.language.toUpperCase()} · used in {v.takes} take{v.takes === 1 ? "" : "s"} · last{" "}
                  {ago(v.lastUsed)}
                </div>
                <div className="mt-2 flex items-center gap-1 flex-wrap">
                  {v.langsUsed.map((c) => (
                    <span
                      key={c}
                      className="label px-1.5 py-0.5 border border-rule text-ink-muted"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <span className="label">Active</span>
              <Link
                href="/dashboard/new"
                className="btn-ghost text-sm"
                style={{ padding: "6px 12px" }}
              >
                Use →
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10">
        <Link href="/dashboard" className="label hover:text-ink">← Back to projects</Link>
      </div>
    </div>
  );
}
