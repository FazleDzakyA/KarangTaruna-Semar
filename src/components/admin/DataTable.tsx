"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface ColumnDef<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  emptyMessage?: string;
  keyExtractor: (row: T) => string;
}

export function DataTable<T>({
  data,
  columns,
  searchPlaceholder = "Cari data...",
  searchFilter,
  emptyMessage = "Belum ada data tersedia.",
  keyExtractor,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchFilter) return data;
    return data.filter((item) => searchFilter(item, q));
  }, [data, query, searchFilter]);

  return (
    <div className="rounded-2xl bg-warm-white border border-gold/30 overflow-hidden shadow-sm">
      {searchFilter && (
        <div className="px-5 py-4 border-b border-gold/20 flex items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-xl border border-gold/35 bg-parchment/40 pl-10 pr-4 py-2 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>
          <span className="text-xs font-medium text-charcoal/65 shrink-0">
            {rows.length} entri
          </span>
        </div>
      )}

      {rows.length === 0 ? (
        <div className="p-10 text-center text-sm text-charcoal/70">
          {emptyMessage}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gold/25 bg-parchment/55 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest/80">
                {columns.map((col) => (
                  <th key={col.key} className="px-5 py-3.5">
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/15 text-sm">
              {rows.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className="hover:bg-parchment/30 transition-colors"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-4 align-top">
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
