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

const STEPS = ["welcome", "video", "letter", "slideshow", "wall", "finale"];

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
    if (step !== "video" && step !== "welcome") music.current?.main();
  }, [step]);

  // Stable callbacks so section timers are not restarted by re-renders.
  const go = useCallback((to) => setStep(to), []);
  const next = useCallback((from) => setStep((s) => (s === from ? STEPS[STEPS.indexOf(from) + 1] : s)), []);
  const toLetter = useCallback(() => next("video"), [next]);
  const toSlides = useCallback(() => next("letter"), [next]);
  const toWall = useCallback(() => next("slideshow"), [next]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <LoadingScreen key="loading" />}</AnimatePresence>
      <MusicButton ref={music} />
      {step !== "video" && <Particles />}

      {!loading && (
        <AnimatePresence mode="wait">
          <motion.main
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            {step === "welcome" && <Welcome onOpen={() => { music.current?.startFlower(); go("video"); }} />}
            {step === "video" && <FlowerVideo
                onDone={toLetter}
                onPlay={() => music.current?.resume()}
                onPause={() => music.current?.hold()}
              />}
            {step === "letter" && <Letter onDone={toSlides} />}
            {step === "slideshow" && <Slideshow photos={photos} onDone={toWall} />}
            {step === "wall" && <MemoryWall photos={photos} onDone={() => go("finale")} />}
            {step === "finale" && <Finale onReplay={() => go("welcome")} />}
          </motion.main>
        </AnimatePresence>
      )}
    </MotionConfig>
  );
}
