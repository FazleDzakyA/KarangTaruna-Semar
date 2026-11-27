import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-deep-forest text-warm-white flex items-center justify-center p-6">
      <div className="max-w-md text-center space-y-6">
        <SemarEmblem size={72} variant="gold" className="mx-auto" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Halaman Tidak Ditemukan · 404
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">
          Jejak Halaman Belum Tersedia
        </h1>
        <p className="text-sm text-parchment/80 leading-relaxed">
          Maaf, halaman yang Anda tuju mungkin telah dipindahkan atau belum tersedia pada portal Karang Taruna SEMAR.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-deep-forest hover:bg-gold-soft transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}
