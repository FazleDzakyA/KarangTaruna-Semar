"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { deleteNewsAction, upsertNewsAction } from "@/app/actions/admin";
import { formatTanggalIndonesia, slugify } from "@/lib/utils";
import type { NewsArticle } from "@/types/database";

export function BeritaAdminClient({ articles }: { articles: NewsArticle[] }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Pengumuman",
    summary: "",
    content: "",
    thumbnail_url: "/images/placeholders/editorial-hero.svg",
    author_name: "Redaksi SEMAR",
    published_at: "2026-11-28",
    is_featured: false,
    is_published: true,
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    setForm({
      title: "",
      slug: "",
      category: "Pengumuman",
      summary: "",
      content: "",
      thumbnail_url: "/images/placeholders/editorial-hero.svg",
      author_name: "Redaksi SEMAR",
      published_at: new Date().toISOString().slice(0, 10),
      is_featured: false,
      is_published: true,
    });
    setDialogOpen(true);
  };

  const openEdit = (n: NewsArticle) => {
    setEditingId(n.id);
    setErrorMsg(null);
    setForm({
      title: n.title,
      slug: n.slug,
      category: n.category,
      summary: n.summary,
      content: n.content,
      thumbnail_url: n.thumbnail_url || "/images/placeholders/editorial-hero.svg",
      author_name: n.author_name,
      published_at: n.published_at,
      is_featured: n.is_featured,
      is_published: n.is_published,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertNewsAction({
        ...(editingId ? { id: editingId } : {}),
        ...form,
        slug: form.slug || slugify(form.title),
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan berita.");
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
      await deleteNewsAction(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnDef<NewsArticle>[] = [
    {
      key: "title",
      header: "Judul Berita",
      render: (n) => (
        <div>
          <p className="font-semibold text-forest">{n.title}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{n.summary}</p>
        </div>
      ),
    },
    {
      key: "cat",
      header: "Kategori",
      render: (n) => <StatusBadge label={n.category} tone="gold" />,
    },
    {
      key: "pub",
      header: "Status & Tanggal",
      render: (n) => (
        <div className="space-y-1">
          <StatusBadge
            label={n.is_published ? "Terbit" : "Draf"}
            tone={n.is_published ? "forest" : "muted"}
          />
          <p className="text-xs text-charcoal/65">
            {formatTanggalIndonesia(n.published_at)}
          </p>
        </div>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      render: (n) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(n)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold"
            aria-label="Edit berita"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(n.id)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white"
            aria-label="Hapus berita"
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
          <span>Tulis Berita Baru</span>
        </button>
      </div>

      <DataTable
        data={articles}
        columns={columns}
        keyExtractor={(n) => n.id}
        searchPlaceholder="Cari judul atau kategori berita..."
        searchFilter={(n, q) =>
          n.title.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
        }
      />

      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Berita" : "Tulis Berita atau Pengumuman"}
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <ImageUploader
            label="Thumbnail Berita"
            value={form.thumbnail_url}
            onChange={(url) => setForm({ ...form, thumbnail_url: url })}
            bucket="news-images"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Judul Artikel</span>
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
              <span className="text-xs font-semibold text-forest">Slug URL</span>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Kategori</span>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Penulis</span>
              <input
                type="text"
                required
                value={form.author_name}
                onChange={(e) =>
                  setForm({ ...form, author_name: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Tanggal Terbit</span>
              <input
                type="date"
                required
                value={form.published_at}
                onChange={(e) =>
                  setForm({ ...form, published_at: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Ringkasan</span>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <RichTextEditor
            label="Isi Berita"
            value={form.content}
            onChange={(content) => setForm({ ...form, content })}
          />

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm({ ...form, is_featured: e.target.checked })
                }
              />
              <span>Jadikan Berita Utama (Lead Editorial)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) =>
                  setForm({ ...form, is_published: e.target.checked })
                }
              />
              <span>Publikasikan sekarang</span>
            </label>
          </div>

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
              {saving ? "Menyimpan..." : "Simpan Berita"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Artikel Berita?"
        description="Berita akan dihapus permanen dari portal publik."
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
