"use client";

import React from "react";
import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import { Cloud, BrainCircuit, CheckCircle2, ArrowRight } from "lucide-react";
import { WYREFY_FEATURE_PREVIEWS, WYREFY_NAV_LINKS } from "./types";

interface CanvasDesktopMockupProps {
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  navOpacity: MotionValue<number>;
  heroBlockOpacity: MotionValue<number>;
  cardsOpacity: MotionValue<number>;
  cardsY: MotionValue<number>;
  guidesOpacity: MotionValue<number>;
  onAction: () => void;
}

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  "cloud-sandbox": <Cloud className="h-3.5 w-3.5 text-[#00A4FD]" />,
  "ai-development": <BrainCircuit className="h-3.5 w-3.5 text-[#00A4FD]" />,
  "build-validate": <CheckCircle2 className="h-3.5 w-3.5 text-[#00A4FD]" />,
};

export function CanvasDesktopMockup({
  opacity,
  scale,
  x,
  y,
  navOpacity,
  heroBlockOpacity,
  cardsOpacity,
  cardsY,
  guidesOpacity,
  onAction,
}: CanvasDesktopMockupProps) {
  return (
    <motion.div
      style={{ opacity, scale, x, y }}
      className="relative w-full max-w-[680px] rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_20px_60px_rgba(14,165,233,0.14)] backdrop-blur-md overflow-hidden select-none"
    >
      {/* Subtle architectural alignment guides during assembly */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: guidesOpacity }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <div className="absolute inset-y-0 left-1/3 border-l border-dashed border-[#00A4FD]/25" />
        <div className="absolute inset-y-0 left-2/3 border-l border-dashed border-[#00A4FD]/25" />
        <span className="absolute right-3 top-12 rounded bg-[#00A4FD]/10 border border-[#00A4FD]/30 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#0284c7]">
          Desktop · 1280px
        </span>
      </motion.div>

      {/* Browser / Workspace Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3 py-0.5 text-[10px] font-mono text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>wyrefy.io</span>
        </div>
        <span className="rounded-full border border-[#00A4FD]/25 bg-[#e6f3ff] px-2 py-0.5 text-[10px] font-semibold text-[#0284c7]">
          Live Preview
        </span>
      </div>

      {/* Inner Wyrefy Web Interface */}
      <div className="p-3.5 sm:p-5 space-y-4">
        {/* Mini Wyrefy Navbar */}
        <motion.div
          style={{ opacity: navOpacity }}
          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <Image
              src="/black_wyrefy_logo.png"
              alt="Wyrefy"
              width={18}
              height={18}
              className="h-4 w-4 object-contain"
              unoptimized
            />
            <span className="text-xs font-bold tracking-tight text-slate-900">
              Wyrefy
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            {WYREFY_NAV_LINKS.map((item) => (
              <span
                key={item}
                className="text-[11px] font-medium text-slate-500"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-medium text-slate-600">
              Sign in
            </span>
            <button
              type="button"
              onClick={onAction}
              className="rounded-lg border border-slate-300/80 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Get demo
            </button>
          </div>
        </motion.div>

        {/* Mini Hero Banner inside Desktop Frame */}
        <motion.div
          style={{ opacity: heroBlockOpacity }}
          className="rounded-xl border border-[#00A4FD]/15 bg-gradient-to-br from-[#f5f9ff] via-white to-[#e6f3ff]/60 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-1 max-w-md">
            <span className="inline-block text-[9px] font-semibold uppercase tracking-wider text-[#0284c7]">
              Autonomous AI Frontend Workspace
            </span>
            <h3 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 leading-snug">
              Everything you need to create with Wyrefy AI
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
              Explore autonomous workspace capabilities designed to plan, develop, test, and deploy applications at lightspeed.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#00A4FD] hover:bg-[#0284c7] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-colors cursor-pointer"
            >
              <span>Get demo</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </motion.div>

        {/* 3-Column Feature Grid from FEATURES_DATA */}
        <motion.div
          style={{ opacity: cardsOpacity, y: cardsY }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
        >
          {WYREFY_FEATURE_PREVIEWS.map((feat) => (
            <div
              key={feat.slug}
              className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-2xs flex flex-col justify-between gap-2 hover:border-[#00A4FD]/40 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50">
                    {FEATURE_ICONS[feat.slug] ?? (
                      <Cloud className="h-3.5 w-3.5 text-[#00A4FD]" />
                    )}
                  </div>
                  {feat.stats[0] && (
                    <span className="rounded-full bg-[#e6f3ff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#0284c7]">
                      {feat.stats[0].value}
                    </span>
                  )}
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">
                  {feat.title}
                </h4>
                <p className="text-[10px] text-slate-600 leading-relaxed line-clamp-2">
                  {feat.shortDescription}
                </p>
              </div>
              <div className="pt-1 flex items-center gap-1 text-[10px] font-semibold text-teal-700">
                <span className="truncate">{feat.actionText}</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
