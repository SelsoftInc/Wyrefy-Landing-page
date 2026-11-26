"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  PanelLeft,
  PanelRight,
  FileText,
  GitBranch,
  Terminal,
  SquarePen,
  Archive,
  Search,
  FolderPlus,
  Settings,
  LayoutGrid,
  Eye,
  MessageSquare,
  Play,
  Loader2,
  CheckCircle2,
  FlaskConical,
  ChevronRight,
} from "lucide-react";
import { WyrefyMark } from "@/src/components/ui/ai-development-workflow";

interface TestRunnerWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

type SuiteStatus = "queued" | "running" | "passed";
type SuiteId = "unit" | "api" | "e2e";

interface TestSuite {
  id: SuiteId;
  name: string;
  countLabel: string;
  duration: string;
  assertions: string[];
}

const TEST_SUITES: TestSuite[] = [
  {
    id: "unit",
    name: "Unit Tests",
    countLabel: "18 / 18 passed",
    duration: "1.2s",
    assertions: [
      "renders product cards & pricing",
      "updates cart state on add/remove",
    ],
  },
  {
    id: "api",
    name: "API Integration",
    countLabel: "9 / 9 passed",
    duration: "2.4s",
    assertions: [
      "GET /api/products returns 200 OK",
      "POST /api/cart validates payload",
    ],
  },
  {
    id: "e2e",
    name: "E2E User Flows",
    countLabel: "6 / 6 passed",
    duration: "4.1s",
    assertions: [
      "category filter updates storefront grid",
      "checkout flow completes in sandbox",
    ],
  },
];

