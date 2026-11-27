"use client";

import React from "react";

interface RichTextEditorProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  rows?: number;
}

export function RichTextEditor({
  label,
  value,
  onChange,
  rows = 8,
}: RichTextEditorProps) {
  const appendSectionBreak = () => {
    onChange(value ? `${value}\n\n` : "");
  };

  const appendQuote = () => {
    onChange(
      value
        ? `${value}\n\n"Kutipan tokoh atau ringkasan penting di sini."`
        : `"Kutipan tokoh atau ringkasan penting di sini."`
    );
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-forest">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={appendSectionBreak}
            className="rounded-lg border border-gold/35 bg-parchment px-2.5 py-1 text-[11px] font-medium text-forest hover:border-forest"
          >
            + Paragraf Baru
          </button>
          <button
            type="button"
            onClick={appendQuote}
            className="rounded-lg border border-gold/35 bg-parchment px-2.5 py-1 text-[11px] font-medium text-forest hover:border-forest"
          >
            + Kutipan
          </button>
        </div>
      </div>

      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tuliskan isi berita secara runtut. Pisahkan antarparagraf dengan baris kosong."
        className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-4 py-3 text-sm leading-relaxed text-charcoal focus:border-forest focus:outline-none"
      />
    </div>
  );
}
