"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import { loginAdminAction } from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabaseReady = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await loginAdminAction(formData);
      if (res && !res.ok && res.error) {
        setError(res.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-forest bg-batik-kawung flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-warm-white border border-gold/45 p-7 sm:p-9 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <SemarEmblem size={60} variant="gold" className="mx-auto" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Portal Pengurus Resmi
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest mt-1">
              Dashboard Karang Taruna SEMAR
            </h1>
          </div>
        </div>

        {!supabaseReady && (
          <div className="rounded-xl bg-parchment border border-gold/45 p-4 text-xs text-charcoal/85 space-y-1">
            <p className="font-semibold text-forest flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-gold" />
              Mode Pratinjau Lokal Aktif
            </p>
            <p>
              Environment variable Supabase belum diisi di <code>.env.local</code>. Anda dapat masuk langsung dengan memilih peran simulasi untuk menguji seluruh fitur CRUD dan RBAC.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold uppercase tracking-wider text-forest"
            >
              Email Pengurus
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              required={supabaseReady}
              defaultValue={supabaseReady ? "" : "pengurus@karangtarunasemar.id"}
              placeholder="nama@karangtarunasemar.id"
              className="w-full rounded-xl border border-gold/40 bg-parchment/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>

          {supabaseReady ? (
            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wider text-forest"
              >
                Kata Sandi
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-gold/40 bg-parchment/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
              />
            </div>
          ) : (
            <div className="space-y-1.5">
              <label
                htmlFor="demo-role"
                className="block text-xs font-semibold uppercase tracking-wider text-forest"
              >
                Pilih Peran Pengujian (RBAC)
              </label>
              <select
                id="demo-role"
                name="demoRole"
                defaultValue="super_admin"
                className="w-full rounded-xl border border-gold/40 bg-parchment/40 px-4 py-2.5 text-sm font-medium text-forest focus:border-forest focus:outline-none"
              >
                <option value="super_admin">Super Admin (Akses Penuh)</option>
                <option value="admin">Admin (Pengurus, Profil & Konten)</option>
                <option value="editor">Editor (Program, Galeri, Berita, Kalender)</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-gold hover:bg-deep-forest disabled:opacity-60 transition-colors"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? "Memverifikasi..." : "Masuk ke Dashboard"}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-gold/25 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Website Resmi</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
