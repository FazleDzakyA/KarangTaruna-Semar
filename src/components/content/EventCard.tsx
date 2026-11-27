import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { cn, formatTanggalIndonesia } from "@/lib/utils";
import type { CalendarEvent } from "@/types/database";

export function EventCard({ event }: { event: CalendarEvent }) {
  const dateObj = new Date(event.event_date);
  const day = Number.isNaN(dateObj.getTime()) ? "--" : dateObj.getDate();
  const month = Number.isNaN(dateObj.getTime())
    ? ""
    : new Intl.DateTimeFormat("id-ID", { month: "short" }).format(dateObj);

  return (
    <article
      className={cn(
        "rounded-2xl border p-5 sm:p-6 transition-all duration-300",
        event.is_highlighted
          ? "bg-warm-white border-gold/55 shadow-sm"
          : "bg-warm-white/85 border-gold/30 hover:border-gold/55"
      )}
    >
      <div className="flex flex-col sm:flex-row gap-5">
        {/* Date Stamp Box */}
        <div className="flex sm:flex-col items-center justify-center sm:w-20 shrink-0 rounded-xl bg-forest text-warm-white py-3 px-4 border border-gold/35">
          <span className="font-serif text-2xl sm:text-3xl font-bold text-gold leading-none">
            {day}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-parchment/85 sm:mt-1 ml-2 sm:ml-0">
            {month}
          </span>
        </div>

        <div className="flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-parchment text-forest border border-gold/30">
              {event.category}
            </span>
            {event.is_highlighted && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gold/20 text-deep-forest">
                Agenda Utama
              </span>
            )}
          </div>

          <h3 className="font-serif text-xl font-semibold text-forest">
            {event.title}
          </h3>

          <p className="text-sm text-charcoal/80 leading-relaxed">
            {event.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-charcoal/70">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              {formatTanggalIndonesia(event.event_date, true)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" />
              {event.start_time}
              {event.end_time ? ` – ${event.end_time} WIB` : " WIB"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {event.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-gold" />
              {event.organizer}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
