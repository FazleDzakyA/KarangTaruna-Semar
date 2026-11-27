"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  Layers,
  ClipboardList,
  Images,
  Newspaper,
  CalendarDays,
  Settings,
  ExternalLink,
} from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import { cn } from "@/lib/utils";
import type { AdminRole } from "@/types/database";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, minRole: "editor" },
  { href: "/admin/profil", label: "Profil", icon: Building2, minRole: "admin" },
  { href: "/admin/pengurus", label: "Pengurus", icon: Users, minRole: "admin" },
  { href: "/admin/bidang", label: "Bidang", icon: Layers, minRole: "admin" },
  { href: "/admin/program", label: "Program Kerja", icon: ClipboardList, minRole: "editor" },
  { href: "/admin/galeri", label: "Galeri", icon: Images, minRole: "editor" },
  { href: "/admin/berita", label: "Berita", icon: Newspaper, minRole: "editor" },
  { href: "/admin/kalender", label: "Kalender", icon: CalendarDays, minRole: "editor" },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings, minRole: "super_admin" },
] as const;

const ROLE_WEIGHT: Record<AdminRole, number> = {
  editor: 1,
  admin: 2,
  super_admin: 3,
};

export function AdminSidebar({ role }: { role: AdminRole }) {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-68 shrink-0 bg-deep-forest text-warm-white border-b lg:border-b-0 lg:border-r border-gold/25 flex flex-col">
      <div className="px-6 py-5 border-b border-gold/20 flex items-center gap-3">
        <SemarEmblem size={40} variant="gold" />
        <div>
          <p className="font-serif text-lg font-bold tracking-wider text-gold">
            SEMAR CMS
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-parchment/70">
            Mangunsari Asri
          </p>
        </div>
      </div>

      <nav
        aria-label="Navigasi Admin"
        className="flex-1 p-4 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible"
      >
        {ADMIN_NAV.map((item) => {
          const allowed = ROLE_WEIGHT[role] >= ROLE_WEIGHT[item.minRole];
          if (!allowed) return null;

          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-forest text-gold border border-gold/35"
                  : "text-parchment/80 hover:text-warm-white hover:bg-forest/60"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="hidden lg:block p-4 border-t border-gold/20">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-gold/35 text-xs font-semibold text-gold hover:bg-gold hover:text-deep-forest transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Lihat Website Publik</span>
        </Link>
      </div>
    </aside>
  );
}
