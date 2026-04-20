import Link from "next/link";
import { ReelMark } from "@/components/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 min-h-screen grid lg:grid-cols-[5fr_7fr]">
      {/* Left — form */}
      <div className="flex flex-col px-8 sm:px-12 py-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <ReelMark size={28} />
          <span
            className="font-display text-2xl font-extrabold tracking-tight text-ink"
            style={{ fontStretch: "80%" }}
          >
            SPOOL
          </span>
        </Link>
        <div className="flex-1 flex flex-col justify-center max-w-[420px] w-full mx-auto py-10">
          {children}
        </div>
        <p className="label text-ink-muted">
          © {new Date().getFullYear()} Spool
        </p>
      </div>

      {/* Right — poster */}
      <div className="hidden lg:flex bg-ink relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="rounded-full border border-paper/25"
            style={{ width: "70%", aspectRatio: "1" }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="rounded-full border border-paper/12"
            style={{ width: "92%", aspectRatio: "1" }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="font-display text-paper font-extrabold leading-none select-none"
            style={{
              fontSize: "min(28vw, 22rem)",
              fontStretch: "75%",
              letterSpacing: "-0.05em",
            }}
          >
            03
          </div>
        </div>
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between label text-paper/70">
          <span>Spool</span>
          <span>Dubbing studio</span>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <div
            className="font-display font-extrabold text-paper leading-[0.95] max-w-[18ch]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontStretch: "75%", letterSpacing: "-0.02em" }}
          >
            Your videos. <span className="text-yellow">In thirty languages.</span>
          </div>
          <p className="mt-4 label text-paper/70">
            One upload · thirty languages · cut by tomorrow
          </p>
        </div>
      </div>
    </div>
  );
}
