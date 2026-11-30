"use client";

import React from "react";
import {
  MousePointer2,
  Square,
  Type,
  Layers,
  Frame,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";

export function DesignWireframePreview() {
  return (
    <div className="w-full h-full flex flex-col rounded-2xl bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-[0_24px_64px_rgba(15,23,42,0.08)] overflow-hidden select-none text-slate-700">
      {/* Top Design Application Toolbar */}
      <div className="h-10 px-3.5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-slate-200/80">
            <span className="p-1.5 rounded-md bg-sky-100/80 text-sky-600">
              <MousePointer2 className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded-md text-slate-400">
              <Frame className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded-md text-slate-400">
              <Square className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded-md text-slate-400">
              <Type className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
          <span className="text-slate-700 font-semibold">App_Blueprint.fig</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex text-[10px] font-medium text-slate-400 bg-white border border-slate-200/80 rounded px-1.5 py-0.5">
            100%
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-sky-500 px-2.5 py-1 text-[10px] font-semibold text-white">
            <Sparkles className="w-2.5 h-2.5" />
            Prototype
          </span>
        </div>
      </div>

      {/* Design Studio Body: Layers + Wireframe Canvas + Inspector */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Layers Sidebar */}
        <div className="hidden sm:flex w-36 border-r border-slate-200/70 bg-white/80 p-2.5 flex-col gap-1.5 shrink-0">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-1.5 pb-1">
            <Layers className="w-3 h-3" />
            <span>Layers</span>
          </div>
          {[
            { name: "Web_App_Frame", active: true, indent: false },
            { name: "Top_Navigation", active: false, indent: true },
            { name: "Hero_Section", active: false, indent: true },
            { name: "KPI_Grid_3Col", active: false, indent: true },
            { name: "Primary_CTA", active: false, indent: true },
          ].map((layer) => (
            <div
              key={layer.name}
              className={`px-2 py-1 rounded-md text-[10px] truncate ${
                layer.indent ? "ml-2" : "font-semibold"
              } ${
                layer.active
                  ? "bg-sky-50 text-sky-700 border border-sky-200/80"
                  : "text-slate-500"
              }`}
            >
              {layer.name}
            </div>
          ))}
        </div>

        {/* Center Canvas with Application Wireframe */}
        <div
          className="flex-1 min-w-0 p-4 sm:p-5 flex items-center justify-center relative overflow-hidden"
          style={{
            backgroundColor: "#f8fbff",
            backgroundImage:
              "radial-gradient(rgba(14, 165, 233, 0.22) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          {/* Artboard Selection Frame */}
          <div className="relative w-full max-w-[360px] bg-white border-[1.5px] border-sky-400 rounded-lg shadow-[0_10px_30px_rgba(14,165,233,0.12)] p-3 sm:p-3.5">
            {/* Artboard label & dimension pill */}
            <div className="absolute -top-5 left-0 text-[9px] font-semibold text-sky-600 tracking-wide">
              Web Application — Desktop
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded bg-sky-500 px-1.5 py-0.5 text-[8px] font-semibold text-white">
              1440 × 900
            </div>

            {/* Selection Corner Handles */}
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border-[1.5px] border-sky-500 rounded-[1px]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border-[1.5px] border-sky-500 rounded-[1px]" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border-[1.5px] border-sky-500 rounded-[1px]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border-[1.5px] border-sky-500 rounded-[1px]" />

            {/* Wireframe App Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-dashed border-sky-200">
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded bg-sky-100 border border-sky-300" />
                <div className="w-10 h-2 rounded-full bg-slate-200" />
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-1.5 rounded-full bg-slate-200" />
                <div className="w-6 h-1.5 rounded-full bg-slate-200" />
                <div className="w-6 h-1.5 rounded-full bg-slate-200" />
              </div>
              <div className="w-10 h-3.5 rounded-full bg-sky-500/20 border border-sky-400" />
            </div>

            {/* Wireframe Hero Block */}
            <div className="mt-3 rounded-md border border-dashed border-sky-300/80 bg-sky-50/35 p-2.5 flex flex-col items-center gap-1.5">
              <div className="w-14 h-1.5 rounded-full bg-sky-300/70" />
              <div className="w-40 h-2.5 rounded-full bg-slate-800/80" />
              <div className="w-28 h-2 rounded-full bg-slate-300" />
              <div className="mt-1 flex items-center gap-2">
                <div className="w-14 h-4 rounded-full bg-sky-500/85" />
                <div className="w-14 h-4 rounded-full border border-sky-300 bg-white" />
              </div>
            </div>

            {/* Wireframe 3-Column Content Grid */}
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((col) => (
                <div
                  key={col}
                  className="rounded border border-sky-200/90 bg-slate-50/70 p-2 flex flex-col gap-1.5"
                >
                  <div className="w-4 h-4 rounded bg-sky-100 border border-sky-200" />
                  <div className="w-full h-1.5 rounded-full bg-slate-300" />
                  <div className="w-3/4 h-1.5 rounded-full bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Design Inspector Panel */}
        <div className="hidden md:flex w-36 border-l border-slate-200/70 bg-white/80 p-2.5 flex-col gap-3 shrink-0">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <SlidersHorizontal className="w-3 h-3" />
            <span>Design</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[9px] text-slate-500">
            <div className="rounded bg-slate-50 border border-slate-200/70 px-1.5 py-1">
              <span className="text-slate-400 mr-1">X</span>120
            </div>
            <div className="rounded bg-slate-50 border border-slate-200/70 px-1.5 py-1">
              <span className="text-slate-400 mr-1">Y</span>84
            </div>
            <div className="rounded bg-slate-50 border border-slate-200/70 px-1.5 py-1">
              <span className="text-slate-400 mr-1">W</span>1440
            </div>
            <div className="rounded bg-slate-50 border border-slate-200/70 px-1.5 py-1">
              <span className="text-slate-400 mr-1">H</span>900
            </div>
          </div>

          <div className="border-t border-slate-200/70 pt-2">
            <div className="text-[9px] font-semibold text-slate-400 uppercase mb-1.5">
              Auto Layout
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-600 bg-sky-50/70 border border-sky-200/70 rounded px-2 py-1">
              <span>Gap</span>
              <span className="font-semibold text-sky-600">16px</span>
            </div>
          </div>

          <div className="border-t border-slate-200/70 pt-2">
            <div className="text-[9px] font-semibold text-slate-400 uppercase mb-1.5">
              Stroke
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
              <span className="w-3 h-3 rounded-sm bg-sky-400 border border-sky-500" />
              <span>#38BDF8</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
