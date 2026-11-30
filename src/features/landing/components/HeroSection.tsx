"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HeroGridHover, type HoverGridCell } from "./HeroGridHover";
import { CodeStructureStage } from "./code-alive-hero/CodeStructureStage";
import { DeviceEcosystemStage } from "./code-alive-hero/DeviceEcosystemStage";
import {
  FINAL_REVEAL_COPY,
  INITIAL_HERO_COPY,
  SCENES,
  TOTAL_CODE_CHARS,
} from "./code-alive-hero/types";

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function segment(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function HeroSection({
  onAction,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lastHoverCellRef = useRef<{ col: number; row: number } | null>(null);
  const nextTrailIdRef = useRef(1);

  const [activeSceneIdx, setActiveSceneIdx] = useState(-1);
  const [typedCharCount, setTypedCharCount] = useState(0);
  const [syntaxHighlight, setSyntaxHighlight] = useState(0);
  const [highlightedLine, setHighlightedLine] = useState<number | null>(null);
  const [isIntroHidden, setIsIntroHidden] = useState(false);
  const [isFinalActive, setIsFinalActive] = useState(false);
  const [activeHoverCell, setActiveHoverCell] = useState<{
    col: number;
    row: number;
  } | null>(null);
  const [hoverTrail, setHoverTrail] = useState<HoverGridCell[]>([]);

  // Initial Hero ("The Code Begins")
  const introOpacity = useMotionValue(1);
  const introScale = useMotionValue(1);
  const introY = useMotionValue(0);

  // Scene indicator pill
  const stageBadgeOpacity = useMotionValue(0);

  // Scene 01 & 02: Code Typing & 3D Architecture
  const codeStageOpacity = useMotionValue(0);
  const codeStageScale = useMotionValue(0.94);
  const codeStageY = useMotionValue(18);
  const structureSpread = useMotionValue(0);
  const geometryOpacity = useMotionValue(0);
  const scene1HeadlineOpacity = useMotionValue(0);
  const scene2HeadlineOpacity = useMotionValue(0);

  // Scene 03, 04, 05: UI & Device Ecosystem
  const ecosystemOpacity = useMotionValue(0);
  const ecosystemScale = useMotionValue(1);
  const ecosystemY = useMotionValue(0);
  const scene3HeaderOpacity = useMotionValue(0);
  const scene4HeaderOpacity = useMotionValue(0);
  const finalHeaderOpacity = useMotionValue(0);
  const finalHeaderY = useMotionValue(16);
  const ambientCodeOpacity = useMotionValue(0);

  const desktopOpacity = useMotionValue(0);
  const desktopScale = useMotionValue(0.94);
  const desktopX = useMotionValue(0);
  const desktopY = useMotionValue(0);
  const desktopRotateY = useMotionValue(0);
  const desktopNavOpacity = useMotionValue(0);
  const desktopHeroOpacity = useMotionValue(0);
  const desktopCardsOpacity = useMotionValue(0);
  const desktopCardsY = useMotionValue(16);
  const desktopGuidesOpacity = useMotionValue(0);

  const tabletOpacity = useMotionValue(0);
  const tabletScale = useMotionValue(0.9);
  const tabletX = useMotionValue(24);
  const tabletY = useMotionValue(14);
  const tabletRotateY = useMotionValue(6);

  const mobileOpacity = useMotionValue(0);
  const mobileScale = useMotionValue(0.92);
  const mobileX = useMotionValue(36);
  const mobileY = useMotionValue(16);

  const linksOpacity = useMotionValue(0);

  const handleExploreClick = () => {
    const el = sectionRef.current;
    if (!el) return;
    const navOffset = 68;
    const stageHeight = Math.max(1, window.innerHeight - navOffset);
    const maxScroll = Math.max(1, el.offsetHeight - stageHeight);
    const targetTop = el.offsetTop - navOffset + maxScroll * 0.18;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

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
      setHoverTrail((current) => [
        ...current.slice(-12),
        { id, col: prev.col, row: prev.row },
      ]);
      window.setTimeout(() => {
        setHoverTrail((current) => current.filter((item) => item.id !== id));
      }, 620);
    }
  };

  const handleStageMouseLeave = () => {
    lastHoverCellRef.current = null;
    setActiveHoverCell(null);
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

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
      const p = clamp01(scrolled / maxScroll);

      // ── Initial Hero (0.00 -> 0.14) ──────────────────────────────────
      const introOut = easeOutCubic(segment(p, 0.0, 0.13));
      introOpacity.set(1 - introOut);
      introScale.set(lerp(1, 0.94, introOut));
      introY.set(lerp(0, -20, introOut));
      setIsIntroHidden(introOut >= 0.98);

      // ── Scene Indicator Pill (0.09 -> 0.98) ──────────────────────────
      const badgeIn = segment(p, 0.09, 0.13);
      const badgeOut = segment(p, 0.96, 1.0);
      stageBadgeOpacity.set(badgeIn * (1 - badgeOut));

      if (p < 0.09) {
        setActiveSceneIdx(-1);
      } else if (p < 0.28) {
        setActiveSceneIdx(0);
      } else if (p < 0.48) {
        setActiveSceneIdx(1);
      } else if (p < 0.68) {
        setActiveSceneIdx(2);
      } else if (p < 0.85) {
        setActiveSceneIdx(3);
      } else {
        setActiveSceneIdx(4);
      }

      // ── Scene 01 & 02: Code Typing -> 3D Structure (0.10 -> 0.53) ────
      const cIn = easeOutCubic(segment(p, 0.1, 0.16));
      const cOut = easeOutCubic(segment(p, 0.46, 0.53));
      codeStageOpacity.set(cIn * (1 - cOut));

      // Continuous camera push-in during Scene 01, steady in Scene 02
      const zoomIn = easeOutCubic(segment(p, 0.12, 0.3));
      codeStageScale.set(lerp(0.93, 1.01, zoomIn) * lerp(1, 0.94, cOut));
      codeStageY.set(lerp(20, 0, zoomIn));

      // Character-by-character typing (0.12 -> 0.31)
      const typingT = segment(p, 0.12, 0.31);
      const nextChars = Math.round(typingT * TOTAL_CODE_CHARS);
      setTypedCharCount((prev) => (prev === nextChars ? prev : nextChars));

      // Syntax highlight illumination (0.18 -> 0.28)
      const syntaxT = segment(p, 0.18, 0.28);
      setSyntaxHighlight((prev) =>
        Math.abs(prev - syntaxT) < 0.04 ? prev : syntaxT
      );

      // Subtle line illumination
      if (p < 0.16) setHighlightedLine(null);
      else if (p < 0.22) setHighlightedLine(3);
      else if (p < 0.28) setHighlightedLine(6);
      else if (p < 0.36) setHighlightedLine(7);
      else if (p < 0.44) setHighlightedLine(11);
      else setHighlightedLine(12);

      // Scene 01 vs Scene 02 headlines
      const s1In = easeOutCubic(segment(p, 0.11, 0.16));
      const s1Out = easeOutCubic(segment(p, 0.28, 0.33));
      scene1HeadlineOpacity.set(s1In * (1 - s1Out));

      const s2In = easeOutCubic(segment(p, 0.31, 0.37));
      const s2Out = easeOutCubic(segment(p, 0.45, 0.51));
      scene2HeadlineOpacity.set(s2In * (1 - s2Out));

      // Scene 02: 3D separation & geometric UI outlines (0.31 -> 0.43)
      structureSpread.set(easeOutCubic(segment(p, 0.31, 0.41)));
      geometryOpacity.set(easeOutCubic(segment(p, 0.33, 0.42)));

      // ── Scene 03 -> 05: UI & Device Ecosystem (0.47 -> 1.00) ─────────
      const ecoIn = easeOutCubic(segment(p, 0.47, 0.54));
      ecosystemOpacity.set(ecoIn);

      // Scene 03 headline
      const s3In = easeOutCubic(segment(p, 0.49, 0.55));
      const s3Out = easeOutCubic(segment(p, 0.65, 0.7));
      scene3HeaderOpacity.set(s3In * (1 - s3Out));

      // Scene 04 headline
      const s4In = easeOutCubic(segment(p, 0.68, 0.73));
      const s4Out = easeOutCubic(segment(p, 0.82, 0.87));
      scene4HeaderOpacity.set(s4In * (1 - s4Out));

      // Desktop mockup progressive assembly (Scene 03)
      const deskIn = easeOutCubic(segment(p, 0.48, 0.55));
      const deskTilt = easeOutCubic(segment(p, 0.68, 0.78));
      const deskUntilt = easeOutCubic(segment(p, 0.85, 0.94));
      desktopOpacity.set(deskIn);
      desktopScale.set(lerp(0.93, 1, deskIn) * lerp(1, 0.95, deskTilt * (1 - deskUntilt)));
      desktopX.set(0);
      desktopY.set(lerp(18, 0, deskIn));
      desktopRotateY.set(lerp(0, 4, deskTilt) * (1 - deskUntilt));

      desktopNavOpacity.set(easeOutCubic(segment(p, 0.5, 0.56)));
      desktopHeroOpacity.set(easeOutCubic(segment(p, 0.54, 0.6)));

      const cardsT = easeOutCubic(segment(p, 0.58, 0.65));
      desktopCardsOpacity.set(cardsT);
      desktopCardsY.set(lerp(16, 0, cardsT));

      const dGuideIn = segment(p, 0.5, 0.56);
      const dGuideOut = segment(p, 0.65, 0.7);
      desktopGuidesOpacity.set(dGuideIn * (1 - dGuideOut));

      // Scene 04: Tablet & Mobile emerge + SVG links
      const tabIn = easeOutCubic(segment(p, 0.69, 0.78));
      tabletOpacity.set(tabIn);
      tabletScale.set(lerp(0.9, 1, tabIn));
      tabletX.set(lerp(24, 0, tabIn));
      tabletY.set(lerp(14, 0, tabIn));
      tabletRotateY.set(lerp(6, 0, deskUntilt));

      const mobIn = easeOutCubic(segment(p, 0.72, 0.81));
      mobileOpacity.set(mobIn);
      mobileScale.set(lerp(0.9, 1, mobIn));
      mobileX.set(lerp(36, 0, mobIn));
      mobileY.set(lerp(16, 0, mobIn));

      linksOpacity.set(easeOutCubic(segment(p, 0.76, 0.84)));

      // Scene 05: Camera pullback + ambient code + final CTA
      const zoomOutT = easeOutCubic(segment(p, 0.85, 0.95));
      ecosystemScale.set(lerp(1, 0.88, zoomOutT));
      ecosystemY.set(lerp(0, 22, zoomOutT));

      ambientCodeOpacity.set(easeOutCubic(segment(p, 0.84, 0.92)));

      const finalT = easeOutCubic(segment(p, 0.86, 0.94));
      finalHeaderOpacity.set(finalT);
      finalHeaderY.set(lerp(18, 0, finalT));
      setIsFinalActive(finalT > 0.25);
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
  }, [
    ambientCodeOpacity,
    codeStageOpacity,
    codeStageScale,
    codeStageY,
    desktopCardsOpacity,
    desktopCardsY,
    desktopGuidesOpacity,
    desktopHeroOpacity,
    desktopNavOpacity,
    desktopOpacity,
    desktopRotateY,
    desktopScale,
    desktopX,
    desktopY,
    ecosystemOpacity,
    ecosystemScale,
    ecosystemY,
    finalHeaderOpacity,
    finalHeaderY,
    geometryOpacity,
    introOpacity,
    introScale,
    introY,
    linksOpacity,
    mobileOpacity,
    mobileScale,
    mobileX,
    mobileY,
    prefersReducedMotion,
    scene1HeadlineOpacity,
    scene2HeadlineOpacity,
    scene3HeaderOpacity,
    scene4HeaderOpacity,
    stageBadgeOpacity,
    structureSpread,
    tabletOpacity,
    tabletRotateY,
    tabletScale,
    tabletX,
    tabletY,
  ]);

  const currentScene = activeSceneIdx >= 0 ? SCENES[activeSceneIdx] : null;

  // Reduced-motion accessible fallback
  if (prefersReducedMotion) {
    return (
      <section className="relative w-full min-h-[calc(100vh-68px)] bg-[#FFFFFF] text-slate-900 py-16 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 40%, rgba(0, 164, 253, 0.08), rgba(230, 243, 255, 0.35) 50%, transparent 80%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#111827] leading-[1.12]">
            {INITIAL_HERO_COPY.headline}
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {INITIAL_HERO_COPY.supporting}
          </p>
          <div className="pt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00A4FD] hover:bg-[#0284c7] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,164,253,0.28)] transition-colors cursor-pointer"
            >
              <span>{FINAL_REVEAL_COPY.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="The Code Comes Alive"
      className="relative w-full h-[580vh] bg-[#FFFFFF] text-slate-900 select-none overflow-x-clip"
    >
      {/* Sticky full-viewport stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="sticky top-[68px] h-[calc(100vh-68px)] w-full flex flex-col overflow-hidden bg-[#FFFFFF]"
      >
        {/* Subtle atmospheric brand gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 56% at 50% 42%, rgba(0, 164, 253, 0.08), rgba(230, 243, 255, 0.38) 48%, transparent 80%)",
          }}
        />

        {/* Cursor-following 16px blue grid hover trail */}
        <HeroGridHover activeCell={activeHoverCell} trail={hoverTrail} />

        {/* Subtle 16px architectural canvas grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(156, 163, 175, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(156, 163, 175, 0.14) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Subtle Storytelling Scene Indicator */}
        <motion.div
          style={{ opacity: stageBadgeOpacity }}
          className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md"
        >
          <span className="font-mono text-[10px] font-bold text-[#00A4FD]">
            {currentScene ? currentScene.code : "01"}
          </span>
          <span className="h-3 w-[1px] bg-slate-200" />
          <span className="text-[11px] font-semibold tracking-tight text-slate-800 whitespace-nowrap">
            {currentScene ? currentScene.label : "The First Line"}
          </span>
        </motion.div>

        {/* Initial Hero — The Code Begins */}
        <motion.div
          style={{ opacity: introOpacity, scale: introScale, y: introY }}
          className={`relative z-20 flex-1 max-w-5xl mx-auto w-full px-4 sm:px-8 flex flex-col items-center justify-center text-center ${
            isIntroHidden ? "pointer-events-none invisible" : ""
          }`}
        >
          {/* Minimal emerging background code lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden sm:block overflow-hidden"
          >
            <div className="absolute top-[16%] left-[6%] rounded-lg border border-[#00A4FD]/15 bg-white/70 px-3 py-1.5 font-mono text-[11px] text-slate-500/80 backdrop-blur-xs">
              <span className="text-[#0284c7]">const</span>{" "}
              <span className="text-slate-700">experience</span> ={" "}
              <span className="text-[#0f766e]">createWyrefy</span>();
            </div>
            <div className="absolute top-[22%] right-[6%] rounded-lg border border-[#00A4FD]/15 bg-white/70 px-3 py-1.5 font-mono text-[11px] text-slate-500/80 backdrop-blur-xs">
              &lt;<span className="text-[#0f766e]">CloudSandbox</span>{" "}
              <span className="text-[#6366f1]">boot</span>=
              <span className="text-[#0369a1]">&quot;&lt; 800ms&quot;</span> /&gt;
            </div>
            <div className="absolute bottom-[20%] left-[10%] rounded-lg border border-[#00A4FD]/15 bg-white/70 px-3 py-1.5 font-mono text-[11px] text-slate-500/80 backdrop-blur-xs">
              <span className="text-[#0284c7]">export</span>{" "}
              <span className="text-[#0f766e]">FeatureGrid</span>;
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-[#111827] leading-[1.12] mb-4 sm:mb-5 max-w-4xl"
          >
            {INITIAL_HERO_COPY.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-10 text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            {INITIAL_HERO_COPY.supporting}
          </motion.p>

          {/* Primary Initial CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 mt-7"
          >
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00A4FD] hover:bg-[#0284c7] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,164,253,0.28)] transition-colors cursor-pointer"
            >
              <span>{INITIAL_HERO_COPY.ctaLabel}</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-10 mt-10 sm:mt-12 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-slate-500">
              {INITIAL_HERO_COPY.scrollIndicator}
            </span>
            <div className="flex flex-col items-center">
              <span className="h-6 w-[1.5px] bg-gradient-to-b from-[#00A4FD] to-transparent" />
              <ArrowDown className="h-3.5 w-3.5 text-[#00A4FD] animate-bounce" />
            </div>
          </motion.div>
        </motion.div>

        {/* Scene 01 & 02 — The First Line & The Code Takes Shape */}
        <CodeStructureStage
          opacity={codeStageOpacity}
          scale={codeStageScale}
          y={codeStageY}
          structureSpread={structureSpread}
          geometryOpacity={geometryOpacity}
          scene1HeadlineOpacity={scene1HeadlineOpacity}
          scene2HeadlineOpacity={scene2HeadlineOpacity}
          typedCharCount={typedCharCount}
          syntaxHighlight={syntaxHighlight}
          highlightedLine={highlightedLine}
        />

        {/* Scene 03, 04, 05 — Code Becomes Interface, Multi-Screen, Digital Experience */}
        <DeviceEcosystemStage
          ecosystemOpacity={ecosystemOpacity}
          ecosystemScale={ecosystemScale}
          ecosystemY={ecosystemY}
          scene3HeaderOpacity={scene3HeaderOpacity}
          scene4HeaderOpacity={scene4HeaderOpacity}
          finalHeaderOpacity={finalHeaderOpacity}
          finalHeaderY={finalHeaderY}
          isFinalActive={isFinalActive}
          ambientCodeOpacity={ambientCodeOpacity}
          desktopOpacity={desktopOpacity}
          desktopScale={desktopScale}
          desktopX={desktopX}
          desktopY={desktopY}
          desktopRotateY={desktopRotateY}
          desktopNavOpacity={desktopNavOpacity}
          desktopHeroOpacity={desktopHeroOpacity}
          desktopCardsOpacity={desktopCardsOpacity}
          desktopCardsY={desktopCardsY}
          desktopGuidesOpacity={desktopGuidesOpacity}
          tabletOpacity={tabletOpacity}
          tabletScale={tabletScale}
          tabletX={tabletX}
          tabletY={tabletY}
          tabletRotateY={tabletRotateY}
          mobileOpacity={mobileOpacity}
          mobileScale={mobileScale}
          mobileX={mobileX}
          mobileY={mobileY}
          linksOpacity={linksOpacity}
          onAction={onAction}
        />
      </div>
    </section>
  );
}
