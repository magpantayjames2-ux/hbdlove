"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import Welcome from "./Welcome";
import FlowerVideo from "./FlowerVideo";
import Letter from "./Letter";
import Slideshow from "./Slideshow";
import MemoryWall from "./MemoryWall";
import Finale from "./Finale";
import MusicButton from "./MusicButton";
import Particles from "./Particles";
import TheEnd from "./TheEnd";
import { FLOWER_MUSIC_SRC, MUSIC_SRC } from "@/lib/config";

const STEPS = ["welcome", "video", "letter", "slideshow", "wall", "finale", "end"];

export default function Experience({ photos }) {
  const [step, setStep] = useState("welcome");
  const [loading, setLoading] = useState(true);
  const music = useRef(null);

  useEffect(() => {
    let alive = true;
    const minimum = new Promise((r) => setTimeout(r, 2200));
    Promise.all([minimum, document.fonts.ready]).then(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    music.current?.stop(); // each section starts its own music
  }, [step]);

  // Stable callbacks so section timers are not restarted by re-renders.
  const go = useCallback((to) => setStep(to), []);
  const next = useCallback((from) => setStep((s) => (s === from ? STEPS[STEPS.indexOf(from) + 1] : s)), []);
  const toLetter = useCallback(() => next("video"), [next]);
  const toSlides = useCallback(() => next("letter"), [next]);
  const toWall = useCallback(() => next("slideshow"), [next]);

  const slideMusic = useCallback((on) => {
    if (on) music.current?.play(MUSIC_SRC);
    else music.current?.stop();
  }, []);
  const toEnd = useCallback(() => next("finale"), [next]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <LoadingScreen key="loading" />}</AnimatePresence>
      <MusicButton ref={music} visible={step === "video" || step === "slideshow"} />
      {step !== "video" && step !== "end" && <Particles />}

      {!loading && (
        <AnimatePresence mode="wait">
          <motion.main
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            {step === "welcome" && <Welcome onOpen={() => { music.current?.unlock(); go("video"); }} />}
            {step === "video" && <FlowerVideo
                onDone={toLetter}
                onPlay={() => music.current?.play(FLOWER_MUSIC_SRC)}
                onPause={() => music.current?.stop()}
              />}
            {step === "letter" && <Letter onDone={toSlides} />}
            {step === "slideshow" && <Slideshow photos={photos} onDone={toWall} onMusic={slideMusic} />}
            {step === "wall" && <MemoryWall photos={photos} onDone={() => go("finale")} />}
            {step === "finale" && <Finale onEnd={toEnd} />}
            {step === "end" && <TheEnd />}
          </motion.main>
        </AnimatePresence>
      )}
    </MotionConfig>
  );
}
