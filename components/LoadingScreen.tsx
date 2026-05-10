"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let pct = 0;
    const tick = () => {
      // Eases towards 95% and pauses there until window load fires.
      pct += (95 - pct) * 0.04 + 0.4;
      if (pct > 95) pct = 95;
      setProgress(Math.min(95, Math.round(pct)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      cancelAnimationFrame(raf);
      setProgress(100);
      window.setTimeout(() => setDone(true), 350);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      // Hard cap at 2.5s in case `load` is delayed.
      const t = window.setTimeout(finish, 2500);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("load", finish);
        window.clearTimeout(t);
      };
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-navy"
          aria-busy="true"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative flex h-20 w-20 items-center justify-center"
            >
              <motion.span
                className="absolute inset-0 rounded-full border border-accent/30"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 4,
                  ease: "linear",
                  repeat: Infinity,
                }}
              />
              <motion.span
                className="absolute inset-2 rounded-full border border-accent/60 border-t-transparent"
                animate={{ rotate: -360 }}
                transition={{
                  duration: 1.4,
                  ease: "linear",
                  repeat: Infinity,
                }}
              />
              <span className="font-display text-2xl font-semibold text-gradient">
                TS
              </span>
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <div className="h-px w-40 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent via-accent-300 to-glow-purple"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <span className="font-mono text-xs text-ink-dim tabular-nums">
                {progress.toString().padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
