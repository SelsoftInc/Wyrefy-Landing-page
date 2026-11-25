"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CinematicLogoLoaderProps {
  readonly onComplete?: () => void;
}

export function CinematicLogoLoader({ onComplete }: CinematicLogoLoaderProps) {
  // Animation phases:
  // "drawing" -> "holding" -> "zooming" -> "completed"
  const [phase, setPhase] = useState<"drawing" | "holding" | "zooming" | "completed">("drawing");
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mediaQuery.matches) {
        setPhase("completed");
        onComplete?.();
        return;
      }
    }

    // Timeline:
    // T = 0ms to 1.45s: Progressive stroke drawing on pure white background
    // T = 1.45s to 1.85s: Solid fill & subtle glow fade in
    // T = 1.85s: Logo fully created -> hold centered for ~500ms
    const holdTimer = setTimeout(() => {
      setPhase("holding");
    }, 1850);

    // T = 2.35s: 500ms hold complete -> initiate cinematic zoom into logo
    const zoomTimer = setTimeout(() => {
      setPhase("zooming");
    }, 2350);

    // T = 3.2s: Zoom completes, overlay fully faded out, unmount
    const completeTimer = setTimeout(() => {
      setPhase("completed");
      onComplete?.();
    }, 3200);

    timersRef.current = [holdTimer, zoomTimer, completeTimer];

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, [onComplete]);

  // Exact vector polygon path strings extracted from the Wyrefy logo
  const blueWingPath =
    "M 47 89 L 161 89 L 199 174 L 183 188 L 146 112 L 83 113 L 83 116 L 190 365 L 198 365 L 305 91 L 326 89 L 208 388 L 175 387 Z";
  const darkWingPath =
    "M 361 89 L 453 91 L 326 388 L 287 389 L 254 311 L 264 281 L 267 284 L 300 366 L 314 366 L 420 114 L 375 113 L 341 192 L 324 178 Z";
  const blueBracketPath =
    "M 238 168 L 237 197 L 192 230 L 223 253 L 215 275 L 167 241 L 166 221 Z";
  const darkBracketPath =
    "M 301 184 L 351 219 L 351 237 L 285 285 L 286 257 L 325 230 L 294 207 Z";

  if (phase === "completed") {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        key="cinematic-loader-overlay"
        initial={{ opacity: 1 }}
        animate={phase === "zooming" ? { opacity: 0 } : { opacity: 1 }}
        transition={{
          duration: 0.75,
          ease: [0.7, 0, 0.84, 0],
          delay: 0.1,
        }}
        onAnimationComplete={() => {
          if (phase === "zooming") {
            setPhase("completed");
            onComplete?.();
          }
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#ffffff",
          zIndex: 99999999,
          pointerEvents: phase === "zooming" ? "none" : "auto",
        }}
        className="flex items-center justify-center overflow-hidden select-none"
        aria-label="Loading Wyrefy"
        role="status"
      >
        {/* Zooming Logo Container */}
        <motion.div
          initial={{ scale: 1, filter: "blur(0px)", opacity: 1 }}
          animate={
            phase === "zooming"
              ? {
                  scale: [1, 1.08, 12, 50],
                  filter: ["blur(0px)", "blur(0px)", "blur(5px)", "blur(14px)"],
                  opacity: [1, 1, 0.8, 0],
                }
              : { scale: 1, filter: "blur(0px)", opacity: 1 }
          }
          transition={
            phase === "zooming"
              ? {
                  duration: 0.85,
                  ease: [0.7, 0, 0.84, 0],
                }
              : { duration: 0 }
          }
          style={{
            transformOrigin: "50% 48%",
            willChange: "transform, filter, opacity",
          }}
          className="relative flex items-center justify-center w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72"
        >
          {/* Subtle blue glow aura around the logo */}
          <motion.div
            animate={{
              filter:
                phase === "holding" || phase === "zooming"
                  ? "drop-shadow(0 0 26px rgba(0, 180, 255, 0.45))"
                  : "drop-shadow(0 0 10px rgba(0, 180, 255, 0.15))",
            }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex items-center justify-center"
          >
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Wyrefy Signature Electric Blue Gradient */}
                <linearGradient id="wyrefyBlueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00D2FF" />
                  <stop offset="35%" stopColor="#0090FF" />
                  <stop offset="100%" stopColor="#0052FF" />
                </linearGradient>

                {/* Stroke Gradient */}
                <linearGradient id="wyrefyBlueStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00D2FF" />
                  <stop offset="100%" stopColor="#0052FF" />
                </linearGradient>
              </defs>

              {/* STAGE 1: PROGRESSIVE STROKE DRAWING */}
              <g>
                {/* 1. Left-side Blue Wing draws first (0.1s - 0.75s) */}
                <motion.path
                  d={blueWingPath}
                  stroke="url(#wyrefyBlueStroke)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />

                {/* 2. Right-side Dark Wing draws next (0.65s - 1.25s) */}
                <motion.path
                  d={darkWingPath}
                  stroke="#383E47"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />

                {/* 3. Central Coding Bracket < (1.1s - 1.55s) */}
                <motion.path
                  d={blueBracketPath}
                  stroke="url(#wyrefyBlueStroke)"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 1.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />

                {/* 4. Central Coding Bracket > (1.22s - 1.65s) */}
                <motion.path
                  d={darkBracketPath}
                  stroke="#383E47"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 1.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </g>

              {/* STAGE 2: COMPLETE CRISP FILLED LOGO (Smooth opacity transition) */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "drawing" ? 0 : 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <path d={blueWingPath} fill="url(#wyrefyBlueGradient)" />
                <path d={blueBracketPath} fill="url(#wyrefyBlueGradient)" />
                <path d={darkWingPath} fill="#383E47" />
                <path d={darkBracketPath} fill="#383E47" />
              </motion.g>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
