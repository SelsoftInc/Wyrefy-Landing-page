"use client";

import React from "react";
import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import { Cloud, BrainCircuit, CheckCircle2, Plug } from "lucide-react";
import { WYREFY_FEATURE_PREVIEWS, WYREFY_INTEGRATIONS } from "./types";

interface TabletExperienceMockupProps {
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  rotateY: MotionValue<number>;
  onAction: () => void;
}

export function TabletExperienceMockup({
  opacity,
  scale,
  x,
  y,
  rotateY,
  onAction,
}: TabletExperienceMockupProps) {
  const topTwo = WYREFY_FEATURE_PREVIEWS.slice(0, 2);

  return (
    <motion.div
      style={{ opacity, scale, x, y, rotateY, transformPerspective: 1200 }}
      className="relative w-[290px] sm:w-[320px] rounded-[1.5rem] border-[3px] border-slate-800/90 bg-white p-2 shadow-[0_22px_54px_rgba(14,165,233,0.16)] select-none shrink-0"
    >
      {/* Responsive viewport badge */}
      <span className="absolute -top-3 left-4 rounded-full border border-[#00A4FD]/30 bg-white px-2 py-0.5 font-mono text-[9px] font-semibold text-[#0284c7] shadow-2xs">
        Tablet · 768px
      </span>

      {/* Tablet inner screen */}
      <div className="rounded-[1.1rem] border border-slate-100 bg-gradient-to-b from-[#f7fbff] to-white overflow-hidden">
        {/* Tablet Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2 bg-white/95">
          <div className="flex items-center gap-1.5">
            <Image
              src="/black_wyrefy_logo.png"
              alt="Wyrefy"
              width={14}
              height={14}
              className="h-3.5 w-3.5 object-contain"
              unoptimized
            />
            <span className="text-[11px] font-bold text-slate-900">Wyrefy</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] font-medium text-slate-500">
            <span>Feature</span>
            <span>Pricing</span>
            <button
              type="button"
              onClick={onAction}
              className="rounded-md bg-[#00A4FD] px-2 py-0.5 text-[9px] font-semibold text-white cursor-pointer"
            >
              Get demo
            </button>
          </div>
        </div>

        {/* Tablet Responsive Content (2-Column Grid) */}
        <div className="p-2.5 space-y-2">
          <div className="rounded-lg border border-[#00A4FD]/15 bg-gradient-to-r from-[#f0f7ff] to-white p-2.5">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-[#0284c7]">
              Autonomous AI Workspace
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-slate-900 leading-snug">
              Plan, develop, and test at lightspeed
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {topTwo.map((feat, idx) => (
              <div
                key={feat.slug}
                className="rounded-lg border border-slate-200/80 bg-white p-2 shadow-2xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  {idx === 0 ? (
                    <Cloud className="h-3 w-3 text-[#00A4FD]" />
                  ) : (
                    <BrainCircuit className="h-3 w-3 text-[#00A4FD]" />
                  )}
                  {feat.stats[0] && (
                    <span className="font-mono text-[8px] font-semibold text-[#0284c7]">
                      {feat.stats[0].value}
                    </span>
                  )}
                </div>
                <p className="text-[10px] font-bold text-slate-900 leading-tight line-clamp-1">
                  {feat.title}
                </p>
                <p className="text-[8.5px] text-slate-500 leading-snug line-clamp-2">
                  {feat.shortDescription}
                </p>
              </div>
            ))}
          </div>

          {/* Connected Apps strip */}
          <div className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-slate-50/80 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-slate-700">
              <Plug className="h-3 w-3 text-[#00A4FD]" />
              App Integration
            </span>
            <div className="flex items-center gap-1">
              {WYREFY_INTEGRATIONS.map((tool) => (
                <span
                  key={tool}
                  className="rounded bg-white border border-slate-200/80 px-1 py-0.5 text-[8px] font-medium text-slate-600"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between px-1 text-[8.5px] text-slate-500">
            <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
              <CheckCircle2 className="h-2.5 w-2.5" />
              Build &amp; Validate · &lt; 50ms
            </span>
            <span className="font-mono text-[#0284c7]">Synced</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
