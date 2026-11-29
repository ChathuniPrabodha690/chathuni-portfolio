"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("Chathuprabodha690@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#070a11] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-[#111622] border border-white/15 p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold">
            CP
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-teal-300">
              Private Admin Studio
            </p>
            <h1 className="text-xl font-extrabold">Chathuni Prabodha</h1>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/15 text-white focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your Supabase admin password"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/15 text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-sm font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In to Admin Studio"}
          </button>
        </form>
      </div>
    </main>
  );
}