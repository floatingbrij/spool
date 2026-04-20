import Link from "next/link";
import { SmallWordmark } from "@/components/brand";
import { AuthGate } from "@/components/auth-gate";
import { UserChip } from "@/components/user-chip";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGate>
      <div className="relative z-10 flex flex-1 min-h-screen">
        <aside className="hidden md:flex w-[228px] flex-col border-r border-rule bg-paper-2 sticky top-0 h-screen">
          <div className="h-14 px-5 flex items-center border-b border-rule">
            <SmallWordmark />
          </div>

          <div className="px-5 pt-6">
            <div className="label">Studio</div>
          </div>
          <nav className="flex flex-col px-3 mt-1.5">
            <SideLink href="/dashboard"          label="Projects"  slug="01" />
            <SideLink href="/dashboard/new"      label="New video" slug="02" />
            <SideLink href="/dashboard/voices"   label="Voices"    slug="03" />
            <SideLink href="/dashboard/billing"  label="Billing"   slug="04" />
            <SideLink href="/dashboard/glossary" label="Glossary"  slug="05" />
          </nav>

          <div className="mt-auto p-5 border-t border-rule space-y-5">
            <div>
              <div className="label">Plan</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-display font-bold text-lg" style={{ fontStretch: "85%" }}>Free plan</span>
                <span className="label">1 / 1</span>
              </div>
              <div className="mt-2 h-1 bg-paper-edge">
                <div className="h-full bg-red" style={{ width: "100%" }} />
              </div>
              <Link
                href="/dashboard/billing"
                className="mt-3 block text-sm font-semibold text-ink hover:underline underline-offset-4 decoration-2 decoration-red"
              >
                Upgrade plan →
              </Link>
            </div>
            <UserChip />
          </div>
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </AuthGate>
  );
}

function SideLink({ href, label, slug }: { href: string; label: string; slug: string }) {
  return (
    <Link
      href={href}
      className="group px-2 py-2 flex items-center gap-3 text-ink hover:bg-paper-edge transition"
    >
      <span className="font-display font-bold text-ink-muted text-sm tabular-nums" style={{ fontStretch: "85%" }}>
        {slug}
      </span>
      <span className="font-display font-bold text-base" style={{ fontStretch: "85%" }}>
        {label}
      </span>
    </Link>
  );
}
