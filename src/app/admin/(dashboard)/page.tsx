import React from "react";
import Link from "next/link";
import {
  Users,
  ClipboardList,
  CalendarDays,
  Newspaper,
  ArrowRight,
  Activity,
} from "lucide-react";
import { StatsCard } from "@/components/admin/StatsCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  getAuditLogs,
  getEvents,
  getNews,
  getOrganizationProfile,
  getOrganizationStructure,
  getPrograms,
} from "@/lib/services/content";
import { formatTanggalIndonesia } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [org, structure, programs, events, news, logs] = await Promise.all([
    getOrganizationProfile(),
    getOrganizationStructure(),
    getPrograms(),
    getEvents(),
    getNews(true),
    getAuditLogs(),
  ]);

  const upcomingEvents = events.slice(0, 4);
  const recentLogs = logs.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Ringkasan Organisasi
          </p>
          <h1 className="font-serif text-3xl font-bold text-forest mt-1">
            Dashboard {org.name}
          </h1>
          <p className="text-sm text-charcoal/75 mt-1">
            Periode Aktif {org.active_period} · {org.region_name}
          </p>
        </div>

        <Link
          href="/admin/program"
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-gold hover:bg-deep-forest transition-colors self-start"
        >
          <span>Kelola Program Kerja</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatsCard
          label="Pengurus Aktif"
          value={structure.members.length}
          hint={`${structure.positions.length} posisi struktur`}
          icon={<Users className="h-5 w-5" />}
          accent="forest"
        />
        <StatsCard
          label="Program Kerja"
          value={programs.length}
          hint={`${programs.filter((p) => p.status === "sedang_berjalan").length} sedang berjalan`}
          icon={<ClipboardList className="h-5 w-5" />}
          accent="gold"
        />
        <StatsCard
          label="Agenda Kegiatan"
          value={events.length}
          hint="Terjadwal pada kalender"
          icon={<CalendarDays className="h-5 w-5" />}
          accent="forest"
        />
        <StatsCard
          label="Artikel & Berita"
          value={news.length}
          hint={`${news.filter((n) => n.is_published).length} terpublikasi`}
          icon={<Newspaper className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Agenda Terdekat */}
        <section className="lg:col-span-6 rounded-2xl bg-warm-white border border-gold/30 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                Agenda Terdekat
              </h2>
              <p className="text-xs text-charcoal/70">
                Jadwal kegiatan yang akan datang
              </p>
            </div>
            <Link
              href="/admin/kalender"
              className="text-xs font-semibold text-forest hover:text-gold"
            >
              Kelola →
            </Link>
          </div>

          {upcomingEvents.length === 0 ? (
            <p className="text-sm text-charcoal/70 py-4">
              Belum ada agenda terdaftar.
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="rounded-xl bg-parchment/45 border border-gold/25 p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-sm text-forest">
                      {evt.title}
                    </p>
                    <p className="text-xs text-charcoal/75 mt-1">
                      {formatTanggalIndonesia(evt.event_date)} · {evt.start_time} WIB · {evt.location}
                    </p>
                  </div>
                  <StatusBadge label={evt.category} tone="gold" />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Aktivitas Admin Terakhir */}
        <section className="lg:col-span-6 rounded-2xl bg-warm-white border border-gold/30 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                Aktivitas Admin Terakhir
              </h2>
              <p className="text-xs text-charcoal/70">
                Jejak perubahan data organisasi
              </p>
            </div>
            <Activity className="h-4 w-4 text-gold" />
          </div>

          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl bg-parchment/35 border border-gold/20 p-3.5 flex items-start justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-forest">
                    {log.actor_name}{" "}
                    <span className="font-normal text-charcoal/70">
                      · {log.action} ({log.entity_type})
                    </span>
                  </p>
                  <p className="text-xs text-charcoal/80">{log.details}</p>
                </div>
                <span className="text-[11px] text-charcoal/60 shrink-0">
                  {formatTanggalIndonesia(log.created_at)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
