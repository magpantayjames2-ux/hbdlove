"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { FINAL_LINES } from "@/lib/config";

export default function Finale({ onEnd }) {
  // Gives her time to read, then ends the experience.
  useEffect(() => {
    const t = setTimeout(onEnd, 15000);
    return () => clearTimeout(t);
  }, [onEnd]);

  useEffect(() => {
    const burst = (x, delay) =>
      setTimeout(
        () =>
          confetti({
            particleCount: 90,
            spread: 80,
            origin: { x, y: 0.65 },
            colors: ["#a7d8ff", "#ff6eb4", "#ffd6a5", "#ffffff"],
            disableForReducedMotion: true,
            zIndex: 45,
          }),
        delay
      );
    const timers = [burst(0.5, 600), burst(0.15, 1100), burst(0.85, 1500)];
    return () => { timers.forEach(clearTimeout); confetti.reset(); };
  }, []);

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#ff6eb4_0%,#6b2a63_40%,#1b1238_100%)] px-5 py-20 text-center text-white">
      <motion.div
        className="relative z-30 text-8xl text-rose drop-shadow-[0_0_30px_#ff6eb4]"
        animate={{ scale: [1, 1.2, 1, 1.15, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-hidden
      >
        ♥
      </motion.div>
      <div className="relative z-30 mt-8 max-w-xl space-y-4 font-serif text-xl italic leading-relaxed sm:text-2xl">
        {FINAL_LINES.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 1.4, duration: 1.2 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
