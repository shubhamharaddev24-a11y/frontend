import React, { useEffect, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";

const EASE_LUXURY = [0.76, 0, 0.24, 1];

const BrandCurtainReveal = ({ disabled = false }) => {
  const reduceMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (disabled || reduceMotion) {
      return undefined;
    }

    const openTimer = setTimeout(() => {
      setIsOpening(true);
    }, 620);

    const finishTimer = setTimeout(() => {
      setIsDone(true);
    }, 1420);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
    };
  }, [disabled, reduceMotion]);

  if (disabled || reduceMotion || isDone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] overflow-hidden select-none ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Left Split Window Panel */}
      <Motion.div
        initial={{ x: "0%" }}
        animate={isOpening ? { x: "-102%" } : { x: "0%" }}
        transition={{ duration: 0.76, ease: EASE_LUXURY }}
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#090B09] border-r border-[#76B900]/30 shadow-[12px_0_40px_rgba(0,0,0,0.85)] will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 50%, rgba(118, 185, 0, 0.08) 0%, rgba(9, 11, 9, 0.98) 65%)",
        }}
      />

      {/* Right Split Window Panel */}
      <Motion.div
        initial={{ x: "0%" }}
        animate={isOpening ? { x: "102%" } : { x: "0%" }}
        transition={{ duration: 0.76, ease: EASE_LUXURY }}
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#090B09] border-l border-[#76B900]/30 shadow-[-12px_0_40px_rgba(0,0,0,0.85)] will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 50%, rgba(118, 185, 0, 0.08) 0%, rgba(9, 11, 9, 0.98) 65%)",
        }}
      />

      {/* Centered Brand Wordmark & Ambient Glow */}
      <Motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={
          isOpening
            ? { opacity: 0, scale: 0.96, y: -8 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{
          duration: isOpening ? 0.28 : 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        {/* Subtle Lime Halo */}
        <div
          className="pointer-events-none absolute h-44 w-72 rounded-full bg-[#76B900]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center gap-3.5">
          <img
            src="/logo-emblem-dark.png"
            alt=""
            className="h-11 w-auto object-contain drop-shadow-[0_0_24px_rgba(118,185,0,0.35)]"
          />

          <div className="flex flex-col items-center leading-none">
            <span className="font-sans text-2xl sm:text-4xl font-black tracking-[0.16em] text-white">
              CREAONNECT
            </span>
            <div className="mt-2.5 flex items-center gap-2 text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-[0.34em] text-neutral-300">
              <span>CREATE</span>
              <span className="text-[#76B900] text-[10px]">•</span>
              <span>INNOVATE</span>
              <span className="text-[#76B900] text-[10px]">•</span>
              <span>CONNECT</span>
            </div>
          </div>

          {/* Sleek Center Progress Hairline */}
          <div className="mt-2 h-[1.5px] w-36 sm:w-44 overflow-hidden rounded-full bg-white/10">
            <Motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#76B900] to-transparent"
            />
          </div>
        </div>
      </Motion.div>
    </div>
  );
};

export default BrandCurtainReveal;
