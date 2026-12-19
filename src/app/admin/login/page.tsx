"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Logo from "@/components/Logo";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const safeNext = nextPath && nextPath.startsWith("/admin") ? nextPath : "/admin";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Sign-in failed. Please check your credentials.");
        setLoading(false);
        return;
      }
      router.replace(safeNext);
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-blush px-4 py-12">
      <div className="w-full max-w-[430px] overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_28px_70px_-34px_rgba(61,15,31,0.35)]">
        <div className="bg-forest px-7 py-6 text-white">
          <div className="flex items-center justify-between gap-3">
            <Logo light />
            <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f0d8ae]">
              Admin
            </span>
          </div>
          <h1 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-white">
            Treatment Media Dashboard
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-white/75">
            Sign in to upload, replace, or remove photos for any dental or cosmetology treatment page.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-7">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="admin-user" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Email
            </label>
            <input
              id="admin-user"
              type="email"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/15"
              placeholder="bindradentalcarecentre@gmail.com"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-pass"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-line bg-paper px-4 py-3 pr-16 text-[15px] text-ink outline-none transition focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/15"
                placeholder="Enter clinic dashboard password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-muted hover:text-forest"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-2 w-full justify-center !rounded-xl !py-3.5 text-[15px] disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in to Dashboard"}
          </button>

          <div className="pt-2 text-center">
            <Link href="/" className="text-xs font-medium text-muted hover:text-forest hover:underline">
              ← Return to Dr. Bindra Dental Care Centre
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-blush" />}>
      <LoginForm />
    </Suspense>
  );
}
