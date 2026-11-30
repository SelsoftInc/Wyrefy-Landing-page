"use client";

import React from "react";
import { ArrowRight, Layers, Monitor, MousePointer, Smartphone, Sparkles } from "lucide-react";
import { HERO_SCENES } from "./scenes";

const SCENE_ICONS = [
  <MousePointer key="blank-canvas" className="w-4 h-4 text-sky-600" />,
  <Sparkles key="first-idea" className="w-4 h-4 text-sky-600" />,
  <Monitor key="building-experience" className="w-4 h-4 text-sky-600" />,
  <Smartphone key="beyond-canvas" className="w-4 h-4 text-sky-600" />,
  <Layers key="digital-ecosystem" className="w-4 h-4 text-sky-600" />,
];

export function HeroFallback({ onAction }: { onAction: () => void }) {
  return (
    <section
      aria-label="Wyrefy Infinite Canvas"
      style={{
        background:
          "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.82) 0%, rgba(236, 244, 255, 0.5) 36%, rgba(255, 255, 255, 0) 68%), linear-gradient(180deg, #86b0ff 0%, #abc8ff 26%, #d5e5ff 56%, #f4f8ff 82%, #ffffff 100%)",
      }}
      className="relative w-full min-h-[90svh] bg-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden font-serif"
    >
      {/* Subtle canvas dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(14, 165, 233, 0.28) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-sky-200 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-600 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            The Infinite Canvas
          </div>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-[#0b192f] leading-[1.1]">
            Your Vision. <span className="text-[#2563eb]">Your Canvas.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
            Everything you imagine can become something people experience.
          </p>

          <div className="mt-8 flex items-center justify-center">
            <button
              type="button"
              onClick={onAction}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_rgba(14,165,233,0.32)] hover:shadow-[0_14px_36px_rgba(14,165,233,0.45)] transition-all duration-200 cursor-pointer"
            >
              <span>Start Building</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* 5-Stage Infinite Canvas Journey */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {HERO_SCENES.map((scene, idx) => (
            <div
              key={scene.id}
              className="rounded-2xl bg-white/90 border border-sky-100 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                    {SCENE_ICONS[idx]}
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-sky-600">
                    {scene.step}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-slate-900 leading-snug">
                  {scene.headline}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {scene.description}
                </p>
              </div>
              <div className="mt-4 h-0.5 w-full bg-gradient-to-r from-sky-400/60 to-transparent rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
