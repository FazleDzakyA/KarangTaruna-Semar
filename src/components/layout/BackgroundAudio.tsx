"use client";

import React, { useEffect, useRef } from "react";

interface BackgroundAudioProps {
  src?: string;
  volume?: number;
}

/**
 * Pemutar audio latar belakang tanpa tampilan UI (tanpa tombol/ikon/box).
 * Mencoba autoplay langsung saat halaman dibuka, dan jika diblokir oleh kebijakan
 * autoplay browser, otomatis memutar pada interaksi pertama pengunjung (klik/sentuh/ketuk).
 */
export function BackgroundAudio({
  src = "/audio/backsound.mp3",
  volume = 0.45,
}: BackgroundAudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    let unlocked = false;

    const removeListeners = () => {
      window.removeEventListener("pointerdown", unlockAndPlay);
      window.removeEventListener("touchstart", unlockAndPlay);
      window.removeEventListener("keydown", unlockAndPlay);
      window.removeEventListener("click", unlockAndPlay);
    };

    const tryPlay = async () => {
      if (!audio || unlocked) return;
      try {
        await audio.play();
        unlocked = true;
        removeListeners();
      } catch {
        // Browser memblokir autoplay bersuara sebelum interaksi pengguna;
        // listener akan memicu pemutaran pada sentuhan/klik pertama.
      }
    };

    const unlockAndPlay = () => {
      void tryPlay();
    };

    void tryPlay();

    window.addEventListener("pointerdown", unlockAndPlay, { passive: true });
    window.addEventListener("touchstart", unlockAndPlay, { passive: true });
    window.addEventListener("keydown", unlockAndPlay, { passive: true });
    window.addEventListener("click", unlockAndPlay, { passive: true });

    return () => {
      removeListeners();
    };
  }, [src, volume]);

  return (
    <audio
      ref={audioRef}
      src={src}
      autoPlay
      loop
      preload="auto"
      playsInline
      className="hidden"
      aria-hidden="true"
    />
  );
}
