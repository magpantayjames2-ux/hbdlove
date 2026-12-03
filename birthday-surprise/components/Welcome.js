"use client";
import { motion } from "framer-motion";

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 1.1, ease: "easeOut" },
});

export default function Welcome({ onOpen }) {
  return (
    <section className="bg-love flex min-h-dvh items-center justify-center px-5">
      <div className="glass relative z-30 max-w-2xl rounded-[2.5rem] px-6 py-14 text-center sm:px-14">
        <motion.h1 {...rise(0.2)} className="font-script text-6xl leading-tight sm:text-8xl">
          Happy Birthday, <span className="whitespace-nowrap">My Love ❤️</span>
        </motion.h1>
        <motion.p {...rise(0.9)} className="mt-5 font-serif text-lg italic sm:text-2xl">
          I made something special just for you.
        </motion.p>
        <motion.div {...rise(1.5)} className="mt-10">
          <button className="btn" onClick={onOpen}>Open Your Surprise</button>
        </motion.div>
      </div>
    </section>
  );
}
