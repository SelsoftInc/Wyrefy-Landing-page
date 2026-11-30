"use client";

import React from "react";
import { clamp01, lerp, rangeProgress, smoothstep } from "./scenes";

interface CanvasCursorProps {
  progress: number;
}

interface CursorKeyframe {
  p: number;
  x: number; // percentage of stage width
  y: number; // percentage of stage height
  click?: number; // 0..1 click ripple intensity
  tool: string;
}

const KEYFRAMES: CursorKeyframe[] = [
  { p: 0.0, x: 50, y: 58, tool: "Select" },
  { p: 0.06, x: 50, y: 56, tool: "Select" },
  { p: 0.14, x: 42, y: 47, tool: "Insert" },
  { p: 0.19, x: 38, y: 42, click: 1, tool: "Type" },
  { p: 0.27, x: 54, y: 42, tool: "Type" },
  { p: 0.34, x: 43, y: 58, click: 0.8, tool: "Align" },
  { p: 0.42, x: 28, y: 34, click: 0.7, tool: "Frame" },
  { p: 0.52, x: 64, y: 55, click: 0.6, tool: "Grid" },
  { p: 0.62, x: 52, y: 48, click: 0.9, tool: "Expand" },
  { p: 0.74, x: 74, y: 50, click: 0.6, tool: "Mobile" },
  { p: 0.86, x: 50, y: 74, tool: "Ecosystem" },
  { p: 1.0, x: 50, y: 80, tool: "Create" },
];

function sampleCursor(progress: number) {
  const p = clamp01(progress);
  let i = 0;
  while (i < KEYFRAMES.length - 2 && p > KEYFRAMES[i + 1].p) {
    i++;
  }
  const a = KEYFRAMES[i];
  const b = KEYFRAMES[i + 1];
  const localT = smoothstep(a.p, b.p, p);

  const x = lerp(a.x, b.x, localT);
  const y = lerp(a.y, b.y, localT);

  // Compute click ripple peak near keyframes with click > 0
  let clickStrength = 0;
  for (const kf of KEYFRAMES) {
    if (!kf.click) continue;
    const dist = Math.abs(p - kf.p);
    if (dist < 0.035) {
      clickStrength = Math.max(clickStrength, (1 - dist / 0.035) * kf.click);
    }
  }

  const tool = localT > 0.5 ? b.tool : a.tool;
  return { x, y, clickStrength, tool };
}

export function CanvasCursor({ progress }: CanvasCursorProps) {
  // Fade in gently after initial empty canvas moment, fade out softly at final settle
  const appear = smoothstep(0.03, 0.09, progress);
  const settle = 1 - smoothstep(0.91, 0.98, progress) * 0.45;
  const opacity = clamp01(appear * settle);

  if (opacity <= 0.01) return null;

  const { x, y, clickStrength, tool } = sampleCursor(progress);
  const isTypingCaret = progress >= 0.12 && progress <= 0.29;
  const caretOpacity =
    smoothstep(0.11, 0.15, progress) * (1 - smoothstep(0.28, 0.31, progress));

  // Subtle scale compression during click
  const cursorScale = 1 - clickStrength * 0.14;
  const rippleScale = 0.6 + (1 - clickStrength) * 1.4;
  const rippleOpacity = clickStrength * 0.65;
  const ringPulse = rangeProgress(progress, 0.06, 0.16);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      style={{ opacity }}
    >
      {/* Blinking text insertion indicator in Stage 01-02 */}
      {caretOpacity > 0.02 && (
        <div
          style={{
            left: `${x}%`,
            top: `${y}%`,
            opacity: caretOpacity,
          }}
          className="absolute -translate-x-3 -translate-y-4 flex items-center gap-1.5"
        >
          <span
            className="inline-block w-[2px] h-5 sm:h-6 bg-blue-600 rounded-full animate-pulse"
            style={{ boxShadow: "0 0 10px rgba(37, 99, 235, 0.45)" }}
          />
          {ringPulse > 0 && ringPulse < 1 && (
            <span className="hidden sm:inline-flex items-center rounded-md bg-white/90 border border-sky-200 px-1.5 py-0.5 text-[10px] font-mono text-sky-700 shadow-sm">
              canvas.init()
            </span>
          )}
        </div>
      )}

      {/* Designer Pointer */}
      <div
        style={{
          left: `${x}%`,
          top: `${y}%`,
          transform: `translate3d(-2px, -2px, 0) scale(${cursorScale})`,
        }}
        className="absolute will-change-transform"
      >
        {/* Click ripple */}
        {clickStrength > 0.02 && (
          <span
            style={{
              opacity: rippleOpacity,
              transform: `translate(-50%, -50%) scale(${rippleScale})`,
            }}
            className="absolute left-1 top-1 w-9 h-9 rounded-full border-2 border-sky-500 bg-sky-400/15"
          />
        )}

        {/* Mobile touch-inspired ring (visible on < md) */}
        <span className="md:hidden absolute -left-3 -top-3 w-8 h-8 rounded-full border border-sky-500/70 bg-sky-400/15 backdrop-blur-[1px]" />

        {/* Crisp Wyrefy SVG Pointer (Desktop/Tablet) */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="hidden md:block drop-shadow-[0_4px_10px_rgba(15,23,42,0.22)]"
        >
          <path
            d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z"
            fill="#0f172a"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        {/* Designer tool pill */}
        <div
          className={`mt-1 ml-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide shadow-sm border ${
            isTypingCaret
              ? "bg-blue-600 text-white border-blue-500"
              : "bg-white/95 text-slate-800 border-sky-200/90"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isTypingCaret ? "bg-sky-200" : "bg-sky-500"
            }`}
          />
          <span>{tool}</span>
        </div>
      </div>
    </div>
  );
}
