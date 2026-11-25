"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Terminal,
  RefreshCw,
  GitBranch,
  Layers,
  ClipboardList,
  FileCheck2,
  CheckCircle2,
  FolderPlus,
  Settings,
  Plug,
  MessageSquare,
  Sparkles,
  FlaskConical,
  PackageCheck,
  Target,
  Blocks,
  ShieldCheck,
  FilePenLine,
  Link2,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

// ==========================================
// Technology SVGs
// ==========================================

export function PostgresIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M17.8 7.5c-.3-.8-.8-1.5-1.5-2.1-1.3-1.1-3.1-1.6-4.8-1.4-1.7.2-3.3 1.1-4.3 2.5-.9 1.2-1.3 2.7-1.2 4.2.1 1.7.9 3.2 2.2 4.2 1.3 1 3 1.5 4.7 1.3 1.6-.2 3.1-1 4.1-2.2"
        stroke="#1a73e8"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12.5 10c0-1.5-.8-2.5-2-2.5s-2 1-2 2.5c0 1.2.6 2.2 1.5 2.4v3.6h1v-3.6c.9-.2 1.5-1.2 1.5-2.4z"
        fill="#1a73e8"
      />
      <circle cx="9.5" cy="9.5" r="0.8" fill="#FFFFFF" />
      <path
        d="M16 11c1 .2 2 .8 2.5 1.8.5 1 .4 2.2-.2 3.1-.7 1.1-2 1.7-3.3 1.6"
        stroke="#1a73e8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FrontendIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="2" fill="#0284C7" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0284C7" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0284C7" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0284C7" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function DockerIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M13 9h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6-3h2v2h-2zm-3 0h2v2h-2zm9 6.8c-.5 0-1.4.3-1.8.8-.7-.4-1.5-.5-2.3-.3-1.1.2-2.1 1-2.4 2H3c-.6 0-1 .4-1 1 0 4.1 3.4 7.5 7.5 7.5 5 0 9.2-3.7 9.4-8.7.6-.4 1-.9 1-1.4 0-.5-.4-.9-1-.9z" fill="#2496ED" />
    </svg>
  );
}

export function GithubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

