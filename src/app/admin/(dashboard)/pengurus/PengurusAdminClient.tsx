"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, GitBranch } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  deleteMemberAction,
  deletePositionAction,
  updatePositionHierarchyAction,
  upsertMemberAction,
  upsertPositionAction,
} from "@/app/actions/admin";
import type {
  Department,
  MemberAssignment,
  Position,
  PositionCategory,
} from "@/types/database";

interface Props {
  assignments: MemberAssignment[];
  positions: Position[];
  departments: Department[];
  activePeriod: string;
}

export function PengurusAdminClient({
  assignments,
  positions,
  departments,
  activePeriod,
}: Props) {
  // Member Dialog State
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // Position (Struktur) Dialog State
  const [posDialogOpen, setPosDialogOpen] = useState(false);
  const [editingPosId, setEditingPosId] = useState<string | null>(null);
  const [deletePosTarget, setDeletePosTarget] = useState<Position | null>(null);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [posErrorMsg, setPosErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    full_name: "",
    nickname: "",
    photo_url: "/images/placeholders/avatar-semar.svg",
    bio: "",
    phone: "",
    whatsapp: "",
    instagram_url: "",
    tiktok_url: "",
    email: "",
    status: "aktif" as "aktif" | "nonaktif",
    joined_period: activePeriod,
    position_id: positions[0]?.id || "",
    department_id: positions[0]?.department_id || "",
    is_coordinator: false,
  });

  const [posForm, setPosForm] = useState({
    title: "",
    category: "bidang" as PositionCategory,
    department_id: "",
    parent_position_id: "",
    sort_order: positions.length + 1,
    description: "",
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    const defaultPos = positions[0];
    setForm({
      full_name: "",
      nickname: "",
      photo_url: "/images/placeholders/avatar-semar.svg",
      bio: "",
      phone: "",
      whatsapp: "",
      instagram_url: "",
      tiktok_url: "",
      email: "",
      status: "aktif",
      joined_period: activePeriod,
      position_id: defaultPos?.id || "",
      department_id: defaultPos?.department_id || "",
      is_coordinator: false,
    });
    setDialogOpen(true);
  };

  const openEdit = (row: MemberAssignment) => {
    if (!row.member) return;
    setEditingId(row.member.id);
    setErrorMsg(null);
    setForm({
      full_name: row.member.full_name,
      nickname: row.member.nickname || "",
      photo_url: row.member.photo_url || "/images/placeholders/avatar-semar.svg",
      bio: row.member.bio,
      phone: row.member.phone || "",
      whatsapp: row.member.whatsapp || "",
      instagram_url: row.member.instagram_url || "",
      tiktok_url: row.member.tiktok_url || "",
      email: row.member.email || "",
      status: row.member.status,
      joined_period: row.member.joined_period,
      position_id: row.position_id,
      department_id: row.department_id || "",
      is_coordinator: row.is_coordinator,
    });
    setDialogOpen(true);
  };

  const openNewPosition = () => {
    setEditingPosId(null);
    setPosErrorMsg(null);
    setPosForm({
      title: "",
      category: "bidang",
      department_id: "",
      parent_position_id: positions[0]?.id || "",
      sort_order: positions.length + 1,
      description: "",
    });
    setPosDialogOpen(true);
  };

  const openEditPosition = (pos: Position) => {
    setEditingPosId(pos.id);
    setPosErrorMsg(null);
    setPosForm({
      title: pos.title,
      category: pos.category,
      department_id: pos.department_id || "",
      parent_position_id: pos.parent_position_id || "",
      sort_order: pos.sort_order,
      description: pos.description || "",
    });
    setPosDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertMemberAction({
        ...(editingId ? { id: editingId } : {}),
        ...form,
        whatsapp: form.whatsapp.trim() || null,
        instagram_url: form.instagram_url.trim() || null,
        tiktok_url: form.tiktok_url.trim() || null,
        department_id: form.department_id || null,
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan pengurus.");
        return;
      }
      setDialogOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleSavePosition = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setPosErrorMsg(null);
    try {
      const res = await upsertPositionAction({
        ...(editingPosId ? { id: editingPosId } : {}),
        ...posForm,
        department_id: posForm.department_id || null,
        parent_position_id: posForm.parent_position_id || null,
      });
      if (!res.ok) {
        setPosErrorMsg(res.error || "Gagal menyimpan jabatan struktur.");
        return;
      }
      setPosDialogOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await deleteMemberAction(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePosition = async () => {
    if (!deletePosTarget) return;
    setSaving(true);
    try {
      await deletePositionAction(deletePosTarget.id);
      setDeletePosTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const handleParentChange = async (posId: string, parentId: string) => {
    await updatePositionHierarchyAction(posId, parentId || null);
  };

  const columns: ColumnDef<MemberAssignment>[] = [
    {
      key: "name",
      header: "Nama Pengurus",
      render: (row) => (
        <div>
          <p className="font-semibold text-forest">{row.member?.full_name}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{row.member?.bio}</p>
        </div>
      ),
    },
    {
      key: "position",
      header: "Jabatan & Bidang",
      render: (row) => (
        <div className="space-y-1">
          <p className="font-medium text-charcoal">{row.position?.title}</p>
          {row.department && (
            <p className="text-xs text-gold font-medium">{row.department.name}</p>
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <StatusBadge
          label={row.member?.status === "aktif" ? "Aktif" : "Nonaktif"}
          tone={row.member?.status === "aktif" ? "forest" : "muted"}
        />
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(row)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold transition-colors"
            aria-label="Edit pengurus"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => row.member && setDeleteTarget(row.member.id)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white transition-colors"
            aria-label="Hapus pengurus"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={openNewPosition}
          className="inline-flex items-center gap-2 rounded-xl border border-forest px-4 py-2.5 text-sm font-semibold text-forest hover:bg-forest hover:text-gold transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Jabatan Struktur</span>
        </button>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-gold hover:bg-deep-forest transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Pengurus</span>
        </button>
      </div>

      <DataTable
        data={assignments}
        columns={columns}
        keyExtractor={(row) => row.id}
        searchPlaceholder="Cari nama atau jabatan pengurus..."
        searchFilter={(row, q) =>
          (row.member?.full_name.toLowerCase().includes(q) ?? false) ||
          (row.position?.title.toLowerCase().includes(q) ?? false)
        }
      />

      {/* Pengaturan Struktur Jabatan & Hubungan Koordinasi */}
      <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <GitBranch className="h-5 w-5 text-gold" />
            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                Struktur Jabatan & Garis Koordinasi ({positions.length} Jabatan)
              </h2>
              <p className="text-xs text-charcoal/70">
                Tambah, edit, hapus jabatan struktur, atau atur garis koordinasi antarjabatan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openNewPosition}
            className="inline-flex items-center gap-1.5 rounded-xl bg-parchment border border-gold/40 px-3.5 py-2 text-xs font-semibold text-forest hover:bg-forest hover:text-gold transition-colors self-start"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Jabatan Baru</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {positions.map((pos) => (
            <div
              key={pos.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-parchment/40 border border-gold/25 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-forest truncate">{pos.title}</p>
                <p className="text-[11px] uppercase tracking-wider text-charcoal/65">
                  {pos.category === "pengurus_inti" ? "Pengurus Inti" : "Bidang"} · Urutan {pos.sort_order}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={pos.parent_position_id || ""}
                  onChange={(e) => handleParentChange(pos.id, e.target.value)}
                  aria-label={`Koordinasi untuk ${pos.title}`}
                  className="rounded-lg border border-gold/40 bg-warm-white px-2.5 py-1.5 text-xs text-forest max-w-[175px]"
                >
                  <option value="">Puncak (Tanpa Atasan)</option>
                  {positions
                    .filter((p) => p.id !== pos.id)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        Di bawah: {p.title}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  onClick={() => openEditPosition(pos)}
                  className="p-1.5 rounded-lg border border-gold/35 bg-warm-white text-forest hover:bg-forest hover:text-gold transition-colors"
                  aria-label={`Edit jabatan ${pos.title}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeletePosTarget(pos)}
                  className="p-1.5 rounded-lg border border-red-200 bg-warm-white text-red-700 hover:bg-red-700 hover:text-white transition-colors"
                  aria-label={`Hapus jabatan ${pos.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Tambah/Edit Pengurus */}
      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Pengurus" : "Tambah Pengurus Baru"}
        subtitle="Data ini akan tampil pada halaman Struktur Organisasi dan Bidang."
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <ImageUploader
            label="Foto Pengurus"
            value={form.photo_url}
            onChange={(url) => setForm({ ...form, photo_url: url })}
            bucket="profile-images"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Nama Lengkap</span>
              <input
                type="text"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Periode</span>
              <input
                type="text"
                required
                value={form.joined_period}
                onChange={(e) => setForm({ ...form, joined_period: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Jabatan</span>
              <select
                value={form.position_id}
                onChange={(e) => {
                  const nextPos = positions.find((p) => p.id === e.target.value);
                  setForm({
                    ...form,
                    position_id: e.target.value,
                    department_id: nextPos?.department_id ?? form.department_id,
                  });
                }}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                {positions.map((pos) => (
                  <option key={pos.id} value={pos.id}>
                    {pos.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Bidang (Opsional)</span>
              <select
                value={form.department_id}
                onChange={(e) => setForm({ ...form, department_id: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="">Pengurus Inti / Non-Bidang</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Deskripsi Singkat</span>
            <textarea
              rows={3}
              required
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">No. WhatsApp</span>
              <input
                type="text"
                placeholder="0812xxxx (kosongkan jika tidak ada)"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3 py-2 text-xs"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Instagram</span>
              <input
                type="text"
                placeholder="@username atau URL IG"
                value={form.instagram_url}
                onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3 py-2 text-xs"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">TikTok (Opsional)</span>
              <input
                type="text"
                placeholder="@username atau URL TikTok"
                value={form.tiktok_url}
                onChange={(e) => setForm({ ...form, tiktok_url: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3 py-2 text-xs"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
              <input
                type="checkbox"
                checked={form.is_coordinator}
                onChange={(e) => setForm({ ...form, is_coordinator: e.target.checked })}
              />
              <span>Tandai sebagai Koordinator</span>
            </label>

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as "aktif" | "nonaktif" })
              }
              className="rounded-xl border border-gold/40 bg-parchment/35 px-3 py-1.5 text-xs font-semibold text-forest"
            >
              <option value="aktif">Status: Aktif</option>
              <option value="nonaktif">Status: Nonaktif</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">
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
              {saving ? "Menyimpan..." : "Simpan Pengurus"}
            </button>
          </div>
        </form>
      </FormDialog>

      {/* Modal Tambah/Edit Jabatan Struktur */}
      <FormDialog
        open={posDialogOpen}
        title={editingPosId ? "Edit Jabatan Struktur" : "Tambah Jabatan Struktur"}
        subtitle="Atur posisi pada bagan Struktur Organisasi."
        onClose={() => setPosDialogOpen(false)}
      >
        <form onSubmit={handleSavePosition} className="space-y-4">
          {posErrorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {posErrorMsg}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Nama Jabatan</span>
              <input
                type="text"
                required
                placeholder="Contoh: Koordinator Media Komunikasi"
                value={posForm.title}
                onChange={(e) => setPosForm({ ...posForm, title: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Kategori</span>
              <select
                value={posForm.category}
                onChange={(e) =>
                  setPosForm({
                    ...posForm,
                    category: e.target.value as PositionCategory,
                  })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="pengurus_inti">Pengurus Inti</option>
                <option value="bidang">Bidang Organisasi</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Bidang Terkait</span>
              <select
                value={posForm.department_id}
                onChange={(e) =>
                  setPosForm({ ...posForm, department_id: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="">Non-Bidang</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Atasan Koordinasi</span>
              <select
                value={posForm.parent_position_id}
                onChange={(e) =>
                  setPosForm({ ...posForm, parent_position_id: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="">Puncak (Tanpa Atasan)</option>
                {positions
                  .filter((p) => p.id !== editingPosId)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Urutan</span>
              <input
                type="number"
                min={1}
                value={posForm.sort_order}
                onChange={(e) =>
                  setPosForm({ ...posForm, sort_order: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Tugas Jabatan</span>
            <textarea
              rows={2}
              value={posForm.description}
              onChange={(e) =>
                setPosForm({ ...posForm, description: e.target.value })
              }
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPosDialogOpen(false)}
              className="px-4 py-2 rounded-xl border border-gold/40 text-xs font-semibold text-forest"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-forest text-gold text-xs font-semibold hover:bg-deep-forest disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Jabatan"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Data Pengurus?"
        description="Data pengurus dan penugasannya akan dihapus permanen."
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deletePosTarget)}
        title={`Hapus Jabatan "${deletePosTarget?.title ?? ""}"?`}
        description="Jabatan struktur beserta penugasan anggota pada jabatan tersebut akan dihapus."
        loading={saving}
        onConfirm={handleDeletePosition}
        onCancel={() => setDeletePosTarget(null)}
      />
    </div>
  );
}
