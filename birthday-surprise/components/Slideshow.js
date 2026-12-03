"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SLIDE_MS } from "@/lib/config";

export default function Slideshow({ photos, onDone, onMusic }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(() => new Set());

  // The 2 seconds start once the photo has loaded, so slow data never skips one.
  const ready = loaded.has(i);
  const markReady = (n) => setLoaded((s) => (s.has(n) ? s : new Set(s).add(n)));

  // The song plays only while the photos are playing.
  useEffect(() => {
    onMusic(photos.length > 0 && !paused);
    return () => onMusic(false);
  }, [paused, photos.length, onMusic]);

  useEffect(() => {
    if (!photos.length || paused) return;
    const t = setTimeout(
      () => (i + 1 < photos.length ? setI(i + 1) : onDone()),
      ready ? SLIDE_MS : 8000
    );
    return () => clearTimeout(t);
  }, [i, ready, paused, photos.length, onDone]);

  if (!photos.length) {
    return (
      <section className="bg-love flex h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="font-serif text-xl">Add your photos to public/photos to see them here.</p>
        <button className="btn" onClick={onDone}>Continue</button>
      </section>
    );
  }

  return (
    <section className="relative h-dvh overflow-hidden bg-plum">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Blurred copy fills the screen so the real photo is never cropped. */}
          <Image src={photos[i]} alt="" fill sizes="25vw" className="scale-110 object-cover opacity-60 blur-2xl" />
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: 1.08 }}
            transition={{ duration: SLIDE_MS / 1000 + 0.8, ease: "linear" }}
          >
            <Image
              src={photos[i]}
              alt={`Memory ${i + 1}`}
              fill
              sizes="100vw"
              loading="eager"
              className="object-contain"
              onLoad={() => markReady(i)}
              onError={() => markReady(i)}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Preload the next two photos. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0">
        {photos.slice(i + 1, i + 3).map((src) => (
          <Image key={src} src={src} alt="" fill sizes="100vw" loading="eager" className="object-contain" />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(255_214_165/0.3),transparent_45%),radial-gradient(circle_at_85%_90%,rgb(255_110_180/0.3),transparent_45%)]" />

      <div className="absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-3">
        <p className="glass rounded-full px-5 py-2 font-serif text-white">
          Memory {i + 1} of {photos.length}
        </p>
        <div className="flex gap-3 text-sm text-white">
          <button className="glass cursor-pointer rounded-full px-4 py-2" onClick={() => setPaused(!paused)}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button className="glass cursor-pointer rounded-full px-4 py-2" onClick={onDone}>
            Skip to gallery
          </button>
        </div>
      </div>
    </section>
  );
}
