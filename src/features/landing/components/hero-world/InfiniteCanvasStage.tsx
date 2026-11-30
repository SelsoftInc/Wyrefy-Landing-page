"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  Cloud,
  GitBranch,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { FEATURES_DATA } from "../../data/featuresData";
import {
  HERO_SCENES,
  clamp01,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  rangeProgress,
  smoothstep,
} from "./scenes";
import { CanvasCursor } from "./CanvasCursor";

interface InfiniteCanvasStageProps {
  progress: number;
  pointer: { x: number; y: number };
  onAction: () => void;
}

const TYPED_CANVAS_HEADING = "Autonomous AI Workspace";
const TYPED_CANVAS_SUB =
  "Turn Figma designs and project context into live, production-grade applications.";

export function InfiniteCanvasStage({
  progress,
  pointer,
  onAction,
}: InfiniteCanvasStageProps) {
  // Stage visibility calculations
  const stage1Opacity = 1 - smoothstep(0.09, 0.17, progress);
  const stage5Opacity = smoothstep(0.83, 0.9, progress);

  // Scroll indicator fade
  const scrollCueOpacity = 1 - smoothstep(0.015, 0.08, progress);

  // Artboard creation & evolution (Stages 02 -> 05)
  const artboardReveal = easeOutCubic(rangeProgress(progress, 0.16, 0.24));
  const typingHeadingT = rangeProgress(progress, 0.2, 0.29);
  const typedHeadingChars = Math.round(TYPED_CANVAS_HEADING.length * typingHeadingT);
  const typedHeading = TYPED_CANVAS_HEADING.slice(0, typedHeadingChars);

  const subTextReveal = smoothstep(0.28, 0.34, progress);
  const ctaFormReveal = smoothstep(0.32, 0.38, progress);
  const guidesOpacity =
    smoothstep(0.19, 0.25, progress) * (1 - smoothstep(0.66, 0.78, progress));

  // Stage 03: Desktop web interface assembly
  const navBarReveal = easeOutCubic(rangeProgress(progress, 0.38, 0.45));
  const featureCardsReveal = easeOutCubic(rangeProgress(progress, 0.43, 0.53));
  const previewAreaReveal = easeOutCubic(rangeProgress(progress, 0.49, 0.58));

  // Stage 04: Responsive split (Desktop shifts left, Mobile emerges right)
  const splitT = easeInOutCubic(rangeProgress(progress, 0.6, 0.72));
  const mobileReveal = easeOutCubic(rangeProgress(progress, 0.64, 0.75));
  const connectionLinesT = easeOutCubic(rangeProgress(progress, 0.69, 0.81));

  // Stage 05: Camera zoom out
  const zoomOutT = easeInOutCubic(rangeProgress(progress, 0.82, 0.95));

  // Subtle camera scale and depth
  const cameraScale = lerp(1, 0.78, zoomOutT) * lerp(0.97, 1, artboardReveal);
  const cameraTranslateY = lerp(0, -24, zoomOutT);
  const desktopShiftX = lerp(0, -14, splitT);

  // Subtle pointer parallax (disabled when near 0 or on final settle)
  const parallaxFactor =
    smoothstep(0.18, 0.3, progress) * (1 - smoothstep(0.92, 1.0, progress)) * 10;
  const px = pointer.x * parallaxFactor;
  const py = pointer.y * parallaxFactor * 0.6;

  // Active stage index for minimal progress pill
  const activeStageIndex = HERO_SCENES.findIndex(
    (s, idx) =>
      progress >= s.start &&
      (progress < s.end || idx === HERO_SCENES.length - 1)
  );
  const currentScene = HERO_SCENES[Math.max(0, activeStageIndex)];

  // Real Wyrefy features for UI mockups
  const canvasFeatures = FEATURES_DATA.slice(0, 3);

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Subtle architectural canvas dot grid (fades in gently as user scrolls) */}
      <div
        aria-hidden="true"
        style={{
          opacity: lerp(0.18, 0.52, smoothstep(0.04, 0.25, progress)),
          backgroundImage:
            "radial-gradient(rgba(14, 165, 233, 0.28) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Fine blueprint grid lines during Stage 02-04 */}
      <div
        aria-hidden="true"
        style={{
          opacity: guidesOpacity * 0.35,
          backgroundImage:
            "linear-gradient(to right, rgba(37, 99, 235, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.14) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Subtle bottom gradient blend into FeaturesSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/90 to-transparent z-20"
      />

      {/* ─── STAGE 01: THE BLANK CANVAS ─── */}
      <div
        aria-hidden={stage1Opacity <= 0.02}
        style={{
          opacity: stage1Opacity,
          visibility: stage1Opacity > 0.01 ? "visible" : "hidden",
          transform: `translate3d(0, ${(1 - stage1Opacity) * -22}px, 0) scale(${
            0.96 + stage1Opacity * 0.04
          })`,
        }}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-serif font-normal tracking-tight text-[#0b192f] leading-[1.08] max-w-4xl">
          Your Vision. <span className="text-[#2563eb]">Your Canvas.</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg md:text-xl text-[#475569] leading-[1.6] max-w-2xl font-normal">
          Everything you imagine can become something people experience.
        </p>
      </div>

      {/* Scroll Indicator */}
      {scrollCueOpacity > 0.02 && (
        <div
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-600"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-700">
            SCROLL TO CREATE
          </span>
          <ChevronDown className="w-4 h-4 text-sky-600 animate-bounce" />
        </div>
      )}

      {/* ─── INFINITE CANVAS WORKSPACE (Stages 02 -> 05) ─── */}
      {artboardReveal > 0.01 && (
        <div
          style={{
            opacity: artboardReveal,
            transform: `translate3d(${px}px, ${cameraTranslateY + py}px, 0) scale(${cameraScale})`,
          }}
          className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-8 pt-20 pb-20 will-change-transform"
        >
          <div className="relative w-full max-w-6xl flex items-center justify-center">
            {/* SVG Connection Lines between Desktop & Mobile (Stage 04-05) */}
            {connectionLinesT > 0.02 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 420"
                className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-20"
                preserveAspectRatio="none"
              >
                {[
                  "M 610 130 C 675 130, 685 115, 745 115",
                  "M 610 220 C 675 220, 685 220, 745 220",
                  "M 610 305 C 675 305, 685 320, 745 320",
                ].map((d, idx) => (
                  <path
                    key={d}
                    d={d}
                    fill="none"
                    stroke={idx === 1 ? "#2563eb" : "#0ea5e9"}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeDashoffset={lerp(180, 0, connectionLinesT)}
                    opacity={connectionLinesT * 0.75}
                  />
                ))}
              </svg>
            )}

            {/* ── DESKTOP APPLICATION ARTBOARD ── */}
            <div
              style={{
                transform: `translate3d(${desktopShiftX}%, 0, 0)`,
              }}
              className="relative w-full max-w-[740px] rounded-2xl bg-white/95 backdrop-blur-md border border-sky-200/90 shadow-[0_24px_64px_rgba(14,165,233,0.16)] overflow-visible transition-none"
            >
              {/* Selection Bounding Outline & Corner Handles (Stage 02-04) */}
              {guidesOpacity > 0.02 && (
                <div
                  aria-hidden="true"
                  style={{ opacity: guidesOpacity }}
                  className="pointer-events-none absolute -inset-2 rounded-[20px] border border-dashed border-sky-500/80"
                >
                  <span className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-xs bg-white border-2 border-blue-600" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-xs bg-white border-2 border-blue-600" />
                  <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 rounded-xs bg-white border-2 border-blue-600" />
                  <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-xs bg-white border-2 border-blue-600" />
                  <span className="hidden sm:inline-flex items-center gap-1 absolute -top-6 left-1 rounded bg-blue-600 px-2 py-0.5 text-[10px] font-mono text-white shadow-sm">
                    Desktop · 1440px
                  </span>
                </div>
              )}

              {/* Window Chrome */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/95 border-b border-slate-200/80 rounded-t-2xl">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                </div>
                <div className="px-3 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-mono text-slate-500">
                  wyrefy.io/workspace
                </div>
                <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
                  Live Canvas
                </span>
              </div>

              {/* Emerging Wyrefy App Navbar (Stage 03+) */}
              <div
                style={{
                  opacity: navBarReveal,
                  maxHeight: `${navBarReveal * 56}px`,
                }}
                className="overflow-hidden border-b border-slate-100 bg-white px-4 sm:px-6 flex items-center justify-between"
              >
                <div className="py-2.5 flex items-center gap-2">
                  <Image
                    src="/black_wyrefy_logo.png"
                    alt="Wyrefy"
                    width={20}
                    height={20}
                    className="w-5 h-5 object-contain"
                    unoptimized
                  />
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    Wyrefy
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-[11px] font-medium text-slate-600">
                  <span>Features</span>
                  <span>How it works</span>
                  <span>Pricing</span>
                </div>
                <span className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-1 text-[10px] font-semibold text-white">
                  Get demo
                </span>
              </div>

              {/* Artboard Interior */}
              <div className="p-5 sm:p-7 bg-gradient-to-b from-white to-sky-50/40 rounded-b-2xl">
                {/* Stage 02: First Idea Typing Block */}
                <div className="relative rounded-xl border border-dashed border-sky-300/70 bg-white/90 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                      <Sparkles className="w-3 h-3" />
                      Plan · Develop · Test · Deploy
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      H1 · 42px
                    </span>
                  </div>

                  <div className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#0b192f] tracking-tight min-h-[1.3em]">
                    {typedHeading}
                    {typingHeadingT > 0 && typingHeadingT < 1 && (
                      <span className="inline-block w-[2px] h-6 bg-blue-600 ml-0.5 align-middle animate-pulse" />
                    )}
                  </div>

                  <p
                    style={{
                      opacity: subTextReveal,
                      transform: `translate3d(0, ${(1 - subTextReveal) * 8}px, 0)`,
                    }}
                    className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl"
                  >
                    {TYPED_CANVAS_SUB}
                  </p>

                  <div
                    style={{
                      opacity: ctaFormReveal,
                      transform: `scale(${0.92 + ctaFormReveal * 0.08})`,
                    }}
                    className="mt-4 flex flex-wrap items-center gap-2.5"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                      <span>Start Building</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600">
                      <GitBranch className="w-3 h-3 text-sky-600" />
                      <span>Cloud Sandbox</span>
                    </span>
                  </div>
                </div>

                {/* Stage 03: Feature Grid + Live Workspace Preview */}
                {featureCardsReveal > 0.02 && (
                  <div
                    style={{
                      opacity: featureCardsReveal,
                      transform: `translate3d(0, ${(1 - featureCardsReveal) * 14}px, 0)`,
                    }}
                    className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
                  >
                    {canvasFeatures.map((feat, idx) => (
                      <div
                        key={feat.slug}
                        className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-xs"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center">
                            {idx === 0 ? (
                              <Cloud className="w-3.5 h-3.5" />
                            ) : idx === 1 ? (
                              <BrainCircuit className="w-3.5 h-3.5" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <span className="text-[10px] font-mono text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded">
                            {feat.stats[0]?.value}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {feat.title}
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500 line-clamp-2 leading-snug">
                          {feat.shortDescription}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {previewAreaReveal > 0.02 && (
                  <div
                    style={{
                      opacity: previewAreaReveal,
                      transform: `translate3d(0, ${(1 - previewAreaReveal) * 12}px, 0)`,
                    }}
                    className="mt-4 hidden sm:grid grid-cols-12 gap-3 items-center rounded-xl border border-sky-200/70 bg-white p-3"
                  >
                    <div className="col-span-7 overflow-hidden rounded-lg border border-slate-200/80">
                      <Image
                        src="/wyrefy-workspace-preview.jpg"
                        alt="Wyrefy AI workspace preview"
                        width={720}
                        height={405}
                        className="w-full h-28 object-cover object-top"
                        unoptimized
                      />
                    </div>
                    <div className="col-span-5 space-y-2 pl-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                        Live Preview
                      </div>
                      <div className="text-xs font-semibold text-slate-900">
                        Build & Validate in Real Time
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        Instant, isolated cloud workspaces with zero local setup or configuration required.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── MOBILE APPLICATION ARTBOARD (Stage 04-05) ── */}
            {mobileReveal > 0.02 && (
              <div
                style={{
                  opacity: mobileReveal,
                  transform: `translate3d(${lerp(40, 0, mobileReveal)}px, 0, 0) scale(${
                    0.92 + mobileReveal * 0.08
                  })`,
                }}
                className="hidden md:block relative ml-6 w-[235px] shrink-0 rounded-[28px] border-[3px] border-slate-800 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] overflow-hidden"
              >
                {/* Mobile notch */}
                <div className="mx-auto mt-2 h-3.5 w-20 rounded-full bg-slate-900" />
                <div className="p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Image
                        src="/black_wyrefy_logo.png"
                        alt="Wyrefy Mobile"
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain"
                        unoptimized
                      />
                      <span className="text-xs font-bold text-slate-900">Wyrefy</span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200 px-1.5 py-0.5 text-[9px] font-semibold text-sky-700">
                      <Smartphone className="w-2.5 h-2.5" />
                      375px
                    </span>
                  </div>

                  <div className="rounded-xl bg-gradient-to-br from-sky-50 to-white border border-sky-100 p-2.5">
                    <div className="text-xs font-serif font-semibold text-[#0b192f]">
                      {TYPED_CANVAS_HEADING}
                    </div>
                    <p className="mt-1 text-[10px] text-slate-600 leading-snug">
                      Plan, develop, and test with any technology you want.
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[9px] font-semibold text-white">
                      Start Building
                    </div>
                  </div>

                  {canvasFeatures.slice(0, 2).map((feat) => (
                    <div
                      key={feat.slug}
                      className="rounded-lg border border-slate-200/90 bg-white p-2 flex items-center justify-between"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-slate-800 truncate">
                          {feat.title}
                        </div>
                        <div className="text-[9px] text-slate-500 truncate">
                          {feat.subtitle}
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded shrink-0">
                        {feat.stats[0]?.value}
                      </span>
                    </div>
                  ))}

                  <div className="overflow-hidden rounded-lg border border-slate-200">
                    <Image
                      src="/wyrefy-web-experience-preview.jpg"
                      alt="Wyrefy mobile preview"
                      width={375}
                      height={200}
                      className="w-full h-20 object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stage 05 Primary CTA */}
      {stage5Opacity > 0.02 && (
        <div
          aria-hidden={stage5Opacity <= 0.05}
          style={{
            opacity: stage5Opacity,
            transform: `translate3d(0, ${(1 - stage5Opacity) * 16}px, 0)`,
          }}
          className="absolute bottom-7 sm:bottom-9 inset-x-0 z-30 flex justify-center px-6 pointer-events-none"
        >
          <button
            type="button"
            onClick={onAction}
            className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(14,165,233,0.35)] hover:shadow-[0_14px_36px_rgba(14,165,233,0.5)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span>Start Building</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      )}

      {/* Designer / Touch Storytelling Cursor */}
      <CanvasCursor progress={progress} />

      {/* Minimal Stage Progress Pill (right side on desktop, subtle) */}
      <div
        aria-hidden="true"
        style={{ opacity: clamp01(smoothstep(0.05, 0.14, progress)) }}
        className="pointer-events-none hidden sm:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 rounded-full bg-white/80 backdrop-blur-md border border-sky-200/80 px-2 py-3 shadow-sm"
      >
        {HERO_SCENES.map((scene, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <span
              key={scene.id}
              title={scene.label}
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? "w-2 h-5 bg-blue-600"
                  : idx < activeStageIndex
                  ? "w-1.5 h-1.5 bg-sky-500"
                  : "w-1.5 h-1.5 bg-slate-300"
              }`}
            />
          );
        })}
        <span className="mt-1 text-[9px] font-mono font-semibold text-slate-500">
          {currentScene?.step}
        </span>
      </div>
    </div>
  );
}
