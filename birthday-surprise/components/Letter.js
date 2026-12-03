"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { LETTER } from "@/lib/config";

export default function Letter({ onDone }) {
  const [pos, setPos] = useState({ line: 0, char: 0 });
  const end = useRef(null);
  const done = pos.line >= LETTER.length;

  useEffect(() => {
    if (done) {
      const t = setTimeout(onDone, 7000);
      return () => clearTimeout(t);
    }
    const chars = Array.from(LETTER[pos.line]);
    const lineEnd = pos.char >= chars.length;
    const t = setTimeout(
      () => setPos(lineEnd ? { line: pos.line + 1, char: 0 } : { ...pos, char: pos.char + 1 }),
      lineEnd ? 700 : 45
    );
    return () => clearTimeout(t);
  }, [pos, done, onDone]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [pos.line, pos.char]);

  return (
    <section className="bg-love flex min-h-dvh items-center justify-center px-4 py-16">
      <article className="glass relative z-30 w-full max-w-xl rounded-3xl p-6 font-serif text-lg leading-relaxed sm:p-10 sm:text-xl">
        {/* Full text for screen readers; the animated copy is decorative. */}
        <div className="sr-only">{LETTER.map((l) => <p key={l}>{l}</p>)}</div>
        <div aria-hidden>
          {LETTER.map((line, i) => {
            const chars = Array.from(line);
            const shown = i < pos.line ? chars.length : i === pos.line ? pos.char : 0;
            return (
              // The hidden remainder reserves space so the card does not jump.
              <p key={line} className="mb-4">
                {chars.slice(0, shown).join("")}
                {i === pos.line && <span className="animate-pulse text-rose">|</span>}
                <span className="invisible">{chars.slice(shown).join("")}</span>
                {i === pos.line && <span ref={end} />}
              </p>
            );
          })}
        </div>
        <motion.div className="mt-6 text-center" animate={{ opacity: done ? 1 : 0.7 }}>
          <button className={done ? "btn" : "cursor-pointer text-sm underline"} onClick={done ? onDone : () => setPos({ line: LETTER.length, char: 0 })}>
            {done ? "See our memories" : "Show the whole letter"}
          </button>
        </motion.div>
      </article>
    </section>
  );
}
