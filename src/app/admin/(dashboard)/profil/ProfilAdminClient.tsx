"use client";

import React, { useState } from "react";
import { Save, CheckCircle2 } from "lucide-react";
import { updateOrganizationProfileAction } from "@/app/actions/admin";
import type { OrganizationProfile } from "@/types/database";

export function ProfilAdminClient({ org }: { org: OrganizationProfile }) {
  const [form, setForm] = useState({
    name: org.name,
    short_name: org.short_name,
    region_name: org.region_name,
    slogan: org.slogan,
    hero_headline: org.hero_headline,
    hero_subheadline: org.hero_subheadline,
    description: org.description,
    history: org.history,
    philosophy_semar: org.philosophy_semar,
    philosophy_gunungan: org.philosophy_gunungan,
    philosophy_joglo: org.philosophy_joglo,
    vision: org.vision,
    missionText: org.mission.join("\n"),
    address: org.address,
    email: org.email,
    phone: org.phone,
    instagram_url: org.instagram_url || "",
    youtube_url: org.youtube_url || "",
    tiktok_url: org.tiktok_url || "",
    active_period: org.active_period,
  });

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const mission = form.missionText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await updateOrganizationProfileAction({
        ...form,
        mission,
        instagram_url: form.instagram_url || null,
        youtube_url: form.youtube_url || null,
        tiktok_url: form.tiktok_url || null,
      });

      if (!res.ok) {
        setFeedback({ type: "err", text: res.error || "Gagal menyimpan." });
      } else {
        setFeedback({
          type: "ok",
          text: res.message || "Profil berhasil diperbarui.",
        });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {feedback && (
        <div
          className={`rounded-xl px-4 py-3 text-sm flex items-center gap-2 border ${
            feedback.type === "ok"
              ? "bg-forest text-gold border-gold/40"
              : "bg-red-50 text-red-700 border-red-200"
          }`}
        >
          {feedback.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl font-semibold text-forest border-b border-gold/20 pb-3">
          Identitas & Hero Homepage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Nama Organisasi
            </span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Nama Singkat
            </span>
            <input
              type="text"
              value={form.short_name}
              onChange={(e) => setForm({ ...form, short_name: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Periode Aktif
            </span>
            <input
              type="text"
              value={form.active_period}
              onChange={(e) => setForm({ ...form, active_period: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Wilayah
            </span>
            <input
              type="text"
              value={form.region_name}
              onChange={(e) => setForm({ ...form, region_name: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Slogan Organisasi
            </span>
            <input
              type="text"
              value={form.slogan}
              onChange={(e) => setForm({ ...form, slogan: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Headline Hero
          </span>
          <input
            type="text"
            value={form.hero_headline}
            onChange={(e) => setForm({ ...form, hero_headline: e.target.value })}
            className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Subheadline Hero
          </span>
          <textarea
            rows={2}
            value={form.hero_subheadline}
            onChange={(e) => setForm({ ...form, hero_subheadline: e.target.value })}
            className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
          />
        </label>
      </div>

      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl font-semibold text-forest border-b border-gold/20 pb-3">
          Profil, Sejarah & Filosofi Jawa
        </h2>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Deskripsi Organisasi
          </span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-forest">
            Sejarah Organisasi
          </span>
          <textarea
            rows={3}
            value={form.history}
            onChange={(e) => setForm({ ...form, history: e.target.value })}
            className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Filosofi Semar
            </span>
            <textarea
              rows={3}
              value={form.philosophy_semar}
              onChange={(e) => setForm({ ...form, philosophy_semar: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Filosofi Gunungan
            </span>
            <textarea
              rows={3}
              value={form.philosophy_gunungan}
              onChange={(e) => setForm({ ...form, philosophy_gunungan: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Filosofi Joglo
            </span>
            <textarea
              rows={3}
              value={form.philosophy_joglo}
              onChange={(e) => setForm({ ...form, philosophy_joglo: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Visi
            </span>
            <textarea
              rows={4}
              value={form.vision}
              onChange={(e) => setForm({ ...form, vision: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Misi (Satu poin per baris)
            </span>
            <textarea
              rows={4}
              value={form.missionText}
              onChange={(e) => setForm({ ...form, missionText: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>
      </div>

      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-xl font-semibold text-forest border-b border-gold/20 pb-3">
          Kontak & Media Sosial
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Alamat Sekretariat
            </span>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Email Resmi
            </span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Telepon / WhatsApp
            </span>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              URL Instagram
            </span>
            <input
              type="url"
              value={form.instagram_url}
              onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              URL YouTube
            </span>
            <input
              type="url"
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              URL TikTok
            </span>
            <input
              type="url"
              value={form.tiktok_url}
              onChange={(e) => setForm({ ...form, tiktok_url: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-gold hover:bg-deep-forest disabled:opacity-60 transition-colors"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan Perubahan Profil"}</span>
        </button>
      </div>
    </form>
  );
}
