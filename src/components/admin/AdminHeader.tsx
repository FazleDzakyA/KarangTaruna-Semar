"use client";

import React from "react";
import { LogOut, ShieldCheck, AlertCircle } from "lucide-react";
import { logoutAdminAction, switchDemoRoleAction } from "@/app/actions/admin";
import type { AdminSession } from "@/lib/auth/session";
import type { AdminRole } from "@/types/database";

export function AdminHeader({ session }: { session: AdminSession }) {
  const handleRoleSwitch = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    await switchDemoRoleAction(e.target.value as AdminRole);
  };

  return (
    <header className="bg-warm-white border-b border-gold/30 px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-forest text-gold text-[11px] font-semibold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            {session.role.replace("_", " ")}
          </span>
          {session.isDemoMode && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-medium">
              <AlertCircle className="h-3.5 w-3.5" />
              Mode Pratinjau Lokal (Hubungkan Supabase di .env.local untuk produksi)
            </span>
          )}
        </div>
        <p className="text-xs text-charcoal/70 mt-1">
          Masuk sebagai <strong>{session.fullName}</strong> ({session.email})
        </p>
      </div>

      <div className="flex items-center gap-3">
        {session.isDemoMode && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="demo-role-switcher"
              className="text-xs font-medium text-charcoal/70"
            >
              Simulasi Peran:
            </label>
            <select
              id="demo-role-switcher"
              value={session.role}
              onChange={handleRoleSwitch}
              className="rounded-lg border border-gold/40 bg-parchment px-2.5 py-1.5 text-xs font-semibold text-forest"
            >
              <option value="super_admin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
            </select>
          </div>
        )}

        <form action={logoutAdminAction}>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gold/40 text-xs font-semibold text-forest hover:bg-forest hover:text-gold transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </form>
      </div>
    </header>
  );
}