export function TestRunnerWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: TestRunnerWorkflowProps) {
  const [step, setStep] = useState(0);
  const [statuses, setStatuses] = useState<Record<SuiteId, SuiteStatus>>({
    unit: "queued",
    api: "queued",
    e2e: "queued",
  });
  const [expandedSuite, setExpandedSuite] = useState<SuiteId | null>(null);
  const [progress, setProgress] = useState(0);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isClicking, setIsClicking] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const runAllBtnRef = useRef<HTMLButtonElement>(null);
  const apiSuiteRef = useRef<HTMLButtonElement>(null);
  const e2eSuiteRef = useRef<HTMLButtonElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const moveToElement = useCallback(
    (targetEl: HTMLElement | null, fallback: { x: number; y: number }) => {
      if (!targetEl || !containerRef.current) {
        setCursorPos(fallback);
        return;
      }
      const targetRect = targetEl.getBoundingClientRect();
      const contRect = containerRef.current.getBoundingClientRect();
      if (contRect.width === 0 || contRect.height === 0) {
        setCursorPos(fallback);
        return;
      }
      const x = ((targetRect.left + targetRect.width / 2 - contRect.left) / contRect.width) * 100;
      const y = ((targetRect.top + targetRect.height / 2 - contRect.top) / contRect.height) * 100;
      setCursorPos({
        x: Math.min(96, Math.max(4, Math.round(x * 10) / 10)),
        y: Math.min(94, Math.max(4, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  const triggerClick = useCallback((onDone: () => void, delayMs = 200) => {
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      onDone();
    }, delayMs);
  }, []);

  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setStatuses({ unit: "queued", api: "queued", e2e: "queued" });
    setExpandedSuite(null);
    setProgress(0);
    setCursorPos({ x: 50, y: 50 });
    setIsClicking(false);
  }, [clearTimer]);

  const handleManualRunAll = () => {
    clearTimer();
    setExpandedSuite(null);
    setStatuses({ unit: "running", api: "queued", e2e: "queued" });
    setProgress(15);
    setStep(2);
  };

  // Update browser address bar URL
  useEffect(() => {
    if (!isActive) return;
    if (progress === 100) {
      onUrlChange?.("wyrefy.app/test-runner?status=33-passed");
    } else if (progress > 0) {
      onUrlChange?.("wyrefy.app/test-runner?running=all");
    } else {
      onUrlChange?.("wyrefy.app/test-runner");
    }
  }, [isActive, progress, onUrlChange]);

  // Automated pointer & test-execution timeline
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => restartWorkflow(), 0);
      return () => clearTimeout(resetId);
    }

    clearTimer();

    if (step === 0) {
      timeoutRef.current = setTimeout(() => {
        setStep(1);
      }, 800);
    } else if (step === 1) {
      moveToElement(runAllBtnRef.current, { x: 88, y: 17 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setStatuses({ unit: "running", api: "queued", e2e: "queued" });
          setProgress(15);
          setStep(2);
        });
      }, 650);
    } else if (step === 2) {
      timeoutRef.current = setTimeout(() => {
        setStatuses({ unit: "passed", api: "running", e2e: "queued" });
        setProgress(48);
        setStep(3);
      }, 850);
    } else if (step === 3) {
      timeoutRef.current = setTimeout(() => {
        setStatuses({ unit: "passed", api: "passed", e2e: "running" });
        setProgress(80);
        setStep(4);
      }, 900);
    } else if (step === 4) {
      timeoutRef.current = setTimeout(() => {
        setStatuses({ unit: "passed", api: "passed", e2e: "passed" });
        setProgress(100);
        setStep(5);
      }, 950);
    } else if (step === 5) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(apiSuiteRef.current, { x: 52, y: 63 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setExpandedSuite("api");
            setStep(6);
          });
        }, 650);
      }, 650);
    } else if (step === 6) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(e2eSuiteRef.current, { x: 52, y: 80 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setExpandedSuite("e2e");
            setStep(7);
          });
        }, 650);
      }, 1100);
    } else if (step === 7) {
      setCursorPos({ x: 64, y: 74 });
      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 1700);
    }

    return () => clearTimer();
  }, [step, isActive, clearTimer, restartWorkflow, moveToElement, triggerClick, onComplete]);

  const allPassed = progress === 100;
  const isRunning = progress > 0 && progress < 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans text-slate-800"
    >
      {/* ── Realistic Desktop Mouse Cursor ── */}
      <div
        className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
        }}
      >
        {isClicking && (
          <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-slate-900/25 animate-ping pointer-events-none" />
        )}
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`filter drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.35)] transition-transform duration-100 ${
            isClicking ? "scale-85 translate-y-0.5" : "scale-100"
          }`}
        >
          <path
            d="M4.5 3.5V19.8C4.5 20.25 5.04 20.47 5.35 20.15L9.95 15.55C10.05 15.45 10.18 15.4 10.32 15.4H16.85C17.3 15.4 17.52 14.86 17.2 14.55L4.85 2.2C4.54 1.88 4.5 2.11 4.5 3.5Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ══════════════════════════════════════════════════════════
          1. APPLICATION TOP HEADER (Matches AI Development UI)
         ══════════════════════════════════════════════════════════ */}
      <header className="w-full h-7 bg-white border-b border-slate-200/90 px-2 sm:px-2.5 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            className="p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Toggle sidebar"
          >
            <PanelLeft className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1 font-sans min-w-0">
            <WyrefyMark className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-900 tracking-tight shrink-0">
              Wyrefy
            </span>
            <span className="text-slate-300 text-[10px] shrink-0">/</span>
            <span className="text-[10px] font-medium text-slate-600 truncate max-w-[110px] sm:max-w-[150px]">
              E-commerce store
            </span>
          </div>
        </div>

        {/* Workspace Tabs: Terminal active */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <div className="hidden sm:flex items-center text-slate-400 mr-0.5">
            <LayoutGrid className="w-3 h-3" />
          </div>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <FileText className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Files</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <GitBranch className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Changes</span>
          </button>

          <button
            type="button"
            className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Eye className="w-2.5 h-2.5 text-slate-500" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-900 border-b border-blue-600 font-semibold transition-colors"
          >
            <Terminal className="w-2.5 h-2.5 text-slate-700" />
            <span>Terminal</span>
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
          </button>

          <button
            type="button"
            className="p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Toggle panel"
          >
            <PanelRight className="w-3 h-3" />
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════
          2. MAIN WORKSPACE CONTAINER (Sidebar + Test Runner)
         ══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-white">
        {/* Left Sidebar (Matches AI Development UI) */}
        <aside className="w-20 sm:w-28 border-r border-slate-200/80 bg-[#fbfbfd] flex flex-col justify-between p-1.5 shrink-0 select-none">
          <div className="space-y-1.5">
            <div className="space-y-0.5">
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-medium text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                <SquarePen className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">New thread</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-medium text-slate-600 hover:bg-slate-200/60 transition-colors"
              >
                <Archive className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                <span className="truncate">Archive</span>
              </button>
            </div>

            <div className="relative">
              <Search className="w-2.5 h-2.5 text-slate-400 absolute left-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                readOnly
                placeholder="Search"
                className="w-full bg-slate-100/90 border border-slate-200/70 rounded pl-5 pr-1 py-0.5 text-[8.5px] text-slate-600 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                Standalone
              </div>
              <div className="w-full flex items-center justify-between px-1.5 py-0.5 rounded bg-slate-200/75 text-slate-900 text-[8.5px] font-medium">
                <div className="flex items-center gap-1 truncate">
                  <MessageSquare className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                  <span className="truncate">Test runner</span>
                </div>
                <span className="text-[7.5px] text-slate-400 ml-0.5 shrink-0 font-mono">
                  {allPassed ? "ok" : isRunning ? "run" : "idle"}
                </span>
              </div>
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center justify-between px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                <span>Projects</span>
                <FolderPlus className="w-2.5 h-2.5 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-200/70 space-y-0.5 text-[8.5px] text-slate-500">
            <div className="flex items-center gap-1 px-0.5 text-slate-700">
              <Settings className="w-2.5 h-2.5 text-slate-500 shrink-0" />
              <span className="font-medium text-[8.5px] truncate">Settings</span>
            </div>
            <div className="px-0.5 text-[7.5px] text-slate-400 truncate">
              alex.dev@wyrefy.app
            </div>
          </div>
        </aside>

        {/* Right Test Runner Workspace */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-slate-50/70">
          {/* Sub-toolbar */}
          <div className="h-7 px-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <FlaskConical className="w-3 h-3 text-blue-600 shrink-0" />
              <span className="text-[10px] font-semibold text-slate-800 truncate">
                Sandbox Test Suites
              </span>
              {allPassed && (
                <span className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.5 rounded-full shrink-0">
                  33 / 33 Passed
                </span>
              )}
            </div>

            <button
              ref={runAllBtnRef}
              type="button"
              onClick={handleManualRunAll}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-semibold transition-colors cursor-pointer shrink-0 ${
                isRunning
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-2.5 h-2.5 animate-spin" />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>Run All</span>
                </>
              )}
            </button>
          </div>

          {/* Runner Body */}
          <div className="flex-1 min-h-0 p-2.5 sm:p-3 flex flex-col gap-2 overflow-hidden">
            {/* Terminal Command Bar */}
            <div className="rounded-xl bg-slate-900 text-slate-100 px-3 py-2 font-mono text-[10.5px] flex items-center justify-between gap-2 shrink-0">
              <span className="flex items-center gap-2 truncate">
                <Terminal className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span className="truncate">wyrefy test --all</span>
              </span>
              <span
                className={`font-semibold shrink-0 ${
                  allPassed ? "text-teal-400" : isRunning ? "text-sky-400" : "text-slate-400"
                }`}
              >
                {progress}%
              </span>
            </div>

            {/* Test Suites List */}
            <div className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden">
              {TEST_SUITES.map((suite) => {
                const status = statuses[suite.id];
                const isExpanded = expandedSuite === suite.id;
                const suiteRef =
                  suite.id === "api"
                    ? apiSuiteRef
                    : suite.id === "e2e"
                    ? e2eSuiteRef
                    : undefined;

                return (
                  <div
                    key={suite.id}
                    className={`rounded-xl border bg-white transition-all overflow-hidden ${
                      status === "running"
                        ? "border-blue-300 shadow-2xs"
                        : isExpanded
                        ? "border-slate-300 shadow-2xs"
                        : "border-slate-200/80"
                    }`}
                  >
                    <button
                      ref={suiteRef}
                      type="button"
                      onClick={() =>
                        setExpandedSuite((prev) => (prev === suite.id ? null : suite.id))
                      }
                      className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {status === "running" ? (
                          <Loader2 className="w-3 h-3 text-blue-600 animate-spin shrink-0" />
                        ) : status === "passed" ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        ) : (
                          <Play className="w-3 h-3 text-slate-400 fill-slate-300 shrink-0" />
                        )}
                        <span className="text-[11px] font-semibold text-slate-800 truncate">
                          {suite.name}
                        </span>
                        <ChevronRight
                          className={`w-3 h-3 text-slate-400 transition-transform shrink-0 ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                        />
                      </div>

                      <div className="flex items-center gap-2 text-[9.5px] shrink-0">
                        <span className="text-slate-400 font-mono">
                          {status === "passed" ? suite.duration : status === "running" ? "..." : "--"}
                        </span>
                        <span
                          className={`font-semibold ${
                            status === "passed"
                              ? "text-emerald-600"
                              : status === "running"
                              ? "text-blue-600"
                              : "text-slate-400"
                          }`}
                        >
                          {status === "passed"
                            ? suite.countLabel
                            : status === "running"
                            ? "Running"
                            : "Queued"}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-2 pt-1 border-t border-slate-100 bg-slate-50/60 space-y-1">
                        {suite.assertions.map((assertion) => (
                          <div
                            key={assertion}
                            className="flex items-center gap-1.5 text-[9.5px] text-slate-600 font-mono"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                            <span className="truncate">{assertion}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
