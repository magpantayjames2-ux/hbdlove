"use client";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="bg-love fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 px-6 text-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      role="status"
    >
      <motion.span
        className="text-7xl text-white drop-shadow-lg"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      >
        ♥
      </motion.span>
      <p className="font-serif text-xl italic">Preparing your birthday surprise...</p>
    </motion.div>
  );
}
