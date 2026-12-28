"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { VIDEO_SRC } from "@/lib/config";

// Birthday greeting video (with its own sound). No background music here.
export default function FlowerVideo({ onDone }) {
  const ref = useRef(null);
  const [silent, setSilent] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    // She just tapped "Open Your Surprise", so sound is normally allowed.
    // If the browser refuses, play muted and offer a "Tap for sound" button.
    video.play().catch(() => {
      video.muted = true;
      setSilent(true);
      video.play().catch(() => {});
    });
    if (video.error || video.networkState === 3) setFailed(true);
  }, []);

  return (
    <section className="relative flex h-dvh items-center justify-center bg-black">
      <motion.video
        ref={ref}
        className="h-full w-full object-contain"
        src={VIDEO_SRC}
        controls
        playsInline
        preload="auto"
        onEnded={onDone}
        onError={() => setFailed(true)}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
      />
      {/* Shown briefly, then fades so it never covers faces. */}
      <motion.p
        className="pointer-events-none absolute inset-x-4 top-[6dvh] z-30 text-center font-script text-4xl text-white [text-shadow:0_0_24px_#ff6eb4,0_2px_8px_#000] sm:text-6xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: [0, 1, 1, 0], y: 0 }}
        transition={{ delay: 1, duration: 6, times: [0, 0.25, 0.8, 1] }}
      >
        A birthday greeting, just for you ❤️
      </motion.p>

      <div className="absolute inset-x-0 bottom-24 z-30 flex flex-col items-center gap-3 px-4 text-center">
        {failed && (
          <p className="glass rounded-2xl px-5 py-3 text-sm text-white">
            The video could not be loaded. Check public/video/flower-video.mp4
          </p>
        )}
        {silent && !failed && (
          <button
            className="btn"
            onClick={() => { ref.current.muted = false; setSilent(false); ref.current.play(); }}
          >
            Tap for sound
          </button>
        )}
      </div>
    </section>
  );
}
