"use client";

import React from "react";
import { motion, type MotionValue } from "motion/react";
import { STAGE_TWO_COPY } from "./types";

interface CanvasStageOneTwoProps {
  containerOpacity: MotionValue<number>;
  containerScale: MotionValue<number>;
  caretOpacity: MotionValue<number>;
  guidesOpacity: MotionValue<number>;
  typedHeadline: string;
  showCaret: boolean;
  supportingOpacity: MotionValue<number>;
  supportingY: MotionValue<number>;
  ctaOpacity: MotionValue<number>;
  ctaScale: MotionValue<number>;
  onAction: () => void;
}

export function CanvasStageOneTwo({
  containerOpacity,
  containerScale,
  caretOpacity,
  guidesOpacity,
  typedHeadline,
  showCaret,
  supportingOpacity,
  supportingY,
  ctaOpacity,
  ctaScale,
  onAction,
}: CanvasStageOneTwoProps) {
  return (
    <motion.div
      style={{ opacity: containerOpacity, scale: containerScale }}
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8"
    >
      <div className="relative w-full max-w-2xl">
        {/* Horizontal & vertical alignment guides */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: guidesOpacity }}
          className="pointer-events-none absolute -inset-x-10 -inset-y-8"
        >
          {/* Top & bottom dashed guides */}
          <div className="absolute left-0 right-0 top-8 border-t border-dashed border-[#00A4FD]/40" />
          <div className="absolute left-0 right-0 bottom-8 border-b border-dashed border-[#00A4FD]/40" />
          {/* Left & right dashed guides */}
          <div className="absolute top-0 bottom-0 left-10 border-l border-dashed border-[#00A4FD]/40" />
          <div className="absolute top-0 bottom-0 right-10 border-r border-dashed border-[#00A4FD]/40" />

          {/* Dimension / alignment badges */}
          <span className="absolute left-12 top-2 rounded bg-[#00A4FD]/10 border border-[#00A4FD]/30 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#0284c7]">
            Frame · 672 × auto
          </span>
          <span className="hidden sm:inline-block absolute right-12 bottom-2 rounded bg-white/90 border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 shadow-2xs">
            gap: 16px · align: center
          </span>
        </motion.div>

        {/* Selection frame */}
        <div className="relative rounded-2xl bg-white/85 backdrop-blur-sm px-6 py-8 sm:px-10 sm:py-11 shadow-[0_12px_40px_rgba(14,165,233,0.08)]">
          {/* Selection outline + corner handles */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: guidesOpacity }}
            className="pointer-events-none absolute inset-0 rounded-2xl border border-[#00A4FD]/55"
          >
            <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-[2px] border border-[#00A4FD] bg-white" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-[2px] border border-[#00A4FD] bg-white" />
            <span className="absolute -left-1 -bottom-1 h-2.5 w-2.5 rounded-[2px] border border-[#00A4FD] bg-white" />
            <span className="absolute -right-1 -bottom-1 h-2.5 w-2.5 rounded-[2px] border border-[#00A4FD] bg-white" />
          </motion.div>

          <div className="flex flex-col items-center text-center">
            {/* Stage 01 & 02: Blinking insertion caret + letter-by-letter headline */}
            <div className="min-h-[2.6rem] sm:min-h-[3.5rem] flex items-center justify-center">
              <h2 className="text-2xl sm:text-4xl md:text-[44px] font-bold tracking-tight text-[#111827] leading-[1.15]">
                <span>{typedHeadline}</span>
                {showCaret && (
                  <motion.span
                    aria-hidden="true"
                    style={{ opacity: caretOpacity }}
                    className="inline-block w-[2.5px] sm:w-[3px] h-[0.9em] bg-[#00A4FD] align-middle ml-1 animate-pulse rounded-full"
                  />
                )}
              </h2>
            </div>

            {/* Supporting Wyrefy text */}
            <motion.p
              style={{ opacity: supportingOpacity, y: supportingY }}
              className="mt-3 sm:mt-4 max-w-lg text-sm sm:text-base text-slate-600 leading-relaxed"
            >
              {STAGE_TWO_COPY.supporting}
            </motion.p>

            {/* Forming primary CTA button */}
            <motion.div
              style={{ opacity: ctaOpacity, scale: ctaScale }}
              className="mt-6 pointer-events-auto"
            >
              <button
                type="button"
                onClick={onAction}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00A4FD] hover:bg-[#0284c7] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,164,253,0.28)] transition-colors cursor-pointer"
              >
                <span>{STAGE_TWO_COPY.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