// Cubic Bezier curve calculator (smooth S-curve connecting lower and upper node handles)
function getBezierPath(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(32, Math.abs(x2 - x1) * 0.52);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

// Vertical cubic Bezier curve calculator (for fan-out dashed branches)
function getFanOutBezierPath(x1: number, y1: number, x2: number, y2: number) {
  const dy = Math.max(26, Math.abs(y2 - y1) * 0.48);
  return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

interface AiWorkflowVisualizerProps {
  onReset?: () => void;
  onAction?: () => void;
}

export function AiWorkflowVisualizer({ onAction }: AiWorkflowVisualizerProps) {
  const [phase, setPhase] = useState<1 | 2>(1);
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (phase === 1) {
      const delays = [
        500,  // 1: Plan Validation
        1100, // 2: Requirements
        1700, // 3: Architecture
        2300, // 4: Feasibility
        2950, // 5: Create Project
        3600, // 6: Set Up Project
        4200, // 7: Environment
        4800, // 8: Workspace
        5450, // 9: App Integration
        6050, // 10: Connected Apps
        6650, // 11: Tool Connectors
        7300, // 12: Next phase '+' button
      ];
      const timers = delays.map((ms, idx) => setTimeout(() => setStep(idx + 1), ms));
      return () => timers.forEach(clearTimeout);
    } else {
      const delays = [
        550,  // 1: Wyrefy AI Code Generation
        1200, // 2: Testing & Validation
        1800, // 3: Unit & E2E Tests
        2400, // 4: Error Fixing
        3000, // 5: Build Verification
        3650, // 6: Review & Make Changes
        4300, // 7: Delivery
      ];
      const timers = delays.map((ms, idx) => setTimeout(() => setStep(idx + 1), ms));
      return () => timers.forEach(clearTimeout);
    }
  }, [phase]);

  return (
    <div className="w-full max-w-7xl mx-auto text-left relative py-1 px-1 sm:px-4">
      {/* Main Workflow Builder Canvas blended seamlessly into hero background */}
      <div className="relative w-full overflow-x-auto scrollbar-none bg-transparent pt-2 pb-3">
        <div className="relative z-10 w-[980px] h-[300px] mx-auto select-none">
          <AnimatePresence mode="wait">

            {/* ======================================================== */}
            {/* PHASE 1: STAGES 1 TO 5 (staggered S-curve flow + subnodes) */}
            {/* ======================================================== */}
            {phase === 1 ? (
              <motion.div
                key="phase-1-canvas"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                {/* SVG Layer for Connections */}
                <svg className="w-full h-full absolute inset-0 pointer-events-none overflow-visible">
                  {/* Connection 1: Wyrefy Planning (80, 104) -> Tech Stack Selection (135, 46) */}
                  {step >= 1 && (
                    <motion.path
                      d={getBezierPath(80, 104, 135, 46)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Tech Stack Subnodes Fan-out (from y=79 to y=195) */}
                  {step >= 2 && (
                    <motion.path
                      d={getFanOutBezierPath(167, 79, 126, 195)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 3 && (
                    <motion.path
                      d={getFanOutBezierPath(221, 79, 216, 195)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 4 && (
                    <motion.path
                      d={getFanOutBezierPath(275, 79, 306, 195)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}

                  {/* Connection 2: Tech Stack Selection (307, 46) -> Environment Setup (365, 104) */}
                  {step >= 5 && (
                    <motion.path
                      d={getBezierPath(307, 46, 365, 104)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Vertical '+' Connector under Environment Setup */}
                  {step >= 5 && (
                    <motion.line
                      x1="395"
                      y1="134"
                      x2="395"
                      y2="166"
                      stroke="#D5D5D5"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}

                  {/* Connection 3: Environment Setup (425, 104) -> GitHub Integration (485, 46) */}
                  {step >= 6 && (
                    <motion.path
                      d={getBezierPath(425, 104, 485, 46)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* GitHub Integration Subnodes Fan-out (from y=79 to y=195) */}
                  {step >= 7 && (
                    <motion.path
                      d={getFanOutBezierPath(530, 79, 520, 195)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 8 && (
                    <motion.path
                      d={getFanOutBezierPath(600, 79, 610, 195)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}

                  {/* Connection 4: GitHub Integration (645, 46) -> Wyrefy code (705, 104) */}
                  {step >= 9 && (
                    <motion.path
                      d={getBezierPath(645, 46, 705, 104)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Wyrefy code Subnodes Fan-out (from y=137 to y=210) */}
                  {step >= 10 && (
                    <motion.path
                      d={getFanOutBezierPath(749, 137, 738, 210)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 11 && (
                    <motion.path
                      d={getFanOutBezierPath(817, 137, 828, 210)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}

                  {/* Connection 5: Wyrefy code (861, 104) -> Continue '+' (912, 46) */}
                  {step >= 12 && (
                    <motion.path
                      d={getBezierPath(861, 104, 912, 46)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}
                </svg>

                {/* NODE 1: Plan */}
                <div className="absolute left-[20px] top-[74px] w-[60px]">
                  <div className="relative w-[60px] h-[60px] rounded-xl bg-[#F1F1F1] border border-slate-300 shadow-2xs flex items-center justify-center">
                    <ClipboardList className="w-6 h-6 text-[#1a73e8] stroke-[1.8]" />
                    <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                  </div>
                  <span className="absolute top-[68px] left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-semibold text-slate-800 whitespace-nowrap">
                    Plan
                  </span>
                </div>

                {/* NODE 2: Plan Validation */}
                {step >= 1 && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[135px] top-[13px] w-[172px]"
                  >
                    <div className="relative w-[172px] h-[66px] rounded-2xl bg-[#F8F9FA] border border-slate-300/90 shadow-2xs flex items-center px-3 gap-2">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#1a73e8] shrink-0">
                        <FileCheck2 className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold text-slate-900 leading-tight">
                          Plan Validation
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          Scope & architecture
                        </span>
                      </div>
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      {/* 3 Bottom Handles */}
                      <div className="absolute -bottom-[5px] left-[32px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[86px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[140px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                    </div>
                  </motion.div>
                )}

                {/* Subnode 2a: Requirements */}
                {step >= 2 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[104px] top-[195px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-emerald-600">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <CheckCircle2 className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Requirements
                    </span>
                  </motion.div>
                )}

                {/* Subnode 2b: Architecture */}
                {step >= 3 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[194px] top-[195px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-slate-800">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <Layers className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Architecture
                    </span>
                  </motion.div>
                )}

                {/* Subnode 2c: Feasibility */}
                {step >= 4 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[284px] top-[195px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-[#1a73e8]">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <Target className="w-[18px] h-[18px] stroke-[1.9]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Feasibility
                    </span>
                  </motion.div>
                )}

                {/* NODE 3: Create Project */}
                {step >= 5 && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[365px] top-[74px] w-[60px]"
                  >
                    <div className="relative w-[60px] h-[60px] rounded-xl bg-[#F1F1F1] border border-slate-300 shadow-2xs flex items-center justify-center">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <FolderPlus className="w-6 h-6 text-slate-800 stroke-[1.8]" />
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                    </div>
                    <span className="absolute top-[66px] left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-semibold text-slate-800 whitespace-nowrap">
                      Create Project
                    </span>
                    <div className="absolute top-[92px] left-1/2 -translate-x-1/2 w-6 h-6 rounded-md bg-[#F1F1F1] hover:bg-[#E5E7EB] border border-slate-300 flex items-center justify-center text-slate-800 shadow-2xs cursor-pointer transition-colors">
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </motion.div>
                )}

                {/* NODE 4: Set Up Project */}
                {step >= 6 && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[485px] top-[13px] w-[160px]"
                  >
                    <div className="relative w-[160px] h-[66px] rounded-2xl bg-[#F8F9FA] border border-slate-300/90 shadow-2xs flex items-center px-3 gap-2">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 shrink-0">
                        <Settings className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold text-slate-900 leading-tight">
                          Set Up Project
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          Environment & repo
                        </span>
                      </div>
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      {/* 2 Bottom Handles */}
                      <div className="absolute -bottom-[5px] left-[45px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[115px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                    </div>
                  </motion.div>
                )}

                {/* Subnode 4a: Environment */}
                {step >= 7 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[498px] top-[195px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-slate-800">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <Terminal className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Environment
                    </span>
                  </motion.div>
                )}

                {/* Subnode 4b: Repository */}
                {step >= 8 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[588px] top-[195px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-[#1a73e8]">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <GitBranch className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Repository
                    </span>
                  </motion.div>
                )}

                {/* NODE 5: App Integration */}
                {step >= 9 && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[705px] top-[71px] w-[156px]"
                  >
                    <div className="relative w-[156px] h-[66px] rounded-2xl bg-[#F8F9FA] border border-slate-300/90 shadow-2xs flex items-center px-3 gap-2">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#1a73e8] shrink-0">
                        <Plug className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[11px] font-bold text-slate-900 leading-tight">
                          App Integration
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          Connect any app
                        </span>
                      </div>
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      {/* 2 Bottom Handles */}
                      <div className="absolute -bottom-[5px] left-[44px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[112px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                    </div>
                  </motion.div>
                )}

                {/* Subnode 5a: Connected Apps */}
                {step >= 10 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[716px] top-[210px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-slate-800">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <Blocks className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Connected Apps
                    </span>
                  </motion.div>
                )}

                {/* Subnode 5b: Tool Connectors */}
                {step >= 11 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[806px] top-[210px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-[#1a73e8]">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <Link2 className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[84px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Tool Connectors
                    </span>
                  </motion.div>
                )}

                {/* PLUS BUTTON: Click to view next phase of process */}
                {step >= 12 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[912px] top-[20px] w-[52px]"
                  >
                    <motion.button
                      type="button"
                      onClick={() => setPhase(2)}
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="relative w-[52px] h-[52px] rounded-2xl bg-[#1a73e8] hover:bg-[#1557b0] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(26,115,232,0.35)] cursor-pointer transition-transform hover:scale-110 active:scale-95"
                      title="Click to view next phase"
                    >
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs" />
                      <Plus className="w-6 h-6 stroke-[2.8]" />
                    </motion.button>
                    <span className="absolute top-[60px] left-1/2 -translate-x-1/2 text-[11px] font-bold text-[#1a73e8] whitespace-nowrap">
                      Next phase
                    </span>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              /* ======================================================== */
              /* PHASE 2: STAGES 6 TO 10 (staggered S-curve flow + subnodes) */
              /* ======================================================== */
              <motion.div
                key="phase-2-canvas"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                {/* SVG Layer for Phase 2 Connections */}
                <svg className="w-full h-full absolute inset-0 pointer-events-none overflow-visible">
                  {/* Connection 6: Automated Testing (114, 104) -> Error Detection & Fixing (194, 46) */}
                  {step >= 1 && (
                    <motion.path
                      d={getBezierPath(114, 104, 194, 46)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Connection 7: Error Detection & Fixing (254, 46) -> Docker Build (339, 104) */}
                  {step >= 2 && (
                    <motion.path
                      d={getBezierPath(254, 46, 339, 104)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Docker Build 3 Subnodes Fan-out (from y=138 to y=210) */}
                  {step >= 3 && (
                    <motion.path
                      d={getFanOutBezierPath(374, 138, 334, 210)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 4 && (
                    <motion.path
                      d={getFanOutBezierPath(434, 138, 434, 210)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}
                  {step >= 5 && (
                    <motion.path
                      d={getFanOutBezierPath(494, 138, 534, 210)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="1.8"
                      strokeDasharray="4 4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  )}

                  {/* Connection: Docker Build (529, 104) -> Git Pull Request (664, 46) */}
                  {step >= 6 && (
                    <motion.path
                      d={getBezierPath(529, 104, 664, 46)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}

                  {/* Connection: Git Pull Request (724, 46) -> Deployment & Delivery (864, 104) */}
                  {step >= 7 && (
                    <motion.path
                      d={getBezierPath(724, 46, 864, 104)}
                      fill="none"
                      stroke="#1a73e8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                    />
                  )}
                </svg>

                {/* NODE 6: Start Conversation */}
                <div className="absolute left-[54px] top-[74px] w-[60px]">
                  <div className="relative w-[60px] h-[60px] rounded-xl bg-[#F1F1F1] border border-slate-300 shadow-2xs flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-slate-800 stroke-[1.8]" />
                    <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                  </div>
                  <span className="absolute top-[68px] left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-semibold text-slate-800 whitespace-nowrap">
                    Start Conversation
                  </span>
                </div>

                {/* NODE 7: Wyrefy AI Code Generation */}
                {step >= 1 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[194px] top-[16px] w-[60px]"
                  >
                    <div className="relative w-[60px] h-[60px] rounded-xl bg-[#F1F1F1] border border-slate-300 shadow-2xs flex items-center justify-center">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <BrandLogo className="w-7 h-7" />
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                    </div>
                    <span className="absolute top-[66px] left-1/2 -translate-x-1/2 w-[108px] text-center text-[11px] sm:text-xs font-semibold text-slate-800 leading-tight">
                      Wyrefy AI Code Generation
                    </span>
                  </motion.div>
                )}

                {/* NODE 8: Testing & Validation */}
                {step >= 2 && (
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[339px] top-[70px] w-[190px]"
                  >
                    <div className="relative w-[190px] h-[68px] rounded-2xl bg-[#F8F9FA] border border-slate-300/90 shadow-2xs flex items-center px-3.5 gap-2.5">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#1a73e8] shrink-0">
                        <FlaskConical className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-slate-900 leading-tight">
                          Testing & Validation
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          Automated QA
                        </span>
                      </div>
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      {/* 3 Bottom Handles */}
                      <div className="absolute -bottom-[5px] left-[35px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[95px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <div className="absolute -bottom-[5px] left-[155px] -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                    </div>
                  </motion.div>
                )}

                {/* Subnode 8a: Unit & E2E Tests */}
                {step >= 3 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[312px] top-[210px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-[#1a73e8]">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <CheckCircle2 className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[88px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Unit & E2E Tests
                    </span>
                  </motion.div>
                )}

                {/* Subnode 8b: Error Fixing */}
                {step >= 4 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[412px] top-[210px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-amber-600">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <RefreshCw className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[88px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Error Fixing
                    </span>
                  </motion.div>
                )}

                {/* Subnode 8c: Build Verification */}
                {step >= 5 && (
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0, y: -8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[512px] top-[210px] w-11"
                  >
                    <div className="relative w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center text-emerald-600">
                      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] rounded-full bg-[#4B5563] border-2 border-white" />
                      <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <span className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[88px] text-center text-[10px] font-medium text-slate-600 leading-tight">
                      Build Verification
                    </span>
                  </motion.div>
                )}

                {/* NODE 9: Review & Make Changes */}
                {step >= 6 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[664px] top-[16px] w-[60px]"
                  >
                    <div className="relative w-[60px] h-[60px] rounded-xl bg-[#F1F1F1] border border-slate-300 shadow-2xs flex items-center justify-center">
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                      <FilePenLine className="w-5 h-5 text-emerald-600 stroke-[1.8]" />
                      <div className="absolute -right-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs hover:scale-130 transition-transform cursor-pointer" />
                    </div>
                    <span className="absolute top-[66px] left-1/2 -translate-x-1/2 w-[108px] text-center text-[11px] sm:text-xs font-semibold text-slate-800 leading-tight">
                      Review & Make Changes
                    </span>
                  </motion.div>
                )}

                {/* NODE 10: Delivery */}
                {step >= 7 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="absolute left-[864px] top-[73px] w-[62px]"
                  >
                    <motion.button
                      type="button"
                      onClick={onAction}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                      className="relative w-[62px] h-[62px] rounded-2xl bg-[#1a73e8] hover:bg-[#1557b0] text-white flex items-center justify-center shadow-[0_4px_16px_rgba(26,115,232,0.35)] cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    >
                      <div className="absolute -left-[5.5px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#4B5563] border-2 border-white shadow-xs" />
                      <PackageCheck className="w-6 h-6 stroke-[2]" />
                    </motion.button>
                    <span className="absolute top-[70px] left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-bold text-[#1a73e8] whitespace-nowrap">
                      Delivery
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
