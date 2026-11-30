"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUp, ChevronDown, Mic, Plus } from "lucide-react";
import { HERO_SCENES, type HeroSceneMeta, clamp01, smoothstep } from "./scenes";

const PROMPT_SUGGESTIONS = [
  "Ask Wyrefy to build a responsive web app...",
  "Ask Wyrefy to create a mobile application...",
  "Ask Wyrefy to design a SaaS analytics dashboard...",
  "Ask Wyrefy to turn your Figma design into code...",
  "Ask Wyrefy to launch an e-commerce storefront...",
];

interface HeroOverlayProps {
  progress: number;
  onAction: () => void;
}

function getSceneOpacity(progress: number, scene: HeroSceneMeta, index: number): number {
  const fadeSpan = 0.045;
  if (index === 0) {
    // Scene 1 starts visible immediately and fades as it moves inward on scroll
    return 1 - smoothstep(0.03, scene.end, progress);
  }
  if (index === HERO_SCENES.length - 1) {
    // Scene 5 stays visible through the end
    return smoothstep(scene.start - 0.02, scene.start + fadeSpan, progress);
  }
  const fadeIn = smoothstep(scene.start - 0.03, scene.start + fadeSpan, progress);
  const fadeOut = 1 - smoothstep(scene.end - fadeSpan, scene.end + 0.02, progress);
  return clamp01(Math.min(fadeIn, fadeOut));
}

function getAlignmentClasses(align: HeroSceneMeta["align"]): string {
  switch (align) {
    case "center":
      return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center items-center w-full max-w-4xl";
    case "center-top":
      return "top-24 sm:top-28 left-1/2 -translate-x-1/2 text-center items-center max-w-2xl";
    case "left-bottom":
      return "bottom-16 sm:bottom-20 left-6 sm:left-12 lg:left-16 text-left items-start max-w-xl";
    case "left-center":
      return "top-24 sm:top-1/2 sm:-translate-y-1/2 left-6 sm:left-12 lg:left-16 text-left items-start max-w-md lg:max-w-lg";
    case "right-center":
      return "top-24 sm:top-1/2 sm:-translate-y-1/2 right-6 sm:right-12 lg:right-16 text-left sm:text-right items-start sm:items-end max-w-md lg:max-w-lg";
    case "center-bottom":
      return "bottom-12 sm:bottom-14 left-1/2 -translate-x-1/2 text-center items-center max-w-2xl";
    default:
      return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center items-center w-full max-w-4xl";
  }
}

