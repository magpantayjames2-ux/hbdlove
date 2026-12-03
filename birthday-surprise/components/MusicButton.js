"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { FLOWER_MUSIC_SRC } from "@/lib/config";

// One audio element for both songs: phones only need it unlocked by one tap.
const MusicButton = forwardRef(function MusicButton({ visible }, ref) {
  const audio = useRef(null);
  const src = useRef(FLOWER_MUSIC_SRC);
  const active = useRef(false); // is the video or slideshow playing?
  const muted = useRef(false);
  const [off, setOff] = useState(false);

  const run = () => {
    if (!active.current || muted.current) return;
    audio.current.play().catch((e) => {
      if (e.name !== "NotAllowedError") return;
      muted.current = true;
      setOff(true);
    });
  };

  useImperativeHandle(ref, () => ({
    // Call from a tap. Nothing is heard until the video starts.
    unlock: () => {
      audio.current.play().catch(() => {});
      audio.current.pause();
    },
    play: (next) => {
      active.current = true;
      if (src.current !== next) {
        src.current = next;
        audio.current.src = next;
      }
      run();
    },
    stop: () => {
      active.current = false;
      audio.current.pause();
    },
  }));

  const toggle = () => {
    muted.current = !off;
    setOff(!off);
    if (muted.current) audio.current.pause();
    else run();
  };

  return (
    <>
      <audio ref={audio} src={FLOWER_MUSIC_SRC} loop preload="auto" />
      {visible && (
        <button
          className="glass fixed right-3 top-3 z-[45] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold"
          onClick={toggle}
        >
          {off ? "♫ Play Music" : "❚❚ Pause Music"}
        </button>
      )}
    </>
  );
});

export default MusicButton;
