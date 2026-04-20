"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      const next = encodeURIComponent(pathname || "/dashboard");
      router.replace(`/login?next=${next}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="label">Loading the reel…</div>
          <div
            className="mt-3 font-display font-extrabold text-ink-muted leading-none"
            style={{ fontStretch: "75%", fontSize: "3rem", letterSpacing: "-0.02em" }}
          >
            ●●●
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
