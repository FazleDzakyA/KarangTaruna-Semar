"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Upload, Link2 } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type StorageBucket =
  | "profile-images"
  | "organization-assets"
  | "news-images"
  | "gallery-images";

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  bucket: StorageBucket;
}

export function ImageUploader({
  label,
  value,
  onChange,
  bucket,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    if (!isSupabaseConfigured()) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          onChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    try {
      setUploading(true);
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      const { data: pub } = supabase.storage.from(bucket).getPublicUrl(fileName);
      onChange(pub.publicUrl);
    } catch {
      setErrorMsg("Gagal mengunggah berkas gambar.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold uppercase tracking-wider text-forest">
        {label}
      </span>

      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="relative h-24 w-32 shrink-0 rounded-xl overflow-hidden border border-gold/35 bg-deep-forest">
          <Image
            src={value || "/images/placeholders/editorial-hero.svg"}
            alt={label}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1 space-y-2.5 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-gold hover:bg-deep-forest transition-colors">
              <Upload className="h-3.5 w-3.5" />
              <span>{uploading ? "Mengunggah..." : "Unggah Gambar"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                disabled={uploading}
              />
            </label>
            <span className="text-[11px] text-charcoal/65">
              Bucket: {bucket}
            </span>
          </div>

          <div className="relative">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-charcoal/50" />
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Atau tempel URL gambar (/images/placeholders/...)"
              className="w-full rounded-xl border border-gold/40 bg-parchment/40 pl-9 pr-3 py-2 text-xs text-charcoal focus:border-forest focus:outline-none"
            />
          </div>

          {errorMsg && <p className="text-xs text-red-700">{errorMsg}</p>}
        </div>
      </div>
    </div>
  );
}
