"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  deleteDepartmentAction,
  upsertDepartmentAction,
} from "@/app/actions/admin";
import { slugify } from "@/lib/utils";
import type { Department } from "@/types/database";

export function BidangAdminClient({
  departments,
}: {
  departments: Department[];
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Department | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    short_description: "",
    description: "",
    dutiesText: "",
    achievementsText: "",
    icon_name: "Users",
    sort_order: 1,
    is_active: true,
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    setForm({
      name: "",
      slug: "",
      short_description: "",
      description: "",
      dutiesText: "",
      achievementsText: "",
      icon_name: "HeartHandshake",
      sort_order: departments.length + 1,
      is_active: true,
    });
    setDialogOpen(true);
  };

  const openEdit = (dept: Department) => {
    setEditingId(dept.id);
    setErrorMsg(null);
    setForm({
      name: dept.name,
      slug: dept.slug,
      short_description: dept.short_description,
      description: dept.description,
      dutiesText: dept.duties.join("\n"),
      achievementsText: dept.achievements.join("\n"),
      icon_name: dept.icon_name,
      sort_order: dept.sort_order,
      is_active: dept.is_active,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertDepartmentAction({
        ...(editingId ? { id: editingId } : {}),
        name: form.name.trim(),
        slug: (form.slug || slugify(form.name)).trim(),
        short_description: form.short_description,
        description: form.description,
        duties: form.dutiesText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        achievements: form.achievementsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        icon_name: form.icon_name,
        sort_order: Number(form.sort_order),
        is_active: form.is_active,
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan bidang.");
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
      const res = await deleteDepartmentAction(deleteTarget.id);
      if (!res.ok && res.error) {
        setErrorMsg(res.error);
      }
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnDef<Department>[] = [
    {
      key: "order",
      header: "#",
      render: (d) => <span className="font-semibold text-gold">{d.sort_order}</span>,
    },
    {
      key: "name",
      header: "Nama Bidang",
      render: (d) => (
        <div>
          <p className="font-semibold text-forest">{d.name}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{d.short_description}</p>
        </div>
      ),
    },
    {
      key: "duties",
      header: "Tugas & Pencapaian",
      render: (d) => (
        <span className="text-xs text-charcoal/80">
          {d.duties.length} tugas · {d.achievements.length} pencapaian
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (d) => (
        <StatusBadge
          label={d.is_active ? "Aktif" : "Arsip"}
          tone={d.is_active ? "forest" : "muted"}
        />
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      render: (d) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(d)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold transition-colors"
            aria-label={`Edit ${d.name}`}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(d)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white transition-colors"
            aria-label={`Hapus ${d.name}`}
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
          <span>Tambah Bidang</span>
        </button>
      </div>

      <DataTable
        data={departments}
        columns={columns}
        keyExtractor={(d) => d.id}
        searchPlaceholder="Cari bidang organisasi..."
        searchFilter={(d, q) => d.name.toLowerCase().includes(q)}
      />

      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Bidang Organisasi" : "Tambah Bidang Baru"}
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Nama Bidang</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Ikon</span>
              <select
                value={form.icon_name}
                onChange={(e) => setForm({ ...form, icon_name: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="HeartHandshake">HeartHandshake (Sosial)</option>
                <option value="Sparkles">Sparkles (Seni, Olahraga & Kerohanian)</option>
                <option value="Megaphone">Megaphone (Humas)</option>
                <option value="Wrench">Wrench (Perkab)</option>
                <option value="Store">Store (Ekonomi Kreatif)</option>
                <option value="Camera">Camera (Media Komunikasi)</option>
                <option value="Users">Users (Umum)</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Urutan Tampil</span>
              <input
                type="number"
                min={1}
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Ringkasan Kartu</span>
            <input
              type="text"
              required
              value={form.short_description}
              onChange={(e) =>
                setForm({ ...form, short_description: e.target.value })
              }
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Deskripsi Lengkap</span>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">
              Tugas & Tanggung Jawab (Satu per baris)
            </span>
            <textarea
              rows={3}
              required
              value={form.dutiesText}
              onChange={(e) => setForm({ ...form, dutiesText: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">
              Pencapaian Bidang (Satu per baris)
            </span>
            <textarea
              rows={2}
              value={form.achievementsText}
              onChange={(e) =>
                setForm({ ...form, achievementsText: e.target.value })
              }
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
            />
            <span>Aktifkan dan tampilkan di halaman publik</span>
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
              {saving ? "Menyimpan..." : "Simpan Bidang"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Hapus Bidang "${deleteTarget?.name ?? ""}"?`}
        description="Bidang beserta program kerja yang terhubung dengannya akan dihapus permanen. Lanjutkan?"
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
