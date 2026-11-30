"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

interface CanvasCursorProps {
  xPercent: MotionValue<number>;
  yPercent: MotionValue<number>;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  rippleOpacity: MotionValue<number>;
  rippleScale: MotionValue<number>;
  label?: string;
}

export function CanvasCursor({
  xPercent,
  yPercent,
  opacity,
  scale,
  rippleOpacity,
  rippleScale,
  label = "Designer",
}: CanvasCursorProps) {
  const left = useTransform(xPercent, (v) => `${v}%`);
  const top = useTransform(yPercent, (v) => `${v}%`);

  return (
    <motion.div
      aria-hidden="true"
      style={{ left, top, opacity }}
      className="pointer-events-none absolute z-40 -translate-x-1 -translate-y-1"
    >
      {/* Click / interaction ripple ring */}
      <motion.span
        style={{ opacity: rippleOpacity, scale: rippleScale }}
        className="absolute -left-4 -top-4 h-9 w-9 rounded-full border-2 border-[#00A4FD] bg-[#00A4FD]/15"
      />

      {/* Desktop / Tablet designer pointer */}
      <motion.div style={{ scale }} className="hidden md:flex items-start gap-1.5">
        <svg
          width="22"
          height="24"
          viewBox="0 0 22 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_10px_rgba(0,164,253,0.32)]"
        >
          <path
            d="M2.2 1.8L19.4 10.6L11.5 13.1L8.1 21.1L2.2 1.8Z"
            fill="#0F172A"
            stroke="#00A4FD"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span className="mt-3 rounded-full border border-[#00A4FD]/30 bg-white/95 px-2 py-0.5 text-[10px] font-semibold tracking-tight text-slate-700 shadow-sm backdrop-blur-xs">
          {label}
        </span>
      </motion.div>

      {/* Mobile touch-inspired cursor indicator */}
      <motion.div
        style={{ scale }}
        className="flex md:hidden items-center justify-center -translate-x-3 -translate-y-3"
      >
        <span className="h-7 w-7 rounded-full border-2 border-[#00A4FD]/80 bg-[#00A4FD]/15 shadow-[0_0_16px_rgba(0,164,253,0.35)] flex items-center justify-center">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00A4FD]" />
        </span>
      </motion.div>
    </motion.div>
  );
}
