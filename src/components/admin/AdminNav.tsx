"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminNav() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login"); router.refresh();
  }
  return (
    <header className="border-b border-white/10 bg-panel/60">
      <nav aria-label="Admin" className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4 text-sm">
        <Link href="/admin/posts" className="font-display text-lg font-bold">Peligrosa Admin</Link>
        <Link href="/admin/posts" className="text-mist/70 hover:text-mist">Posts</Link>
        <Link href="/admin/posts/new" className="text-mist/70 hover:text-mist">New post</Link>
        <a href="/en" target="_blank" rel="noopener noreferrer" className="ml-auto text-mist/70 hover:text-mist">View site</a>
        <button onClick={logout} className="rounded-full border border-white/20 px-4 py-1.5 hover:border-pink">Sign out</button>
      </nav>
    </header>
  );
}
