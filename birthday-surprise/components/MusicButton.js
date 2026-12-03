"use client";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { FLOWER_MUSIC_SRC, MUSIC_SRC } from "@/lib/config";

// One audio element for both songs: phones only need it unlocked by one tap.
const MusicButton = forwardRef(function MusicButton(_, ref) {
  const audio = useRef(null);
  const src = useRef(MUSIC_SRC);
  const wanted = useRef(false);
  const [playing, setPlaying] = useState(false);

  const run = () => {
    if (wanted.current) audio.current.play().catch((e) => {
      if (e.name === "NotAllowedError") { wanted.current = false; setPlaying(false); }
    });
  };
  const use = (next) => {
    if (src.current !== next) {
      src.current = next;
      audio.current.src = next;
    }
    run();
  };
  const turn = (on) => {
    wanted.current = on;
    setPlaying(on);
    if (on) run();
    else audio.current.pause();
  };

  useImperativeHandle(ref, () => ({
    // Call directly from a tap.
    startFlower: () => { wanted.current = true; setPlaying(true); use(FLOWER_MUSIC_SRC); },
    main: () => use(MUSIC_SRC),
    hold: () => audio.current.pause(),
    resume: run,
  }));

  return (
    <>
      <audio ref={audio} src={MUSIC_SRC} loop preload="auto" />
      <button
        className="glass fixed right-3 top-3 z-[45] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold"
        onClick={() => turn(!playing)}
        aria-pressed={playing}
      >
        {playing ? "❚❚ Pause Music" : "♫ Play Music"}
      </button>
    </>
  );
});

export default MusicButton;
