import LoginForm from "@/components/admin/LoginForm";
import { apiConfigured } from "@/lib/api/server";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="w-full max-w-sm rounded-3xl border border-violet/30 bg-panel p-8 shadow-[0_0_80px_-20px_rgba(168,85,247,.5)]">
        <h1 className="font-display text-3xl font-bold">Peligrosa Admin</h1>
        <p className="mt-2 text-sm text-mist/60">Sign in with your existing Peligrosa account.</p>
        {apiConfigured() ? <LoginForm /> : <p className="mt-6 rounded-xl border border-pink/40 p-4 text-sm text-mist/80">The backend is not configured. Set <code>API_BASE_URL</code> in the server environment.</p>}
      </div>
    </main>
  );
}
