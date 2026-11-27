import React from "react";
import { getDepartments, getEvents } from "@/lib/services/content";
import { KalenderAdminClient } from "./KalenderAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminKalenderPage() {
  const [events, departments] = await Promise.all([
    getEvents(),
    getDepartments(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Jadwal Organisasi
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Kalender Kegiatan
        </h1>
      </div>

      <KalenderAdminClient events={events} departments={departments} />
    </div>
  );
}
