"use client";

import React from "react";
import { motion, type MotionValue } from "motion/react";

interface CanvasEcosystemLinksProps {
  opacity: MotionValue<number>;
}

export function CanvasEcosystemLinks({ opacity }: CanvasEcosystemLinksProps) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none hidden lg:flex items-center justify-center w-14 shrink-0"
    >
      <svg
        width="56"
        height="160"
        viewBox="0 0 56 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Top connection curve */}
        <path
          d="M0 32 C24 32, 32 52, 56 52"
          stroke="#00A4FD"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Center sync curve */}
        <path
          d="M0 80 L56 80"
          stroke="#00A4FD"
          strokeOpacity="0.7"
          strokeWidth="1.75"
        />
        {/* Bottom connection curve */}
        <path
          d="M0 128 C24 128, 32 108, 56 108"
          stroke="#00A4FD"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Endpoints */}
        <circle cx="0" cy="32" r="3" fill="#00A4FD" />
        <circle cx="56" cy="52" r="3" fill="#00A4FD" />
        <circle cx="0" cy="80" r="3.5" fill="#0284c7" />
        <circle cx="28" cy="80" r="4" fill="#FFFFFF" stroke="#00A4FD" strokeWidth="2" />
        <circle cx="56" cy="80" r="3.5" fill="#0284c7" />
        <circle cx="0" cy="128" r="3" fill="#00A4FD" />
        <circle cx="56" cy="108" r="3" fill="#00A4FD" />
      </svg>
    </motion.div>
  );
}
