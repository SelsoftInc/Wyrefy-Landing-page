"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Bot,
  Box,
  Check,
  Code2,
  GitBranch,
  Play,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

const TOTAL_STAGES = 7;

const ADD_STEP_ITEMS = [
  { label: "Agent", icon: Bot },
  { label: "Script", icon: Code2 },
  { label: "Human approval", icon: ShieldCheck },
  { label: "Nested workflow", icon: GitBranch },
  { label: "Preview build", icon: Box },
] as const;

const SIDEBAR_STEPS = [
  { label: "Clarify", stage: 1 },
  { label: "Design", stage: 2 },
  { label: "Implement", stage: 3 },
  { label: "Review", stage: 4 },
  { label: "Run tests", stage: 5 },
  { label: "Sign-off", stage: 6 },
] as const;

export function PlanProjectUI() {
  const [stage, setStage] = useState(1);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (stage < TOTAL_STAGES) {
      timeout = setTimeout(() => setStage((s) => s + 1), 650);
    } else {
      timeout = setTimeout(() => setStage(1), 2600);
    }
    return () => clearTimeout(timeout);
  }, [stage]);

  return (
    <div className="w-full rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/[0.04] overflow-hidden select-none">
      {/* Window Chrome */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-slate-200/80 text-[11px] font-mono text-slate-500 truncate max-w-[200px] sm:max-w-xs">
          <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-blue-600" />
          <span className="truncate">wyrefy.app/plan</span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 text-blue-700 bg-blue-50 border-blue-200/80">
          Workflows
        </span>
      </div>

      {/* Compact Toolbar */}
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-slate-200/80 bg-white">
        <div className="flex items-center gap-1.5 min-w-0">
          <BrandLogo className="w-4 h-4" />
          <span className="text-[10.5px] font-bold tracking-tight text-slate-900">
            Wyrefy
          </span>
        </div>

        <button
          type="button"
          onClick={() => setStage(1)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-600 text-white text-[8px] font-semibold hover:bg-blue-700 transition-colors cursor-pointer shrink-0"
        >
          <Play className="w-2 h-2 fill-white" />
          Replay
        </button>
      </div>

      {/* Body: Left Sidebar + Dot-Grid Workflow Canvas */}
      <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr]">
        {/* Left Sidebar */}
        <div className="hidden sm:flex flex-col justify-between gap-2 border-r border-slate-200/80 bg-white p-2">
          <div className="space-y-1">
            <p className="text-[7.5px] font-bold text-slate-800 px-0.5">
              Add steps
            </p>
            <div className="space-y-1">
              {ADD_STEP_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-1.5 px-1.5 py-1 rounded-md border border-slate-200/80 bg-white text-[7.5px] font-medium text-slate-700 leading-tight"
                  >
                    <Icon className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-0.5 pt-1.5 border-t border-slate-100">
            <p className="text-[7.5px] font-bold text-slate-800 px-1 mb-0.5">
              Steps
            </p>
            {SIDEBAR_STEPS.map((s) => {
              const isCurrent = Math.min(stage, 6) === s.stage;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setStage(s.stage)}
                  className={`w-full text-left px-1.5 py-0.5 rounded text-[7.5px] font-medium transition-colors ${
                    isCurrent
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dot-Grid Workflow Canvas */}
        <div className="relative p-3 sm:p-4 bg-[#F8FAFC] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:12px_12px] overflow-hidden flex items-center">
          <div className="relative w-full mx-auto">
            {/* SVG Connectors */}
            <svg
              viewBox="0 0 400 164"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
            >
              {/* 1: Clarify -> Design */}
              {stage >= 2 && (
                <motion.path
                  d="M 122 31 L 140 31"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              )}

              {/* 2: Design -> Implement */}
              {stage >= 3 && (
                <motion.path
                  d="M 260 31 L 278 31"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              )}

              {/* 3: Implement -> Review */}
              {stage >= 4 && (
                <motion.path
                  d="M 336 62 L 336 102"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              )}

              {/* 4: Review -> Run tests */}
              {stage >= 5 && (
                <motion.path
                  d="M 278 133 L 260 133"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              )}

              {/* 5: Run tests -> Sign-off */}
              {stage >= 6 && (
                <motion.path
                  d="M 140 133 L 122 133"
                  stroke="#2563EB"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              )}

              {/* 6: Sign-off -> Implement (on reject dashed red) */}
              {stage >= 7 && (
                <motion.path
                  d="M 64 102 C 82 76, 310 88, 326 62"
                  stroke="#EF4444"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
              )}
            </svg>

            {/* On reject pill badge */}
            {stage >= 7 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.2 }}
                className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 z-20 px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-[8px] font-semibold text-rose-600 shadow-2xs whitespace-nowrap"
              >
                on reject
              </motion.div>
            )}

            {/* Top Row: Clarify, Design, Implement */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 relative z-10">
              {/* Node 1: Clarify */}
              <div className="min-h-[62px]">
                {stage >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-emerald-500/45 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Bot className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Clarify
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Agent
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Node 2: Design */}
              <div className="min-h-[62px]">
                {stage >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-emerald-500/45 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Bot className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Design
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Agent
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Node 3: Implement */}
              <div className="min-h-[62px]">
                {stage >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-emerald-500/45 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Bot className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Implement
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Agent
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Bottom Row: Sign-off (col 1), Run tests (col 2), Review (col 3) */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-10 relative z-10">
              {/* Node 6: Sign-off */}
              <div className="min-h-[62px]">
                {stage >= 6 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-dashed border-emerald-500/50 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Sign-off
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Human gate
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Node 5: Run tests */}
              <div className="min-h-[62px]">
                {stage >= 5 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-emerald-500/45 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <Code2 className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Run tests
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Script
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Node 4: Review */}
              <div className="min-h-[62px]">
                {stage >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
                    className="h-full rounded-xl bg-white px-2.5 py-2.5 border border-emerald-500/45 shadow-2xs flex items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Bot className="w-3 h-3" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap leading-tight">
                          Review
                        </p>
                        <p className="text-[8px] text-slate-400 whitespace-nowrap leading-tight mt-0.5">
                          Agent
                        </p>
                      </div>
                    </div>
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 stroke-[3]" />
                    </span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
