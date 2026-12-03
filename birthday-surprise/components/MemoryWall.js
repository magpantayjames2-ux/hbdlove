"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function MemoryWall({ photos, onDone }) {
  const [open, setOpen] = useState(null);
  const step = useCallback(
    (d) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length)),
    [photos.length]
  );
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, step]);

  return (
    <section className="bg-love min-h-dvh px-3 py-20 sm:px-8">
      <h2 className="relative z-30 mb-10 text-center font-script text-6xl sm:text-7xl">Our Memory Wall</h2>
      <div className="relative z-30 mx-auto max-w-6xl columns-2 gap-3 md:columns-3 lg:columns-4">
        {photos.map((src, i) => (
          <motion.button
            key={src}
            onClick={() => setOpen(i)}
            aria-label={`Open memory ${i + 1}`}
            className="glass mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl p-1.5 transition-shadow duration-300 hover:shadow-[0_0_35px_#ff6eb4] focus-visible:shadow-[0_0_35px_#ff6eb4]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            viewport={{ once: true }}
          >
            <Image
              src={src}
              alt={`Memory ${i + 1}`}
              width={600}
              height={800}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="h-auto min-h-24 w-full rounded-xl"
              style={{ height: "auto" }}
            />
          </motion.button>
        ))}
      </div>

      <div className="relative z-30 mt-12 text-center">
        <button className="btn" onClick={onDone}>One last message ❤️</button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Memory ${open + 1}`}
            className="fixed inset-0 z-40 bg-plum/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={open}
              className="absolute inset-x-3 inset-y-20 touch-pan-y"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && step(info.offset.x < 0 ? 1 : -1)}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={photos[open]} alt={`Memory ${open + 1}`} fill sizes="100vw" draggable={false} className="object-contain" />
            </motion.div>
            <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3 text-white" onClick={(e) => e.stopPropagation()}>
              <button className="glass cursor-pointer rounded-full px-5 py-2" onClick={() => step(-1)}>‹ Prev</button>
              <button autoFocus className="glass cursor-pointer rounded-full px-5 py-2" onClick={() => setOpen(null)}>Close</button>
              <button className="glass cursor-pointer rounded-full px-5 py-2" onClick={() => step(1)}>Next ›</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
