import { listGlossary } from "@/lib/db/store";
import { addGlossaryAction, removeGlossaryAction } from "@/lib/actions";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function GlossaryPage() {
  const terms = listGlossary();

  async function remove(formData: FormData) {
    "use server";
    const id = String(formData.get("id") ?? "");
    if (id) await removeGlossaryAction(id);
  }

  return (
    <div className="mx-auto max-w-[1000px] px-8 py-10">
      <div className="flex items-end justify-between gap-4 mb-10">
        <div>
          <span className="label">Section 05</span>
          <h1 className="h-display-md mt-2">Brand glossary.</h1>
          <p className="mt-2 text-ink-soft prose-narrow">
            Words to never translate, or to translate exactly your way. We pass these
            to the dub model on every job — your brand name, product names, recurring
            phrases, all stay verbatim.
          </p>
        </div>
        <span className="stamp">{terms.length} terms</span>
      </div>

      <form action={addGlossaryAction} className="border border-ink p-6 grid sm:grid-cols-[1fr_1fr_1.2fr_auto] gap-3 items-end">
        <Field label="Term in source">
          <input name="term" required placeholder="e.g. Spool" className="g-input" />
        </Field>
        <Field label="Render as">
          <input name="translation" required placeholder="e.g. Spool" className="g-input" />
        </Field>
        <Field label="Note (optional)">
          <input name="note" placeholder="e.g. Brand name — keep verbatim" className="g-input" />
        </Field>
        <button type="submit" className="btn">+ Add term</button>
      </form>

      {terms.length === 0 ? (
        <div className="mt-10 border border-rule p-10 text-center label">No terms yet — add one above.</div>
      ) : (
        <ul className="mt-10 border border-ink divide-y divide-rule">
          {terms.map((t, i) => (
            <li key={t.id} className="grid grid-cols-[60px_1fr_1fr_1.4fr_auto] gap-5 items-center px-5 py-4">
              <span className="font-display font-extrabold text-ink-muted tabular-nums" style={{ fontStretch: "75%", fontSize: "1.5rem" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="font-display font-bold text-lg" style={{ fontStretch: "85%" }}>{t.term}</div>
              <div className="flex items-center gap-2">
                <span className="label">→</span>
                <span className="font-display font-bold text-lg text-red" style={{ fontStretch: "85%" }}>{t.translation}</span>
              </div>
              <div className="text-sm text-ink-soft" style={{ fontWeight: 500 }}>{t.note ?? "—"}</div>
              <form action={remove}>
                <input type="hidden" name="id" value={t.id} />
                <button type="submit" className="btn-ghost text-sm" style={{ padding: "6px 12px" }}>Remove</button>
              </form>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-6 label normal-case tracking-normal text-ink-muted" style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}>
        These terms apply to every new dub. Existing dubs keep their original output until you re-run them.
      </p>

      <div className="mt-10">
        <Link href="/dashboard" className="label hover:text-ink">← Back to projects</Link>
      </div>

      <style>{`
        .g-input {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--rule);
          color: var(--ink);
          padding: 11px 13px;
          font-family: var(--font-body);
          font-size: var(--step-sm);
          outline: none;
          transition: border-color 120ms;
        }
        .g-input:focus { border-color: var(--ink); box-shadow: inset 0 -2px 0 var(--yellow); }
        .g-input::placeholder { color: var(--ink-muted); }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label block mb-2">{label}</span>
      {children}
    </label>
  );
}
