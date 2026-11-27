"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EventCard } from "@/components/content/EventCard";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "@/types/database";

interface CalendarInteractiveProps {
  events: CalendarEvent[];
  maxUpcoming?: number;
}

const HARI_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export function CalendarInteractive({
  events,
  maxUpcoming,
}: CalendarInteractiveProps) {
  // Default month: first upcoming event's month or Nov/Dec 2026
  const initialDate = useMemo(() => {
    if (events.length > 0) {
      const parsed = new Date(events[0].event_date);
      if (!Number.isNaN(parsed.getTime())) {
        return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
      }
    }
    return new Date(2026, 11, 1);
  }, [events]);

  const [currentMonth, setCurrentMonth] = useState<Date>(initialDate);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthLabel = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(currentMonth);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();
    // Convert Sunday (0) to 6, Monday (1) to 0
    const startOffset = (firstDay.getDay() + 6) % 7;
    const cells: Array<{ day: number | null; iso: string | null }> = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, iso: null });
    }
    for (let d = 1; d <= totalDays; d++) {
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      cells.push({ day: d, iso: `${year}-${mm}-${dd}` });
    }
    return cells;
  }, [year, month]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const evt of events) {
      const arr = map.get(evt.event_date) ?? [];
      arr.push(evt);
      map.set(evt.event_date, arr);
    }
    return map;
  }, [events]);

  const displayedEvents = useMemo(() => {
    if (selectedDay) {
      return events.filter((e) => e.event_date === selectedDay);
    }
    return maxUpcoming ? events.slice(0, maxUpcoming) : events;
  }, [events, selectedDay, maxUpcoming]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Monthly Calendar Widget */}
      <div className="lg:col-span-5 rounded-2xl bg-warm-white border border-gold/35 p-6 shadow-sm">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-gold/20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Kalender Bulanan
            </p>
            <h3 className="font-serif text-xl font-semibold text-forest capitalize">
              {monthLabel}
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedDay(null);
                setCurrentMonth(new Date(year, month - 1, 1));
              }}
              aria-label="Bulan sebelumnya"
              className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedDay(null);
                setCurrentMonth(new Date(year, month + 1, 1));
              }}
              aria-label="Bulan berikutnya"
              className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {HARI_LABELS.map((hari) => (
            <span
              key={hari}
              className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60 py-1"
            >
              {hari}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {calendarCells.map((cell, idx) => {
            if (!cell.day || !cell.iso) {
              return <div key={`empty-${idx}`} className="h-10" />;
            }
            const dayEvents = eventsByDate.get(cell.iso) ?? [];
            const hasEvent = dayEvents.length > 0;
            const isSelected = selectedDay === cell.iso;

            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() =>
                  setSelectedDay(isSelected ? null : cell.iso)
                }
                className={cn(
                  "relative h-10 rounded-xl text-xs font-medium transition-all flex flex-col items-center justify-center",
                  isSelected
                    ? "bg-forest text-gold border border-gold font-bold"
                    : hasEvent
                    ? "bg-gold/20 text-forest border border-gold/50 font-semibold hover:bg-forest hover:text-gold"
                    : "text-charcoal/80 hover:bg-parchment"
                )}
                aria-label={`Tanggal ${cell.day} ${monthLabel}${
                  hasEvent ? `, ${dayEvents.length} agenda` : ""
                }`}
              >
                <span>{cell.day}</span>
                {hasEvent && (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full mt-0.5",
                      isSelected ? "bg-gold" : "bg-forest"
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-gold/20 flex items-center justify-between text-xs text-charcoal/70">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-gold inline-block border border-forest/30" />
            <span>Terdapat agenda kegiatan</span>
          </div>
          {selectedDay && (
            <button
              type="button"
              onClick={() => setSelectedDay(null)}
              className="font-semibold text-forest hover:text-gold"
            >
              Tampilkan Semua
            </button>
          )}
        </div>
      </div>

      {/* Upcoming Agenda List */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-semibold text-forest">
            {selectedDay
              ? `Agenda Tanggal ${selectedDay}`
              : "Agenda Mendatang"}
          </h3>
          <span className="text-xs font-medium text-charcoal/65">
            {displayedEvents.length} kegiatan
          </span>
        </div>

        {displayedEvents.length === 0 ? (
          <div className="rounded-2xl bg-warm-white border border-gold/30 p-8 text-center">
            <p className="font-serif text-lg text-forest">
              Tidak ada kegiatan terjadwal pada tanggal ini
            </p>
            <p className="text-sm text-charcoal/70 mt-1">
              Pilih tanggal bertanda emas atau klik &ldquo;Tampilkan Semua&rdquo;.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {displayedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
