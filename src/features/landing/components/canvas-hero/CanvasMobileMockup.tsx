"use client";

import React from "react";
import Image from "next/image";
import { motion, type MotionValue } from "motion/react";
import { Cloud, Plug, Rocket, Sparkles } from "lucide-react";
import { WYREFY_ECOSYSTEM_FEATURES, WYREFY_INTEGRATIONS } from "./types";

interface CanvasMobileMockupProps {
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onAction: () => void;
}

export function CanvasMobileMockup({
  opacity,
  scale,
  x,
  y,
  onAction,
}: CanvasMobileMockupProps) {
  const appIntegration = WYREFY_ECOSYSTEM_FEATURES[0];
  const deployment = WYREFY_ECOSYSTEM_FEATURES[1];

  return (
    <motion.div
      style={{ opacity, scale, x, y }}
      className="relative w-[240px] sm:w-[258px] rounded-[2rem] border-[3px] border-slate-900/90 bg-white p-2 shadow-[0_24px_60px_rgba(14,165,233,0.18)] select-none shrink-0"
    >
      {/* Responsive viewport badge */}
      <span className="absolute -top-3 right-4 rounded-full border border-[#00A4FD]/30 bg-white px-2 py-0.5 font-mono text-[9px] font-semibold text-[#0284c7] shadow-2xs">
        Mobile · 390px
      </span>

      {/* Device inner screen */}
      <div className="rounded-[1.55rem] border border-slate-100 bg-gradient-to-b from-[#f8fbff] to-white overflow-hidden">
        {/* Status bar + notch */}
        <div className="flex items-center justify-between px-4 pt-2 pb-1.5 text-[9px] font-semibold text-slate-500">
          <span>9:41</span>
          <div className="h-3 w-16 rounded-full bg-slate-900/90" />
          <span>5G</span>
        </div>

        {/* Mobile Wyrefy App Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2 bg-white/90">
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
          <button
            type="button"
            onClick={onAction}
            className="rounded-lg bg-[#00A4FD] px-2 py-0.5 text-[9px] font-semibold text-white cursor-pointer"
          >
            Get demo
          </button>
        </div>

        {/* Mobile Stacked Content */}
        <div className="p-2.5 space-y-2">
          {/* AI Development Flow Pill */}
          <div className="rounded-xl border border-[#00A4FD]/20 bg-[#e6f3ff]/60 p-2.5">
            <div className="flex items-center gap-1.5 text-[9px] font-semibold text-[#0284c7]">
              <Sparkles className="h-3 w-3" />
              <span>Plan · Develop · Test · Deploy</span>
            </div>
            <p className="mt-1 text-[10px] font-semibold text-slate-900 leading-snug">
              AI Application Development
            </p>
          </div>

          {/* App Integration Card */}
          {appIntegration && (
            <div className="rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-900">
                  <Plug className="h-3 w-3 text-[#00A4FD]" />
                  {appIntegration.title}
                </span>
                <span className="text-[8px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200/70 rounded-full px-1.5 py-0.5">
                  Synced
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {WYREFY_INTEGRATIONS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 text-[9px] font-medium text-slate-600"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* One-Click Deployment Card */}
          {deployment && (
            <div className="rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-2xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-900">
                  <Rocket className="h-3 w-3 text-[#00A4FD]" />
                  {deployment.title}
                </span>
                <span className="font-mono text-[9px] font-semibold text-[#0284c7]">
                  &lt; 15s
                </span>
              </div>
              <p className="text-[9px] text-slate-500 leading-snug">
                300+ Edge Nodes · 99.99% Uptime SLA
              </p>
            </div>
          )}
        </div>

        {/* Mobile Bottom Tab Bar */}
        <div className="flex items-center justify-around border-t border-slate-100 bg-slate-50/80 px-2 py-2 text-[9px] font-medium text-slate-500">
          <span className="font-semibold text-[#0284c7] flex items-center gap-1">
            <Cloud className="h-3 w-3" />
            Sandbox
          </span>
          <span>Preview</span>
          <span>Deploy</span>
        </div>
      </div>
    </motion.div>
  );
}
