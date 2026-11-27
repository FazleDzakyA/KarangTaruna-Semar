"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { contactMessageSchema } from "@/lib/validations/schemas";

type ContactFormValues = z.infer<typeof contactMessageSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactMessageSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Gagal mengirim pesan.");
        return;
      }
      setSubmitted(true);
      reset();
    } catch {
      setServerError("Terjadi gangguan jaringan. Silakan coba lagi.");
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-forest text-warm-white border border-gold/40 p-8 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-gold mx-auto" />
        <h3 className="font-serif text-2xl font-semibold">
          Pesan Anda Telah Diterima
        </h3>
        <p className="text-sm text-parchment/85 max-w-md mx-auto">
          Terima kasih telah menghubungi Karang Taruna SEMAR Kelurahan Mangunsari Asri. Pengurus bidang Humas akan menindaklanjuti pesan Anda.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 rounded-xl bg-gold text-deep-forest text-xs font-semibold hover:bg-gold-soft transition-colors"
        >
          Kirim Pesan Lainnya
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl bg-warm-white border border-gold/35 p-6 sm:p-8 space-y-5 shadow-sm"
      noValidate
    >
      <div>
        <h3 className="font-serif text-2xl font-semibold text-forest">
          Kirim Aspirasi atau Surat Kolaborasi
        </h3>
        <p className="text-sm text-charcoal/75 mt-1">
          Isi formulir di bawah ini untuk menyampaikan ide kegiatan, permohonan kerja sama, atau pertanyaan.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Nama Lengkap
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Nama lengkap Anda"
            {...register("name")}
            className="w-full rounded-xl bg-parchment/50 border border-gold/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
          {errors.name && (
            <p className="text-xs text-red-700">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Alamat Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="nama@email.com"
            {...register("email")}
            className="w-full rounded-xl bg-parchment/50 border border-gold/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
          {errors.email && (
            <p className="text-xs text-red-700">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold uppercase tracking-wider text-forest"
        >
          Subjek / Perihal
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Contoh: Usulan Kerja Bakti / Kolaborasi Acara"
          {...register("subject")}
          className="w-full rounded-xl bg-parchment/50 border border-gold/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
        />
        {errors.subject && (
          <p className="text-xs text-red-700">{errors.subject.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-forest"
        >
          Isi Pesan
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tuliskan pesan, aspirasi, atau detail kolaborasi Anda..."
          {...register("message")}
          className="w-full rounded-xl bg-parchment/50 border border-gold/40 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-forest"
        />
        {errors.message && (
          <p className="text-xs text-red-700">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest text-gold font-semibold text-sm hover:bg-deep-forest disabled:opacity-60 transition-colors"
      >
        <Send className="h-4 w-4" />
        <span>{isSubmitting ? "Mengirim..." : "Kirim Pesan"}</span>
      </button>
    </form>
  );
}
