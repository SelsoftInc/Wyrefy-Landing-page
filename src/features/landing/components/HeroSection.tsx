"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { AiPromptHeroInput } from "./AiPromptHeroInput";
import { HeroUiWindow } from "./HeroUiWindow";
import { HeroGridHover, type HoverGridCell } from "./HeroGridHover";

const TYPING_PHRASES = [
  "Web Applications",
  "Mobile Applications",
  "AI Applications",
  "SaaS Products",
  "Full-Stack Projects",
] as const;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function HeroSection({
  onAction,
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lastHoverCellRef = useRef<{ col: number; row: number } | null>(null);
  const nextTrailIdRef = useRef(1);
  const [activeStep, setActiveStep] = useState(-1);
  const [isCenterHidden, setIsCenterHidden] = useState(false);
  const [activeHoverCell, setActiveHoverCell] = useState<{
    col: number;
    row: number;
  } | null>(null);
  const [hoverTrail, setHoverTrail] = useState<HoverGridCell[]>([]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const col = Math.floor((e.clientX - rect.left) / 16);
    const row = Math.floor((e.clientY - rect.top) / 16);
    if (col < 0 || row < 0) return;

    const prev = lastHoverCellRef.current;
    if (prev && prev.col === col && prev.row === row) return;

    lastHoverCellRef.current = { col, row };
    setActiveHoverCell({ col, row });

    if (prev) {
      const id = nextTrailIdRef.current++;
      setHoverTrail((current) => [...current.slice(-14), { id, col: prev.col, row: prev.row }]);
      window.setTimeout(() => {
        setHoverTrail((current) => current.filter((item) => item.id !== id));
      }, 620);
    }
  };

  const handleStageMouseLeave = () => {
    lastHoverCellRef.current = null;
    setActiveHoverCell(null);
  };

  // Typewriter state for dynamic blue phrase
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!startTyping) return;

    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (!isDeleting && charCount === currentPhrase.length) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1400);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      }, 220);
      return () => clearTimeout(nextTimer);
    }

    const speed = isDeleting ? 32 : 55;
    const timer = setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex, startTyping]);

  // Motion values updated deterministically from section bounding rect
  const contentScale = useMotionValue(1);
  const contentOpacity = useMotionValue(1);
  const windowOpacity = useMotionValue(0);
  const windowScale = useMotionValue(0.95);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const navOffset = 68;
      const rect = el.getBoundingClientRect();
      const stageHeight = Math.max(1, window.innerHeight - navOffset);
      const maxScroll = Math.max(1, rect.height - stageHeight);
      const scrolled = Math.max(0, navOffset - rect.top);
      const progress = clamp01(scrolled / maxScroll);

      // Phase 1 (0 -> 0.22): center content goes inward and fully disappears
      const hideT = clamp01(progress / 0.22);
      contentScale.set(1 - 0.18 * hideT);
      contentOpacity.set(1 - hideT);
      setIsCenterHidden(hideT >= 0.98);

      // Phase 2 (0.14 -> 0.28): UI window with 16px grid-cell border appears in center
      const windowT = clamp01((progress - 0.14) / 0.14);
      windowOpacity.set(windowT);
      windowScale.set(0.95 + 0.05 * windowT);

      // Phase 3 (0.26 -> 1.0): words form one by one on the grid inside the UI window
      if (progress < 0.26) {
        setActiveStep(-1);
      } else if (progress < 0.44) {
        setActiveStep(0); // PLAN
      } else if (progress < 0.62) {
        setActiveStep(1); // DEVELOP
      } else if (progress < 0.8) {
        setActiveStep(2); // BUILD
      } else {
        setActiveStep(3); // DEPLOY
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [contentOpacity, contentScale, windowOpacity, windowScale]);

  const typedText = TYPING_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[280vh] bg-[#FFFFFF] text-slate-900 select-none"
    >
      {/* Sticky full-viewport hero stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="sticky top-[68px] h-[calc(100vh-68px)] w-full flex flex-col overflow-hidden bg-[#FFFFFF]"
      >
        {/* Cursor-following blue grid hover trail */}
        <HeroGridHover activeCell={activeHoverCell} trail={hoverTrail} />

        {/* Small-box gray-line grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(156, 163, 175, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(156, 163, 175, 0.2) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Centered UI Window with 16px grid-cell border and grid-formed words */}
        <HeroUiWindow
          activeStep={activeStep}
          opacity={windowOpacity}
          scale={windowScale}
        />

        {/* Main Hero Container (centered, recedes & disappears on scroll) */}
        <motion.div
          style={{ scale: contentScale, opacity: contentOpacity }}
          className={`relative z-20 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-center py-6 ${
            isCenterHidden ? "pointer-events-none invisible" : ""
          }`}
        >
          {/* Center Main Hero Content */}
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto w-full relative z-20">
            {/* Two-line static + blue typewriter headline */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[60px] font-bold tracking-tight text-[#111827] leading-[1.15] mb-3 sm:mb-4"
            >
              <span className="block">Start Building Your</span>
              <span className="block min-h-[1.15em] text-[#00A4FD]">
                {typedText}
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] sm:w-[3px] h-[0.88em] bg-[#00A4FD] align-middle ml-0.5 animate-pulse"
                />
              </span>
            </motion.h1>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 font-normal"
            >
              From your first idea to final deployment, everything you need to build smarter applications in one place.
            </motion.p>

            {/* Prompt Input Section */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full"
            >
              <AiPromptHeroInput
                startTyping={startTyping}
                onSubmit={onAction}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
