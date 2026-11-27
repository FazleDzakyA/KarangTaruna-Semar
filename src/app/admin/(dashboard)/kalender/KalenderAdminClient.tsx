"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DataTable, type ColumnDef } from "@/components/admin/DataTable";
import { FormDialog } from "@/components/admin/FormDialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { deleteEventAction, upsertEventAction } from "@/app/actions/admin";
import { formatTanggalIndonesia } from "@/lib/utils";
import type { CalendarEvent, Department } from "@/types/database";

export function KalenderAdminClient({
  events,
  departments,
}: {
  events: CalendarEvent[];
  departments: Department[];
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    event_date: "2026-12-10",
    start_time: "08:00",
    end_time: "11:00",
    location: "",
    organizer: "Karang Taruna SEMAR",
    department_id: "",
    category: "Kegiatan Umum",
    is_highlighted: false,
  });

  const openNew = () => {
    setEditingId(null);
    setErrorMsg(null);
    setForm({
      title: "",
      description: "",
      event_date: "2026-12-10",
      start_time: "08:00",
      end_time: "11:00",
      location: "",
      organizer: "Karang Taruna SEMAR",
      department_id: "",
      category: "Kegiatan Umum",
      is_highlighted: false,
    });
    setDialogOpen(true);
  };

  const openEdit = (e: CalendarEvent) => {
    setEditingId(e.id);
    setErrorMsg(null);
    setForm({
      title: e.title,
      description: e.description,
      event_date: e.event_date,
      start_time: e.start_time,
      end_time: e.end_time || "",
      location: e.location,
      organizer: e.organizer,
      department_id: e.department_id || "",
      category: e.category,
      is_highlighted: e.is_highlighted,
    });
    setDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await upsertEventAction({
        ...(editingId ? { id: editingId } : {}),
        ...form,
        end_time: form.end_time || null,
        department_id: form.department_id || null,
      });
      if (!res.ok) {
        setErrorMsg(res.error || "Gagal menyimpan agenda.");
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
      await deleteEventAction(deleteTarget);
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const columns: ColumnDef<CalendarEvent>[] = [
    {
      key: "title",
      header: "Agenda Kegiatan",
      render: (e) => (
        <div>
          <p className="font-semibold text-forest">{e.title}</p>
          <p className="text-xs text-charcoal/70 line-clamp-1">{e.description}</p>
        </div>
      ),
    },
    {
      key: "when",
      header: "Waktu & Lokasi",
      render: (e) => (
        <div className="text-xs text-charcoal/80">
          <p>{formatTanggalIndonesia(e.event_date)}</p>
          <p className="text-charcoal/65">
            {e.start_time} WIB · {e.location}
          </p>
        </div>
      ),
    },
    {
      key: "org",
      header: "Penyelenggara",
      render: (e) => <StatusBadge label={e.organizer} tone="gold" />,
    },
    {
      key: "actions",
      header: "Aksi",
      render: (e) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openEdit(e)}
            className="p-2 rounded-lg border border-gold/35 text-forest hover:bg-forest hover:text-gold"
            aria-label="Edit agenda"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(e.id)}
            className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-700 hover:text-white"
            aria-label="Hapus agenda"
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
          <span>Tambah Agenda Kegiatan</span>
        </button>
      </div>

      <DataTable
        data={events}
        columns={columns}
        keyExtractor={(e) => e.id}
        searchPlaceholder="Cari agenda atau lokasi..."
        searchFilter={(e, q) =>
          e.title.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
        }
      />

      <FormDialog
        open={dialogOpen}
        title={editingId ? "Edit Agenda Kalender" : "Tambah Agenda Kalender"}
        onClose={() => setDialogOpen(false)}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {errorMsg}
            </p>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-forest">Nama Kegiatan</span>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Tanggal</span>
              <input
                type="date"
                required
                value={form.event_date}
                onChange={(e) =>
                  setForm({ ...form, event_date: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Waktu Mulai</span>
              <input
                type="text"
                required
                value={form.start_time}
                onChange={(e) =>
                  setForm({ ...form, start_time: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Waktu Selesai</span>
              <input
                type="text"
                value={form.end_time}
                onChange={(e) => setForm({ ...form, end_time: e.target.value })}
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <label className="space-y-1">
              <span className="text-xs font-semibold text-forest">Penyelenggara</span>
              <input
                type="text"
                required
                value={form.organizer}
                onChange={(e) =>
                  setForm({ ...form, organizer: e.target.value })
                }
                className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <span className="text-xs font-semibold text-forest">Deskripsi</span>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-xl border border-gold/40 bg-parchment/35 px-3.5 py-2 text-sm"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-forest">
            <input
              type="checkbox"
              checked={form.is_highlighted}
              onChange={(e) =>
                setForm({ ...form, is_highlighted: e.target.checked })
              }
            />
            <span>Sorot sebagai Agenda Utama</span>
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
              {saving ? "Menyimpan..." : "Simpan Agenda"}
            </button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Agenda Kegiatan?"
        description="Agenda ini akan dihapus dari kalender kegiatan."
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