export function HeroOverlay({ progress, onAction }: HeroOverlayProps) {
  const [prompt, setPrompt] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const scrollCueOpacity = 1 - smoothstep(0.02, 0.1, progress);
  const foundationOpacity = getSceneOpacity(progress, HERO_SCENES[1], 1);
  const isFoundationVisible = foundationOpacity > 0.02;
  const webSceneOpacity = getSceneOpacity(progress, HERO_SCENES[2], 2);
  const isWebSceneVisible = webSceneOpacity > 0.02;

  const isFirstVisible = progress <= HERO_SCENES[0].end;

  useEffect(() => {
    if (!isFirstVisible || prompt.length > 0) return;
    const currentPhrase = PROMPT_SUGGESTIONS[phraseIdx];

    if (!isDeleting && charIdx < currentPhrase.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), 40);
      return () => clearTimeout(t);
    }
    if (!isDeleting && charIdx === currentPhrase.length) {
      const t = setTimeout(() => setIsDeleting(true), 1400);
      return () => clearTimeout(t);
    }
    if (isDeleting && charIdx > 0) {
      const t = setTimeout(() => setCharIdx((c) => c - 1), 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIsDeleting(false);
      setPhraseIdx((idx) => (idx + 1) % PROMPT_SUGGESTIONS.length);
    }, 280);
    return () => clearTimeout(t);
  }, [isFirstVisible, prompt.length, phraseIdx, charIdx, isDeleting]);

  const animatedPlaceholder = PROMPT_SUGGESTIONS[phraseIdx].slice(0, charIdx);

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAction();
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none font-serif">
      {/* Subtle bottom gradient scrim for seamless next-section blend */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 to-transparent"
      />

      {/* Scene 2 ("foundation"): Wyrefy workspace preview image in the right empty space */}
      {isFoundationVisible && (
        <div
          aria-hidden={!isFoundationVisible}
          style={{
            opacity: foundationOpacity,
            transform: `translate3d(0, ${(1 - foundationOpacity) * 18}px, 0) scale(${0.96 + foundationOpacity * 0.04
              })`,
          }}
          className="absolute top-24 left-4 right-4 sm:left-8 sm:right-8 lg:left-auto lg:right-12 lg:top-1/2 lg:-translate-y-1/2 lg:w-[50%] lg:max-w-[660px]"
        >
          <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-white/95 shadow-[0_24px_64px_rgba(15,23,42,0.1)]">
            <Image
              src="/wyrefy-workspace-preview.jpg"
              alt="Wyrefy AI workspace preview"
              width={1360}
              height={768}
              className="w-full h-auto block object-cover"
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Scene 3 ("web"): Web experience preview image in the right empty space */}
      {isWebSceneVisible && (
        <div
          aria-hidden={!isWebSceneVisible}
          style={{
            opacity: webSceneOpacity,
            transform: `translate3d(0, ${(1 - webSceneOpacity) * 18}px, 0) scale(${0.96 + webSceneOpacity * 0.04
              })`,
          }}
          className="absolute bottom-6 left-4 right-4 sm:left-8 sm:right-8 lg:left-auto lg:right-12 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:w-[50%] lg:max-w-[660px]"
        >
          <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-white/95 shadow-[0_24px_64px_rgba(15,23,42,0.1)]">
            <Image
              src="/wyrefy-web-experience-preview.jpg"
              alt="Wyrefy web experience preview"
              width={1360}
              height={768}
              className="w-full h-auto block object-cover"
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Scene Headlines */}
      {HERO_SCENES.map((scene, index) => {
        const opacity = getSceneOpacity(progress, scene, index);
        const isVisible = opacity > 0.02;
        const isFirst = index === 0;
        const isFinal = index === HERO_SCENES.length - 1;
        const firstExitT = isFirst ? smoothstep(0.005, scene.end, progress) : 0;
        const innerTransform = isFirst
          ? `perspective(900px) translate3d(0, ${-firstExitT * 12}px, ${-firstExitT * 260}px) scale(${1 - firstExitT * 0.36
          })`
          : `translate3d(0, ${(1 - opacity) * 14}px, 0) scale(${0.94 + opacity * 0.06})`;

        return (
          <div
            key={scene.id}
            aria-hidden={!isVisible}
            style={{
              opacity,
              visibility: isVisible ? "visible" : "hidden",
            }}
            className={`absolute flex flex-col px-4 sm:px-0 transition-none ${getAlignmentClasses(
              scene.align
            )}`}
          >
            <div
              style={{ transform: innerTransform }}
              className={`px-4 py-2 flex flex-col ${isFirst || isFinal ? "items-center text-center" : ""
                }`}
            >
              {isFirst ? (
                <div className="flex flex-col items-center text-center px-2 sm:px-6 w-full">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-serif font-normal tracking-tight text-[#0b192f] leading-[1.1] max-w-4xl">
                    Build with{" "}
                    <span className="text-[#2563eb]">Wyrefy AI</span>
                  </h1>

                  <p className="mt-4 text-base sm:text-lg text-[#475569] leading-[1.6] max-w-2xl font-normal">
                    {scene.description}
                  </p>

                  {/* Interactive Wyrefy Prompt Box */}
                  <form
                    onSubmit={handlePromptSubmit}
                    className={`mt-8 w-full max-w-2xl rounded-[24px] bg-white/95 backdrop-blur-md border border-slate-200/85 shadow-[0_20px_50px_rgba(15,23,42,0.08)] px-5 pt-4 pb-3.5 text-left ${opacity > 0.25 ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                  >
                    <input
                      type="text"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder={animatedPlaceholder}
                      aria-label="Prompt Wyrefy"
                      className="w-full bg-transparent text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    />

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={onAction}
                        aria-label="Add project context"
                        className="w-8 h-8 rounded-full border border-slate-200/90 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={onAction}
                          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        >
                          <span>Build</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={onAction}
                          aria-label="Voice input"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer"
                        >
                          <Mic className="w-4 h-4" />
                        </button>

                        <button
                          type="submit"
                          aria-label="Submit prompt"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white bg-[#2563eb] hover:bg-blue-700 shadow-[0_4px_12px_rgba(37,99,235,0.28)] transition-colors cursor-pointer"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              ) : (
                <>
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-normal tracking-tight text-slate-900 leading-[1.12]">
                    {scene.headline}
                  </h1>

                  <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                    {scene.description}
                  </p>
                </>
              )}

              {isFinal && (
                <div className="mt-5 pointer-events-auto flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onAction}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(14,165,233,0.35)] hover:shadow-[0_14px_36px_rgba(14,165,233,0.5)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <span>Start Building</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Scroll Cue in Scene 1 */}
      {scrollCueOpacity > 0.02 && (
        <div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
            Scroll to Explore
          </span>
          <ChevronDown className="w-4 h-4 text-sky-500 animate-bounce" />
        </div>
      )}
    </div>
  );
}
