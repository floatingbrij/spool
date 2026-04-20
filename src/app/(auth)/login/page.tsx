"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="label">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next") || "/dashboard";
  const { signIn, signInWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signIn(email, password);
      router.push(next);
    } catch (err: unknown) {
      setError(prettyError(err));
    } finally {
      setBusy(false);
    }
  }

  async function onGoogle() {
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      router.push(next);
    } catch (err: unknown) {
      setError(prettyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <span className="label">Sign in</span>
      <h1 className="h-display-md mt-3">Welcome back.</h1>
      <p className="mt-2 text-ink-soft">
        Sign in to pick up your projects where you left them.
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <Field label="Email">
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="auth-input"
          />
        </Field>

        <Field
          label="Password"
          right={
            <Link href="#" className="label text-ink-muted hover:text-ink">
              Forgot?
            </Link>
          }
        >
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="auth-input"
          />
        </Field>

        {error && (
          <div className="border border-red text-red label normal-case tracking-normal px-3 py-2"
               style={{ letterSpacing: "0.02em", textTransform: "none", fontWeight: 500 }}>
            {error}
          </div>
        )}

        <button type="submit" disabled={busy} className="btn w-full justify-center disabled:opacity-50">
          {busy ? "Rolling…" : "Sign in →"}
        </button>

        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px bg-rule" />
          <span className="label">or</span>
          <div className="flex-1 h-px bg-rule" />
        </div>

        <button type="button" onClick={onGoogle} disabled={busy} className="btn-ghost w-full justify-center disabled:opacity-50">
          Continue with Google
        </button>
      </form>

      <p className="mt-7 label">
        New to Spool?{" "}
        <Link href="/signup" className="text-ink underline underline-offset-4 decoration-2 decoration-red hover:decoration-ink">
          Create an account →
        </Link>
      </p>

      <style>{`
        .auth-input {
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
        .auth-input:focus {
          border-color: var(--ink);
          box-shadow: inset 0 -2px 0 var(--yellow);
        }
        .auth-input::placeholder { color: var(--ink-muted); }
      `}</style>
    </div>
  );
}

function Field({
  label, right, children,
}: { label: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-2">
        <span className="label">{label}</span>
        {right}
      </div>
      {children}
    </label>
  );
}

function prettyError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That combo doesn't match our records.";
    case "auth/invalid-email":
      return "That email looks off.";
    case "auth/too-many-requests":
      return "Too many tries — take five and try again.";
    case "auth/popup-closed-by-user":
      return "Sign-in popup closed.";
    case "auth/configuration-not-found":
    case "auth/invalid-api-key":
      return "Firebase isn't configured. Set NEXT_PUBLIC_FIREBASE_* in .env.local.";
    case "auth/operation-not-allowed":
      return "Email sign-in is disabled. Enable Email/Password in the Firebase console.";
    default:
      return (err as { message?: string })?.message ?? "Something went sideways.";
  }
}
