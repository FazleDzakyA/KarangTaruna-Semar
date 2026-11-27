"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ProgramStatusBadge } from "@/components/content/ProgramCard";
import { deleteProgramAction, upsertProgramAction } from "@/app/actions/admin";
import { formatTanggalIndonesia } from "@/lib/utils";
import type { Department, Program, ProgramStatus } from "@/types/database";

export function ProgramAdminClient({
  programs,
  departments,
  activePeriod,
}: {
  programs: Program[];
  departments: Department[];
  activePeriod: string;
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    department_id: departments[0]?.id || "",
    description: "",
    target_date: "2026-12-15",
    end_date: "",
    location: "",
    status: "direncanakan" as ProgramStatus,
    is_featured: true,
    period: activePeriod,
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    setForm({
      title: "",
      department_id: departments[0]?.id || "",
      description: "",
      target_date: "2026-12-15",
      end_date: "",
      location: "",
      status: "direncanakan",
      is_featured: true,
      period: activePeriod,
    });
    setDialogOpen(true);
  };

  const openEdit = (p: Program) => {
    setEditingId(p.id);
    setErrorMsg(null);
    setForm({
      title: p.title,
      department_id: p.department_id,
      description: p.description,
      target_date: p.target_date,
      end_date: p.end_date || "",
      location: p.location,
      status: p.status,
      is_featured: p.is_featured,
      period: p.period,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertProgramAction({
        ...(editingId ? { id: editingId } : {}),
        ...form,
        end_date: form.end_date || null,
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan program.");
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
      await deleteProgramAction(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnDef<Program>[] = [
    {
      key: "title",
      header: "Nama Program",
      render: (p) => (
        <div>
          <p className="font-semibold text-forest">{p.title}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{p.description}</p>
        </div>
      ),
    },
    {
      key: "dept",
      header: "Bidang",
      render: (p) => (
        <span className="text-xs font-medium text-gold">
          {p.department?.name || "-"}
        </span>
      ),
    },
    {
      key: "date",
      header: "Tanggal & Lokasi",
      render: (p) => (
        <div className="text-xs text-charcoal/80">
          <p>{formatTanggalIndonesia(p.target_date)}</p>
          <p className="text-charcoal/60">{p.location}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (p) => <ProgramStatusBadge status={p.status} />,
    },
    {
      key: "actions",
      header: "Aksi",
      render: (p) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(p)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold"
            aria-label="Edit program"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(p.id)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white"
            aria-label="Hapus program"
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
          <span>Tambah Program Kerja</span>
        </button>
      </div>

      <DataTable
        data={programs}
        columns={columns}
        keyExtractor={(p) => p.id}
        searchPlaceholder="Cari nama program atau lokasi..."
        searchFilter={(p, q) =>
          p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
        }
      />

      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Program Kerja" : "Tambah Program Kerja"}
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Nama Program</span>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">
                Bidang Penanggung Jawab
              </span>
              <select
                value={form.department_id}
                onChange={(e) =>
                  setForm({ ...form, department_id: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Status Program</span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as ProgramStatus })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              >
                <option value="direncanakan">Direncanakan</option>
                <option value="sedang_berjalan">Sedang Berjalan</option>
                <option value="selesai">Selesai</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Tanggal Pelaksanaan</span>
              <input
                type="date"
                required
                value={form.target_date}
                onChange={(e) =>
                  setForm({ ...form, target_date: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Lokasi</span>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Deskripsi Program</span>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
            />
            <span>Tampilkan di Homepage (Program Unggulan)</span>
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
              {saving ? "Menyimpan..." : "Simpan Program"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Program Kerja?"
        description="Program yang dihapus tidak akan tampil lagi di halaman publik."
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
