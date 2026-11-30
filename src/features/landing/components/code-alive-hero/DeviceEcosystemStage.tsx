"use client";

import React from "react";
import { motion, type MotionValue } from "motion/react";
import { ArrowRight, Cloud, Plug, Rocket } from "lucide-react";
import { CanvasDesktopMockup } from "../canvas-hero/CanvasDesktopMockup";
import { CanvasMobileMockup } from "../canvas-hero/CanvasMobileMockup";
import { TabletExperienceMockup } from "./TabletExperienceMockup";
import {
  AMBIENT_BG_SNIPPETS,
  FINAL_REVEAL_COPY,
  SCENES,
} from "./types";

interface DeviceEcosystemStageProps {
  ecosystemOpacity: MotionValue<number>;
  ecosystemScale: MotionValue<number>;
  ecosystemY: MotionValue<number>;
  /** Scene 03, 04, 05 header opacities */
  scene3HeaderOpacity: MotionValue<number>;
  scene4HeaderOpacity: MotionValue<number>;
  finalHeaderOpacity: MotionValue<number>;
  finalHeaderY: MotionValue<number>;
  isFinalActive: boolean;
  /** Ambient background code snippets in Scene 05 */
  ambientCodeOpacity: MotionValue<number>;
  /** Desktop mockup motion values */
  desktopOpacity: MotionValue<number>;
  desktopScale: MotionValue<number>;
  desktopX: MotionValue<number>;
  desktopY: MotionValue<number>;
  desktopRotateY: MotionValue<number>;
  desktopNavOpacity: MotionValue<number>;
  desktopHeroOpacity: MotionValue<number>;
  desktopCardsOpacity: MotionValue<number>;
  desktopCardsY: MotionValue<number>;
  desktopGuidesOpacity: MotionValue<number>;
  /** Tablet mockup motion values */
  tabletOpacity: MotionValue<number>;
  tabletScale: MotionValue<number>;
  tabletX: MotionValue<number>;
  tabletY: MotionValue<number>;
  tabletRotateY: MotionValue<number>;
  /** Mobile mockup motion values */
  mobileOpacity: MotionValue<number>;
  mobileScale: MotionValue<number>;
  mobileX: MotionValue<number>;
  mobileY: MotionValue<number>;
  /** Glowing ecosystem links */
  linksOpacity: MotionValue<number>;
  onAction: () => void;
}

