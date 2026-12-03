"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { VIDEO_SRC } from "@/lib/config";

export default function FlowerVideo({ onDone, onPlay, onPause }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    // The timelapse has no sound, so muted autoplay is allowed everywhere.
    video.muted = true;
    video.play().catch(() => {});
    // The file may have failed before React attached its listener.
    if (video.error || video.networkState === 3) setFailed(true);
  }, []);

  return (
    <section className="relative flex h-dvh items-center justify-center bg-black">
      <motion.video
        ref={ref}
        className="h-full w-full object-contain"
        src={VIDEO_SRC}
        controls
        muted
        playsInline
        onPlaying={onPlay}
        onWaiting={onPause}
        onPause={onPause}
        preload="auto"
        onEnded={onDone}
        onError={() => setFailed(true)}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
      />
      <motion.p
        className="pointer-events-none absolute inset-x-4 top-[8dvh] z-30 text-center font-script text-4xl text-white [text-shadow:0_0_24px_#ff6eb4,0_2px_8px_#000] sm:text-6xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1.6 }}
      >
        Every petal was made with love.
      </motion.p>

      <div className="absolute inset-x-0 bottom-24 z-30 flex flex-col items-center gap-3 px-4 text-center">
        {failed && (
          <p className="glass rounded-2xl px-5 py-3 text-sm text-white">
            The video could not be loaded. Check public/video/flower-video.mp4
          </p>
        )}
        <button className="glass cursor-pointer rounded-full px-5 py-2 text-sm text-white" onClick={onDone}>
          Continue →
        </button>
      </div>
    </section>
  );
}
