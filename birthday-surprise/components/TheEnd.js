"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function TheEnd() {
  useEffect(() => {
    // Lock the site again, then try to close the tab (most browsers refuse).
    fetch("/api/unlock", { method: "DELETE" }).finally(() => window.close());
  }, []);

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center bg-[#1b1238] px-6 text-center text-white">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
        <p className="font-script text-7xl">The End ❤️</p>
        <p className="mt-6 font-serif italic">You may now close this page.</p>
      </motion.div>
    </section>
  );
}
