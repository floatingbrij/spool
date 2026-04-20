import Link from "next/link";
import { PLANS } from "@/lib/types";

export default function BillingPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-8 py-10">
      <span className="label">Section 04</span>
      <h1 className="h-display-md mt-2">Plans.</h1>
      <p className="mt-2 text-ink-soft prose-narrow">
        You're on the <strong className="text-ink">Free plan</strong>. Upgrade for more videos per month and access to more languages.
      </p>

      <div className="mt-10 grid md:grid-cols-4 border border-ink">
        {PLANS.map((p, i) => (
          <div
            key={p.id}
            className={
              "p-6 flex flex-col relative " +
              (i !== 0 ? "border-t md:border-t-0 md:border-l border-ink " : "") +
              (p.highlight ? "bg-red text-paper" : "")
            }
          >
            {p.highlight && <span className="stamp absolute -top-3 right-4">Most popular</span>}
            <div className="flex items-baseline justify-between">
              <span className="label" style={{ color: p.highlight ? "oklch(96% 0.03 28 / 0.7)" : undefined }}>
                Plan {String(i + 1).padStart(2, "0")}
              </span>
              <span className={"font-display font-bold text-sm " + (p.highlight ? "text-paper/70" : "text-ink-muted")} style={{ fontStretch: "85%" }}>
                {p.id.toUpperCase()}
              </span>
            </div>
            <div className="mt-4 font-display font-extrabold leading-none" style={{ fontStretch: "75%", fontSize: "3.5rem", letterSpacing: "-0.03em" }}>
              ${p.price}
              <span className={"font-body font-medium text-sm align-top ml-1 " + (p.highlight ? "text-paper/70" : "text-ink-muted")}>
                /mo
              </span>
            </div>
            <div className="font-display font-bold text-xl mt-1" style={{ fontStretch: "85%" }}>
              {p.name}
            </div>

            <ul className={"mt-5 space-y-2 text-sm " + (p.highlight ? "text-paper/90" : "text-ink-soft")}>
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className={p.highlight ? "text-paper" : "text-red"}>—</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              disabled={p.id === "free"}
              className={
                "mt-7 inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 border " +
                (p.id === "free"
                  ? "border-rule text-ink-muted cursor-default"
                  : p.highlight
                    ? "bg-paper text-ink border-paper hover:bg-yellow hover:border-yellow transition"
                    : "btn")
              }
            >
              {p.id === "free" ? "Current plan" : "Choose this plan →"}
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 label normal-case tracking-normal text-ink-muted" style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}>
        Stripe checkout is stubbed. Wire <code className="font-mono text-ink">STRIPE_SECRET_KEY</code> in <code className="font-mono text-ink">.env.local</code> to enable.
      </p>

      <div className="mt-12 pt-7 border-t border-ink">
        <Link href="/dashboard" className="label hover:text-ink">← Back to projects</Link>
      </div>
    </div>
  );
}
