import { LANGUAGES } from "@/lib/types";
import { createProjectAction } from "@/lib/actions";

export default function NewVideoPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-8 py-10">
      <span className="label">Section 02</span>
      <h1 className="h-display-md mt-2">New video.</h1>
      <p className="mt-2 text-ink-soft prose-narrow">
        Paste a URL or upload an MP4, then pick the languages. We handle the
        translation, voice, and lip-sync in one pass.
      </p>

      <form action={createProjectAction} className="mt-10 border border-ink">
        {/* Slate header */}
        <div className="grid grid-cols-3 border-b border-ink">
          <SlateField k="Project" v="Spool · 2026" />
          <SlateField k="Status" v="Draft" border />
          <SlateField k="Step" v="01" border />
        </div>

        {/* Form body */}
        <div className="p-7 space-y-7">
          <Field label="Title" hint="A short name so you can find this later">
            <input
              name="title"
              placeholder="e.g. How I Built a Studio in 90 Days"
              className="input"
            />
          </Field>

          <Field label="Source video" hint="A YouTube URL, or an uploaded MP4 filename">
            <input
              name="sourceUrl"
              required
              placeholder="https://youtube.com/watch?v=…"
              className="input"
            />
          </Field>

          <Field label="Original language">
            <select name="sourceLanguage" defaultValue="en" className="input">
              <option value="en">English</option>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </Field>

          <div>
            <div className="flex items-baseline justify-between mb-3">
              <span className="label">Languages — pick where to dub</span>
              <span className="label text-ink-muted">3 selected by default</span>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border border-rule">
              {LANGUAGES.map((l, i) => (
                <li
                  key={l.code}
                  className={
                    "border-rule " +
                    (i % 4 !== 3 ? "border-r " : "") +
                    (i >= 4 ? "border-t " : "")
                  }
                >
                  <label className="flex items-baseline gap-3 px-4 py-3 cursor-pointer hover:bg-paper-edge transition has-[:checked]:bg-yellow has-[:checked]:text-yellow-ink">
                    <input
                      type="checkbox"
                      name="targets"
                      value={l.code}
                      defaultChecked={["es", "hi", "pt"].includes(l.code)}
                      className="accent-ink"
                    />
                    <span className="font-display font-bold text-ink-muted text-sm tabular-nums" style={{ fontStretch: "85%" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display font-bold" style={{ fontStretch: "85%" }}>
                      {l.name}
                    </span>
                    <span className="ml-auto label">{l.code}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action footer */}
        <div className="rule-t bg-paper-2 px-7 py-5 flex items-center justify-between gap-5 flex-wrap">
          <p className="label">
            ≈ 5 min · You can close this tab. We'll email you when it's ready.
          </p>
          <div className="flex items-center gap-3">
            <button type="reset" className="btn-ghost">Reset</button>
            <button type="submit" className="btn">Start dubbing →</button>
          </div>
        </div>
      </form>

      <style>{`
        .input {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--rule);
          color: var(--ink);
          padding: 12px 14px;
          font-family: var(--font-body);
          font-size: var(--step-sm);
          outline: none;
          transition: border-color 120ms;
        }
        .input:focus {
          border-color: var(--ink);
          box-shadow: inset 0 -2px 0 var(--yellow);
        }
        .input::placeholder { color: var(--ink-muted); }
      `}</style>
    </div>
  );
}

function SlateField({ k, v, border }: { k: string; v: string; border?: boolean }) {
  return (
    <div className={"px-5 py-3 " + (border ? "border-l border-ink" : "")}>
      <div className="label">{k}</div>
      <div className="font-display font-extrabold text-xl mt-1" style={{ fontStretch: "85%", letterSpacing: "-0.01em" }}>{v}</div>
    </div>
  );
}

function Field({
  label, hint, children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-2">
        <span className="label">{label}</span>
        {hint && <span className="label text-ink-muted normal-case tracking-normal" style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500, fontSize: "0.75rem" }}>{hint}</span>}
      </div>
      {children}
    </label>
  );
}
