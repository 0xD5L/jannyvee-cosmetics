"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ShieldOff } from "lucide-react";
import { Button, Input, Label } from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@jannyvee.local");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mode = getRepositories().mode;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await getRepositories().auth.signIn({
        email: email.trim() || "demo@jannyvee.local",
        password: "",
      });
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F4F0] p-4">
      <div className="w-full max-w-md rounded-lg border border-[#DDD3C6] bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
          Jannyvee Cosmetics Store
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#1E1714]">
          Admin Dashboard
        </h1>

        {mode === "mock" ? (
          <div
            role="note"
            className="mt-4 flex items-start gap-2.5 rounded-md border border-[#EDD5A6] bg-[#FDF3E1] p-3 text-xs text-[#6E4200]"
          >
            <ShieldOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-semibold">
                Demo login screen only — NOT real security
              </p>
              <p>
                This screen creates a local browser flag so you can preview the
                admin dashboard in mock mode. Anyone with the URL can enter.
                Real authentication via Firebase Auth replaces this screen in
                Phase 2.
              </p>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error ? (
            <p
              role="alert"
              className="rounded-md border border-[#ECC5C5] bg-[#FBEAEA] px-3 py-2 text-xs text-[#842020]"
            >
              {error}
            </p>
          ) : null}

          <div>
            <Label htmlFor="login-email">
              {mode === "mock" ? "Demo display email (optional)" : "Admin email"}
            </Label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@jannyvee.local"
              autoComplete="email"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={busy}>
            {busy ? "Entering…" : mode === "mock" ? "Enter Demo Dashboard" : "Sign in"}
          </Button>
        </form>

        <div className="mt-5 flex items-start gap-2 border-t border-[#E5DDD2] pt-4 text-xs text-[#5A4D46]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C6B2F]" aria-hidden="true" />
          <p>
            Changes made in mock mode stay in this browser&apos;s{" "}
            <code className="font-mono">localStorage</code> and do not sync to
            the customer website deployment.
          </p>
        </div>
      </div>
    </div>
  );
}
