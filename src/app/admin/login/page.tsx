"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, AlertCircle, ArrowLeft } from "lucide-react";
import { MeghaLogo } from "@/components/brand/MeghaLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Login gagal. Periksa username dan password.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Coba lagi beberapa saat.");
      setLoading(false);
    }
  }

  return (
    <div className="bg-pixel-grid flex min-h-screen flex-col items-center justify-center bg-navy-deep bg-gradient-to-br from-navy-deep via-navy-corporate to-[#042449] px-6 py-12">
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <MeghaLogo variant="dark" className="h-11 w-auto" />
        </div>

        <div className="rounded-2xl border border-white/15 bg-white p-8 shadow-2xl sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-corporate text-cyan-electric">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-navy-corporate">
                CMS Dashboard Admin
              </h1>
              <p className="text-xs text-slate-500">
                PT Morris Megha Digital
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-slate-800"
              >
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 focus:border-cyan-deep focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-slate-800"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 focus:border-cyan-deep focus:bg-white focus:outline-none"
              />
            </div>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-navy-corporate px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-navy-corporate"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Website Utama
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

