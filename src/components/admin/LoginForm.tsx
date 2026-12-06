"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: f.get("email"), password: f.get("password") }) }).catch(() => null);
    setBusy(false);
    if (res?.ok) { router.push("/admin/posts"); router.refresh(); return; }
    setError(res ? ((await res.json().catch(() => ({}))).detail ?? "Sign-in failed") : "Network error");
  }
  const input = "mt-1 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 outline-none focus:border-pink";
  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      <label className="block text-sm text-mist/70">Email<input name="email" type="email" required autoComplete="username" className={input} /></label>
      <label className="block text-sm text-mist/70">Password<input name="password" type="password" required autoComplete="current-password" className={input} /></label>
      {error && <p role="alert" className="text-sm text-pink">{error}</p>}
      <button disabled={busy} className="w-full rounded-full bg-brand py-3 font-semibold disabled:opacity-60">{busy ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
