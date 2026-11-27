"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { deleteGalleryAction, upsertGalleryAction } from "@/app/actions/admin";
import { GALLERY_CATEGORY_LABELS } from "@/lib/data/placeholder";
import { formatTanggalIndonesia, slugify } from "@/lib/utils";
import type { Department, GalleryAlbum, GalleryCategory } from "@/types/database";

export function GaleriAdminClient({
  galleries,
  departments,
}: {
  galleries: GalleryAlbum[];
  departments: Department[];
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "pengabdian_masyarakat" as GalleryCategory,
    year: 2026,
    event_date: "2026-11-20",
    location: "",
    description: "",
    cover_url: "/images/placeholders/editorial-culture.svg",
    department_id: "",
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    setForm({
      title: "",
      slug: "",
      category: "pengabdian_masyarakat",
      year: 2026,
      event_date: "2026-11-20",
      location: "",
      description: "",
      cover_url: "/images/placeholders/editorial-culture.svg",
      department_id: "",
    });
    setDialogOpen(true);
  };

  const openEdit = (g: GalleryAlbum) => {
    setEditingId(g.id);
    setErrorMsg(null);
    setForm({
      title: g.title,
      slug: g.slug,
      category: g.category,
      year: g.year,
      event_date: g.event_date,
      location: g.location,
      description: g.description,
      cover_url: g.cover_url || "/images/placeholders/editorial-culture.svg",
      department_id: g.department_id || "",
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertGalleryAction({
        ...(editingId ? { id: editingId } : {}),
        ...form,
        slug: form.slug || slugify(form.title),
        department_id: form.department_id || null,
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan album.");
        return;
      }
      setDialogOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await deleteGalleryAction(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnDef<GalleryAlbum>[] = [
    {
      key: "title",
      header: "Judul Album",
      render: (g) => (
        <div>
          <p className="font-semibold text-forest">{g.title}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{g.description}</p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Kategori",
      render: (g) => (
        <StatusBadge label={GALLERY_CATEGORY_LABELS[g.category]} tone="gold" />
      ),
    },
    {
      key: "date",
      header: "Tanggal & Tahun",
      render: (g) => (
        <span className="text-xs text-charcoal/80">
          {formatTanggalIndonesia(g.event_date)} ({g.year})
        </span>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      render: (g) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(g)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold"
            aria-label="Edit album"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(g.id)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white"
            aria-label="Hapus album"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-gold hover:bg-deep-forest transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Album Galeri</span>
        </button>
      </div>

      <DataTable
        data={galleries}
        columns={columns}
        keyExtractor={(g) => g.id}
        searchPlaceholder="Cari judul album atau lokasi..."
        searchFilter={(g, q) =>
          g.title.toLowerCase().includes(q) || g.location.toLowerCase().includes(q)
        }
      />

      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Album Galeri" : "Tambah Album Dokumentasi"}
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <ImageUploader
            label="Sampul Album"
            value={form.cover_url}
            onChange={(url) => setForm({ ...form, cover_url: url })}
            bucket="gallery-images"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Judul Album</span>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                    slug: editingId ? form.slug : slugify(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Kategori</span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as GalleryCategory })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                {Object.entries(GALLERY_CATEGORY_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Tanggal</span>
              <input
                type="date"
                required
                value={form.event_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    event_date: e.target.value,
                    year: new Date(e.target.value).getFullYear() || form.year,
                  })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Tahun</span>
              <input
                type="number"
                required
                value={form.year}
                onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Bidang Terkait</span>
              <select
                value={form.department_id}
                onChange={(e) =>
                  setForm({ ...form, department_id: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="">Umum</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Lokasi</span>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Deskripsi Album</span>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="px-4 py-2 rounded-xl border border-gold/40 text-xs font-semibold text-forest"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-forest text-gold text-xs font-semibold hover:bg-deep-forest disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Album"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Album Galeri?"
        description="Album beserta foto di dalamnya akan dihapus dari daftar dokumentasi."
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
