"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function UserChip() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  if (!user) return null;
  const name = user.displayName || user.email?.split("@")[0] || "Director";
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-2 py-2 hover:bg-paper-edge transition border border-rule"
      >
        <span className="h-8 w-8 bg-ink text-paper flex items-center justify-center font-display font-bold text-sm" style={{ fontStretch: "85%" }}>
          {initials}
        </span>
        <span className="flex-1 min-w-0 text-left">
          <span className="block font-display font-bold text-sm truncate" style={{ fontStretch: "85%" }}>
            {name}
          </span>
          <span className="block label truncate">Free plan</span>
        </span>
        <span className="label">⌄</span>
      </button>

      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-2 border border-ink bg-paper shadow-[4px_4px_0_var(--ink)]">
          <div className="px-3 py-2 border-b border-rule">
            <div className="label">Signed in as</div>
            <div className="text-sm text-ink truncate">{user.email}</div>
          </div>
          <button
            onClick={async () => {
              await logout();
              router.push("/");
            }}
            className="w-full text-left px-3 py-2.5 label hover:bg-paper-edge"
          >
            Sign out →
          </button>
        </div>
      )}
    </div>
  );
}
