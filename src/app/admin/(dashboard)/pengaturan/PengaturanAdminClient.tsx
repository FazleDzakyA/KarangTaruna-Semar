"use client";

import React, { useState } from "react";
import { Shield, Database, CheckCircle2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { updateStaffRoleAction } from "@/app/actions/roles";
import type { AdminRole, Profile } from "@/types/database";

export function PengaturanAdminClient({
  profiles,
  supabaseReady,
}: {
  profiles: Profile[];
  supabaseReady: boolean;
}) {
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleChange = async (
    profileId: string,
    role: AdminRole,
    isActive: boolean
  ) => {
    setSavingId(profileId);
    setNotice(null);
    try {
      const res = await updateStaffRoleAction(profileId, role, isActive);
      if (res.ok) {
        setNotice(res.message || "Peran berhasil diperbarui.");
      }
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {notice && (
        <div className="rounded-xl bg-forest text-gold px-4 py-3 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* Role-Based Access Control Table */}
      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-gold mt-0.5" />
          <div>
            <h2 className="font-serif text-xl font-semibold text-forest">
              Manajemen Peran & Akses (RBAC)
            </h2>
            <p className="text-xs text-charcoal/75 mt-0.5">
              Super Admin memiliki kendali penuh. Admin mengelola profil, pengurus, dan bidang. Editor mengelola program kerja, galeri, berita, dan kalender.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gold/25 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest/80">
                <th className="py-3 pr-4">Pengguna</th>
                <th className="py-3 px-4">Peran</th>
                <th className="py-3 px-4">Status Akun</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/15 text-sm">
              {profiles.map((p) => (
                <tr key={p.id}>
                  <td className="py-4 pr-4">
                    <p className="font-semibold text-forest">{p.full_name}</p>
                    <p className="text-xs text-charcoal/70">{p.email}</p>
                  </td>
                  <td className="py-4 px-4">
                    <select
                      value={p.role}
                      disabled={savingId === p.id}
                      onChange={(e) =>
                        handleChange(
                          p.id,
                          e.target.value as AdminRole,
                          p.is_active
                        )
                      }
                      aria-label={`Ubah peran untuk ${p.full_name}`}
                      className="rounded-lg border border-gold/40 bg-parchment/40 px-3 py-1.5 text-xs font-semibold text-forest"
                    >
                      <option value="super_admin">Super Admin</option>
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      disabled={savingId === p.id}
                      onClick={() => handleChange(p.id, p.role, !p.is_active)}
                      className="focus:outline-none"
                    >
                      <StatusBadge
                        label={p.is_active ? "Aktif" : "Nonaktif"}
                        tone={p.is_active ? "forest" : "danger"}
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Koneksi Supabase */}
      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Database className="h-5 w-5 text-gold mt-0.5" />
          <div>
            <h2 className="font-serif text-xl font-semibold text-forest">
              Integrasi Database & Storage Supabase
            </h2>
            <p className="text-xs text-charcoal/75 mt-0.5">
              Status koneksi: {" "}
              <strong className="text-forest">
                {supabaseReady
                  ? "Terhubung ke Supabase PostgreSQL"
                  : "Mode Pratinjau Lokal (Demo)"}
              </strong>
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-parchment/60 border border-gold/25 p-4 text-xs text-charcoal/85 space-y-2">
          <p className="font-semibold text-forest">
            Panduan Aktivasi Produksi Supabase:
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              Jalankan skrip migrasi <code>supabase/migrations/0001_initial_schema.sql</code> dan{" "}
              <code>supabase/seed.sql</code> pada Supabase SQL Editor.
            </li>
            <li>
              Salin <code>.env.example</code> menjadi <code>.env.local</code> dan isi{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> serta{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
            </li>
            <li>
              Buat pengguna pertama melalui Supabase Auth dan tambahkan barisnya ke tabel{" "}
              <code>public.profiles</code> dengan role <code>super_admin</code>.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
