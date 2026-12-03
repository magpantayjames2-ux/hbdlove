"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Particles from "@/components/Particles";

export default function Unlock() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const change = async (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setPin(value);
    if (value.length) setError(false);
    if (value.length < 6) return;
    setBusy(true);
    const res = await fetch("/api/unlock", { method: "POST", body: JSON.stringify({ pin: value }) }).catch(() => null);
    if (res?.ok) return window.location.assign("/");
    setError(true);
    setPin("");
    setBusy(false);
  };

  return (
    <main className="bg-love flex min-h-dvh items-center justify-center px-5">
      <Particles />
      <motion.div
        className="glass relative z-30 w-full max-w-sm rounded-[2rem] px-6 py-12 text-center"
        animate={error ? { x: [0, -12, 12, -8, 8, 0] } : { x: 0 }}
      >
        <p className="text-6xl text-rose" aria-hidden>♥</p>
        <label htmlFor="pin" className="mt-4 block font-serif text-2xl italic">Input 6 pin password</label>
        <div className="relative mt-8">
          <div className="flex justify-center gap-3" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={`h-4 w-4 rounded-full border-2 border-plum ${i < pin.length ? "bg-plum" : ""}`} />
            ))}
          </div>
          {/* Invisible input on top of the dots opens the number keypad. */}
          <input
            id="pin"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            value={pin}
            onChange={change}
            disabled={busy}
            className="absolute -inset-y-4 inset-x-0 w-full cursor-pointer opacity-0"
          />
        </div>
        <p className="mt-6 h-5 text-sm font-semibold" role="alert">
          {error ? "Wrong password, try again." : busy ? "Opening..." : "Tap the circles to type"}
        </p>
      </motion.div>
    </main>
  );
}