export function DeviceEcosystemStage({
  ecosystemOpacity,
  ecosystemScale,
  ecosystemY,
  scene3HeaderOpacity,
  scene4HeaderOpacity,
  finalHeaderOpacity,
  finalHeaderY,
  isFinalActive,
  ambientCodeOpacity,
  desktopOpacity,
  desktopScale,
  desktopX,
  desktopY,
  desktopRotateY,
  desktopNavOpacity,
  desktopHeroOpacity,
  desktopCardsOpacity,
  desktopCardsY,
  desktopGuidesOpacity,
  tabletOpacity,
  tabletScale,
  tabletX,
  tabletY,
  tabletRotateY,
  mobileOpacity,
  mobileScale,
  mobileX,
  mobileY,
  linksOpacity,
  onAction,
}: DeviceEcosystemStageProps) {
  const scene3 = SCENES[2];
  const scene4 = SCENES[3];

  return (
    <motion.div
      style={{ opacity: ecosystemOpacity }}
      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-3 sm:px-6 overflow-hidden"
    >
      {/* Scene 05: Subtle Code Elements Return as Ambient Background Details */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: ambientCodeOpacity }}
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      >
        <div className="absolute top-[18%] left-[4%] rounded-lg border border-[#00A4FD]/15 bg-white/55 px-3 py-1.5 font-mono text-[10px] text-slate-500 backdrop-blur-xs">
          {AMBIENT_BG_SNIPPETS[0]}
        </div>
        <div className="absolute top-[22%] right-[4%] rounded-lg border border-[#00A4FD]/15 bg-white/55 px-3 py-1.5 font-mono text-[10px] text-slate-500 backdrop-blur-xs">
          {AMBIENT_BG_SNIPPETS[1]}
        </div>
        <div className="absolute bottom-[14%] left-[6%] rounded-lg border border-[#00A4FD]/15 bg-white/55 px-3 py-1.5 font-mono text-[10px] text-slate-500 backdrop-blur-xs">
          {AMBIENT_BG_SNIPPETS[2]}
        </div>
        <div className="absolute bottom-[16%] right-[6%] rounded-lg border border-[#00A4FD]/15 bg-white/55 px-3 py-1.5 font-mono text-[10px] text-slate-500 backdrop-blur-xs">
          {AMBIENT_BG_SNIPPETS[3]}
        </div>
      </motion.div>

      {/* Scene 03 Headline ("Watch Your Ideas Take Shape.") */}
      <motion.div
        style={{ opacity: scene3HeaderOpacity }}
        className="absolute top-12 sm:top-14 left-0 right-0 z-30 px-4 sm:px-8 flex flex-col items-center text-center"
      >
        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.14]">
          {scene3.headline}
        </h2>
        <p className="mt-1.5 max-w-xl text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
          {scene3.supporting}
        </p>
      </motion.div>

      {/* Scene 04 Headline ("Built for Every Screen.") */}
      <motion.div
        style={{ opacity: scene4HeaderOpacity }}
        className="absolute top-12 sm:top-14 left-0 right-0 z-30 px-4 sm:px-8 flex flex-col items-center text-center"
      >
        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.14]">
          {scene4.headline}
        </h2>
        <p className="mt-1.5 max-w-xl text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
          {scene4.supporting}
        </p>
      </motion.div>

      {/* Scene 05 Final Composition Header + Primary CTA */}
      <motion.div
        style={{ opacity: finalHeaderOpacity, y: finalHeaderY }}
        className={`absolute top-11 sm:top-13 left-0 right-0 z-30 px-4 sm:px-8 flex flex-col items-center text-center ${
          isFinalActive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#111827] leading-[1.14]">
          {FINAL_REVEAL_COPY.headline}
        </h2>
        <p className="mt-1.5 max-w-xl text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
          {FINAL_REVEAL_COPY.supporting}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#00A4FD] hover:bg-[#0284c7] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,164,253,0.28)] transition-colors cursor-pointer"
          >
            <span>{FINAL_REVEAL_COPY.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/90 hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 shadow-2xs transition-colors"
          >
            <span>{FINAL_REVEAL_COPY.secondaryLabel}</span>
          </a>
        </div>
      </motion.div>

      {/* Unified Device Ecosystem: Desktop + Tablet + Mobile + Glowing Paths */}
      <motion.div
        style={{
          scale: ecosystemScale,
          y: ecosystemY,
          transformPerspective: 1400,
        }}
        className="relative z-20 flex flex-col items-center justify-center w-full max-w-7xl pt-24 sm:pt-28"
      >
        {/* Glowing SVG Ecosystem Connection Paths (Desktop/Tablet screens) */}
        <motion.svg
          aria-hidden="true"
          style={{ opacity: linksOpacity }}
          className="pointer-events-none hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-36 z-0 overflow-visible"
          viewBox="0 0 1100 140"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M360 70 C440 25, 490 25, 560 70"
            stroke="#00A4FD"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M720 70 C790 115, 840 115, 910 70"
            stroke="#0284c7"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="460" cy="36" r="4" fill="#00A4FD" />
          <circle cx="815" cy="104" r="4" fill="#0284c7" />
        </motion.svg>

        <div className="pointer-events-auto relative z-10 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-5 w-full">
          {/* Desktop Interface */}
          <motion.div
            style={{ rotateY: desktopRotateY, transformPerspective: 1200 }}
            className="w-full max-w-[540px] xl:max-w-[600px] shrink-0"
          >
            <CanvasDesktopMockup
              opacity={desktopOpacity}
              scale={desktopScale}
              x={desktopX}
              y={desktopY}
              navOpacity={desktopNavOpacity}
              heroBlockOpacity={desktopHeroOpacity}
              cardsOpacity={desktopCardsOpacity}
              cardsY={desktopCardsY}
              guidesOpacity={desktopGuidesOpacity}
              onAction={onAction}
            />
          </motion.div>

          {/* Tablet Interface (visible on lg+ side-by-side) */}
          <div className="hidden xl:block">
            <TabletExperienceMockup
              opacity={tabletOpacity}
              scale={tabletScale}
              x={tabletX}
              y={tabletY}
              rotateY={tabletRotateY}
              onAction={onAction}
            />
          </div>

          {/* Mobile Interface (visible on md+ side-by-side) */}
          <div className="hidden md:block">
            <CanvasMobileMockup
              opacity={mobileOpacity}
              scale={mobileScale}
              x={mobileX}
              y={mobileY}
              onAction={onAction}
            />
          </div>

          {/* Mobile (< md): centered mobile mockup overlay for Scene 04-05 */}
          <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="pointer-events-auto">
              <CanvasMobileMockup
                opacity={mobileOpacity}
                scale={mobileScale}
                x={desktopX}
                y={mobileY}
                onAction={onAction}
              />
            </div>
          </div>
        </div>

        {/* Ecosystem capability badges in Scene 05 */}
        <motion.div
          style={{ opacity: finalHeaderOpacity }}
          className="hidden sm:flex flex-wrap items-center justify-center gap-2.5 mt-4"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-2xs">
            <Cloud className="h-3.5 w-3.5 text-[#00A4FD]" />
            Cloud Sandbox · &lt; 800ms
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-2xs">
            <Plug className="h-3.5 w-3.5 text-[#00A4FD]" />
            App Integration · GitHub · GitLab · Jira · Figma
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-2xs">
            <Rocket className="h-3.5 w-3.5 text-[#00A4FD]" />
            One-Click Deployment · 300+ Edge Nodes
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
