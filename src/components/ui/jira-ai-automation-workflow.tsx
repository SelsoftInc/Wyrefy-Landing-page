"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  GitPullRequest,
  GitBranch,
  FileCode,
  ShieldCheck,
  AlertCircle,
  Clock,
  LayoutGrid,
  Boxes,
  MessageSquare,
  Smartphone,
  CheckCheck,
  Plus,
  Activity,
  Bug,
  Eye,
  ChevronRight,
  Workflow,
  ExternalLink,
} from "lucide-react";

interface JiraAiAutomationWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

// Wyrefy logo mark using /black_wyrefy_logo.png
export function WyrefyMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${className}`}>
      <Image
        src="/black_wyrefy_logo.png"
        alt="Wyrefy"
        width={32}
        height={32}
        className="h-full w-full object-contain object-center"
      />
    </span>
  );
}

// Authentic Jira Software logo mark
export function JiraMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.96 1.05C11.66.74 11.16.74 10.86 1.05L1.08 10.83a3.52 3.52 0 000 4.98l4.4 4.4c.3.3.8.3 1.1 0l9.78-9.78a3.52 3.52 0 000-4.98l-4.4-4.4z"
        fill="#0052CC"
      />
      <path
        d="M22.92 10.83L13.14 1.05c-.3-.3-.8-.3-1.1 0l-4.4 4.4a3.52 3.52 0 000 4.98l9.78 9.78c.3.3.8.3 1.1 0l4.4-4.4a3.52 3.52 0 000-4.98z"
        fill="#2684FF"
      />
    </svg>
  );
}

// GitHub mark
export function GitHubMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function JiraAiAutomationWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: JiraAiAutomationWorkflowProps) {
  // ── Steps: 0 to 7 (8 scenes) ──
  // 0: Scene 1 — Jira Issue Created (BUG-142 appears in Jira)
  // 1: Scene 2 — Jira Connected to Wyrefy (New Jira issue detected & auto-ingested)
  // 2: Scene 3 — AI Issue Analysis (Wyrefy AI analyzes BUG-142)
  // 3: Scene 4 — AI Fix (Files modified: LoginPage.tsx, login.css, auth.ts)
  // 4: Scene 5 — Automated Testing (Sandbox Preview executes mobile login tests)
  // 5: Scene 6 — Testing Success (All tests passed: 4/4)
  // 6: Scene 7 — Create Pull Request (fix/BUG-142-mobile-login -> PR #48 created)
  // 7: Scene 8 — Jira Update (Open -> In Progress -> Resolved, AI comment added)
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Responsive active view on narrow screens ("ai" vs "jira")
  const [mobileActiveView, setMobileActiveView] = useState<"ai" | "jira">("jira");

  // Left AI workspace sub-tabs: "ai" | "files" | "preview" | "pr"
  const [leftTab, setLeftTab] = useState<"ai" | "files" | "preview" | "pr">("ai");

  // Jira status: "Open" | "In Progress" | "Resolved"
  const [jiraStatus, setJiraStatus] = useState<"Open" | "In Progress" | "Resolved">("Open");

  // Realistic cursor coordinate state
  const [cursorPos, setCursorPos] = useState({ x: 80, y: 22 });
  const [isClicking, setIsClicking] = useState(false);

  // Testing interactive state
  const [testProgress, setTestProgress] = useState(0);
  const [mobileLoginSuccess, setMobileLoginSuccess] = useState(false);

  // Element DOM refs for dynamic cursor alignment
  const containerRef = useRef<HTMLDivElement>(null);
  const createIssueBtnRef = useRef<HTMLButtonElement>(null);
  const statusPillRef = useRef<HTMLDivElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Element center calculation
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
        y: Math.min(94, Math.max(6, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  // Update browser bar URL per scene
  useEffect(() => {
    if (step === 0) {
      onUrlChange?.("wyrefy.app/jira-automation");
    } else if (step === 1) {
      onUrlChange?.("wyrefy.app/jira-automation?issue=BUG-142");
    } else if (step === 2) {
      onUrlChange?.("wyrefy.app/jira-automation/analysis");
    } else if (step === 3) {
      onUrlChange?.("wyrefy.app/jira-automation/files/LoginPage.tsx");
    } else if (step === 4 || step === 5) {
      onUrlChange?.("wyrefy.app/jira-automation/preview");
    } else if (step === 6) {
      onUrlChange?.("wyrefy.app/jira-automation/pull/48");
    } else if (step === 7) {
      onUrlChange?.("wyrefy.app/jira-automation/resolved");
    }
  }, [step, onUrlChange]);

  // Restart loop
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setMobileActiveView("jira");
    setLeftTab("ai");
    setJiraStatus("Open");
    setTestProgress(0);
    setMobileLoginSuccess(false);
    setCursorPos({ x: 80, y: 22 });
  }, [clearTimer]);

  // ── Main State Machine Step Progression ──
  useEffect(() => {
    if (!isActive || isPaused || isUserHovering) {
      return;
    }

    // ── STEP 0: Scene 1 — Jira Issue Created (BUG-142) ──
    if (step === 0) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(createIssueBtnRef.current, { x: 88, y: 16 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setCursorPos({ x: 74, y: 32 });
            timeoutRef.current = setTimeout(() => {
              setStep(1);
            }, 1800);
          }, 220);
        }, 550);
      }, 600);
      return clearTimer;
    }

    // ── STEP 1: Scene 2 — Jira Connected & Issue Detected in Wyrefy ──
    if (step === 1) {
      setMobileActiveView("ai");
      setLeftTab("ai");
      setJiraStatus("In Progress");

      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 26, y: 28 });
        timeoutRef.current = setTimeout(() => {
          setStep(2);
        }, 2200);
      }, 500);
      return clearTimer;
    }

    // ── STEP 2: Scene 3 — AI Issue Analysis ──
    if (step === 2) {
      setMobileActiveView("ai");
      setLeftTab("ai");
      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 28, y: 54 });
        timeoutRef.current = setTimeout(() => {
          setStep(3);
        }, 2800);
      }, 500);
      return clearTimer;
    }

    // ── STEP 3: Scene 4 — AI Fix (Files modified: LoginPage.tsx, login.css, auth.ts) ──
    if (step === 3) {
      setMobileActiveView("ai");
      setLeftTab("files");
      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 32, y: 46 });
        timeoutRef.current = setTimeout(() => {
          setStep(4);
        }, 2600);
      }, 500);
      return clearTimer;
    }

    // ── STEP 4: Scene 5 — Automated Testing inside Preview ──
    if (step === 4) {
      setMobileActiveView("ai");
      setLeftTab("preview");
      timeoutRef.current = setTimeout(() => {
        setTestProgress(1);
        timeoutRef.current = setTimeout(() => {
          setTestProgress(2);
          timeoutRef.current = setTimeout(() => {
            setTestProgress(3);
            setMobileLoginSuccess(true);
            timeoutRef.current = setTimeout(() => {
              setStep(5);
            }, 1200);
          }, 800);
        }, 700);
      }, 600);
      return clearTimer;
    }

    // ── STEP 5: Scene 6 — Testing Success (All tests passed) ──
    if (step === 5) {
      setMobileActiveView("ai");
      setLeftTab("preview");
      setTestProgress(4);
      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 30, y: 64 });
        timeoutRef.current = setTimeout(() => {
          setStep(6);
        }, 2200);
      }, 400);
      return clearTimer;
    }

    // ── STEP 6: Scene 7 — Create Pull Request (fix/BUG-142-mobile-login -> PR #48) ──
    if (step === 6) {
      setMobileActiveView("ai");
      setLeftTab("pr");
      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 34, y: 44 });
        timeoutRef.current = setTimeout(() => {
          setStep(7);
        }, 2800);
      }, 500);
      return clearTimer;
    }

    // ── STEP 7: Scene 8 — Jira Update (Open -> In Progress -> Resolved + AI Comment) ──
    if (step === 7) {
      setMobileActiveView("jira");
      setJiraStatus("Resolved");
      timeoutRef.current = setTimeout(() => {
        moveToElement(statusPillRef.current, { x: 88, y: 34 });
        timeoutRef.current = setTimeout(() => {
          setCursorPos({ x: 75, y: 68 });
          timeoutRef.current = setTimeout(() => {
            if (onComplete) {
              onComplete();
            } else {
              restartWorkflow();
            }
          }, 3600);
        }, 800);
      }, 600);
      return clearTimer;
    }

    return clearTimer;
  }, [isActive, isPaused, isUserHovering, step, clearTimer, moveToElement, onComplete, restartWorkflow]);

  // Jump to specific scene directly
  const goToScene = (sceneIndex: number) => {
    clearTimer();
    setStep(sceneIndex);
    if (sceneIndex === 0) {
      setMobileActiveView("jira");
      setLeftTab("ai");
      setJiraStatus("Open");
    } else if (sceneIndex === 1 || sceneIndex === 2) {
      setMobileActiveView("ai");
      setLeftTab("ai");
      setJiraStatus("In Progress");
    } else if (sceneIndex === 3) {
      setMobileActiveView("ai");
      setLeftTab("files");
      setJiraStatus("In Progress");
    } else if (sceneIndex === 4 || sceneIndex === 5) {
      setMobileActiveView("ai");
      setLeftTab("preview");
      setJiraStatus("In Progress");
      setTestProgress(sceneIndex === 5 ? 4 : 2);
      setMobileLoginSuccess(sceneIndex === 5);
    } else if (sceneIndex === 6) {
      setMobileActiveView("ai");
      setLeftTab("pr");
      setJiraStatus("In Progress");
    } else if (sceneIndex === 7) {
      setMobileActiveView("jira");
      setJiraStatus("Resolved");
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans"
    >
      {/* ── Top Wyrefy SaaS Navigation Header (Matching GitHub & GitLab / Build & Validate) ── */}
      <header className="h-7 sm:h-8 bg-white border-b border-slate-200/80 px-2 sm:px-3 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <WyrefyMark className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-800 shrink-0">
            Wyrefy
          </span>
          <span className="text-slate-300 hidden xs:inline shrink-0">/</span>
          <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 truncate max-w-[80px] xs:max-w-[120px] sm:max-w-[180px]">
            web-application
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 shrink-0">
            <JiraMark className="w-2.5 h-2.5" />
            <span className="hidden xs:inline">Jira Automation Active</span>
            <span className="xs:hidden">Jira</span>
          </span>
        </div>

        {/* Global Controls & Flow Indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile view switcher pills (visible only on narrow screens) */}
          <div className="flex md:hidden items-center bg-slate-100 p-0.5 rounded-md text-[8px] font-medium">
            <button
              type="button"
              onClick={() => setMobileActiveView("ai")}
              className={`px-1.5 py-0.5 rounded transition-all ${mobileActiveView === "ai"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-500"
                }`}
            >
              Wyrefy AI
            </button>
            <button
              type="button"
              onClick={() => setMobileActiveView("jira")}
              className={`px-1.5 py-0.5 rounded transition-all ${mobileActiveView === "jira"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-500"
                }`}
            >
              Jira
            </button>
          </div>

          {/* Workflow Sequence Badges (on large screens) */}
          <div className="hidden lg:flex items-center gap-1 text-[8px] font-medium text-slate-500">
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step === 0
                ? "bg-[#0052CC] text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              1. Issue
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step >= 1 && step <= 2
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              2. AI Analysis
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step === 3
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              3. Fix
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step >= 4 && step <= 5
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              4. Test
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step === 6
                ? "bg-purple-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              5. PR
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${step === 7
                ? "bg-emerald-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              6. Resolved
            </span>
          </div>

          {/* Pause / Replay controls */}
          <div className="flex items-center gap-0.5 sm:gap-1 border-l border-slate-200 pl-1.5 sm:pl-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              title={isPaused ? "Play" : "Pause"}
            >
              {isPaused ? <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" /> : <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
            </button>
            <button
              type="button"
              onClick={restartWorkflow}
              className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              title="Restart"
            >
              <RotateCcw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Workspace Body (Responsive Split Layout: Left Wyrefy AI Workspace | Right Jira Software) ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-slate-50/50">
        {/* ══════════════════════════════════════════════════════
            LEFT SIDE: WYREFY AI AUTONOMOUS WORKSPACE
           ══════════════════════════════════════════════════════ */}
        <div
          className={`flex flex-col border-r border-slate-200/90 bg-white transition-all duration-300 overflow-hidden min-h-0 ${mobileActiveView === "ai"
            ? "w-full md:w-1/2 flex"
            : "hidden md:flex md:w-1/2"
            }`}
        >
          {/* Workspace Sub-Header & Mode Tabs */}
          <div className="h-6 sm:h-7 bg-slate-50/80 border-b border-slate-200/80 px-2 flex items-center justify-between shrink-0 text-[8.5px] sm:text-[9px]">
            <div className="flex items-center gap-1 text-slate-600 font-semibold truncate">
              <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600 shrink-0" />
              <span className="truncate">Wyrefy AI Pipeline</span>
            </div>

            {/* Sub-tabs: AI Stream, Files, Preview, PR */}
            <div className="flex items-center gap-0.5 bg-slate-200/70 p-0.5 rounded-md text-[7.5px] sm:text-[8px]">
              <button
                type="button"
                onClick={() => setLeftTab("ai")}
                className={`px-1.5 py-0.5 rounded transition-all font-medium ${leftTab === "ai"
                  ? "bg-white text-slate-800 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                AI Stream
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("files")}
                className={`px-1.5 py-0.5 rounded transition-all font-medium flex items-center gap-1 ${leftTab === "files"
                  ? "bg-white text-slate-800 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                <span>Files</span>
                <span className="w-3 h-3 rounded-full bg-blue-100 text-blue-700 text-[6.5px] flex items-center justify-center font-bold">
                  3
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("preview")}
                className={`px-1.5 py-0.5 rounded transition-all font-medium ${leftTab === "preview"
                  ? "bg-white text-slate-800 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("pr")}
                className={`px-1.5 py-0.5 rounded transition-all font-medium ${leftTab === "pr"
                  ? "bg-white text-slate-800 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
                  }`}
              >
                PR #48
              </button>
            </div>
          </div>

          {/* Left Main Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-2 sm:p-2.5 space-y-2 text-[8px] sm:text-[9px] min-h-0">
            {/* ── Scene 2: Automatic Jira Issue Intake Notification ── */}
            <div className="bg-blue-50/90 border border-blue-200/90 rounded-lg p-2 sm:p-2.5 shadow-2xs space-y-1 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-blue-900 text-[8.5px] sm:text-[9px]">
                  <JiraMark className="w-3 h-3" />
                  <span>New Jira issue detected</span>
                </div>
                <span className="text-[7px] font-mono font-bold text-blue-700 bg-white px-1.5 py-0.2 rounded border border-blue-200">
                  Webhook Event
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-blue-950 font-semibold text-[8px] sm:text-[8.5px]">
                <span className="bg-blue-100 text-blue-800 px-1 rounded font-mono font-bold">BUG-142</span>
                <span className="truncate">Login button not working on mobile</span>
              </div>
              <p className="text-[7px] sm:text-[7.5px] text-blue-700 leading-tight">
                Automatically received by Wyrefy AI · Zero copy-pasting required
              </p>
            </div>

            {/* ── Tab View: AI Stream & Analysis (Scene 3) ── */}
            {leftTab === "ai" && (
              <div className="bg-white rounded-lg border border-slate-200/90 p-2.5 shadow-2xs space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <div className="flex items-center gap-1 font-bold text-slate-900 text-[8.5px] sm:text-[9px]">
                    <Sparkles className="w-3 h-3 text-blue-600" />
                    <span>Analyzing BUG-142</span>
                  </div>
                  <span className="text-[7px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200 font-semibold">
                    Live Diagnostics
                  </span>
                </div>

                {/* Checklist progress */}
                <div className="space-y-1 text-[7.5px] sm:text-[8px] text-slate-700">
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                    <span>Reading issue description</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                    <span>Inspecting project files</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                    <span>Identifying affected login component</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                    <span>Reproducing the issue</span>
                  </div>
                </div>

                {/* AI Diagnostic Message Bubble */}
                <div className="p-2 rounded bg-slate-50 border-l-2 border-l-blue-600 border border-slate-200/80 text-[7.5px] sm:text-[8px] text-slate-700 leading-relaxed italic">
                  &ldquo;I identified an issue with the login form submission on mobile devices. I&apos;m analyzing
                  the responsive layout and button interaction.&rdquo;
                </div>
              </div>
            )}

            {/* ── Tab View: Files & Code Fix (Scene 4) ── */}
            {leftTab === "files" && (
              <div className="bg-white rounded-lg border border-slate-200/90 p-2.5 shadow-2xs space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <div className="flex items-center gap-1 font-bold text-slate-900 text-[8.5px] sm:text-[9px]">
                    <FileCode className="w-3 h-3 text-blue-600" />
                    <span>Modified Files (3)</span>
                  </div>
                  <span className="font-mono text-[7px] text-blue-700 bg-blue-50 px-1 rounded font-bold">
                    Diff Applied
                  </span>
                </div>

                {/* Status updates */}
                <div className="space-y-0.5 text-[7px] sm:text-[7.5px] text-slate-600">
                  <div className="flex items-center gap-1">
                    <Check className="w-2.5 h-2.5 text-emerald-600" /> Fixing mobile button interaction
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-2.5 h-2.5 text-emerald-600" /> Updating responsive styles
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-2.5 h-2.5 text-emerald-600" /> Correcting form submission behavior
                  </div>
                </div>

                {/* Files list */}
                <div className="space-y-1 font-mono text-[7.5px] sm:text-[8px]">
                  <div className="p-1 rounded bg-blue-50 border border-blue-200/80 flex items-center justify-between text-blue-900 font-semibold">
                    <span>LoginPage.tsx</span>
                    <span className="text-emerald-700 font-bold">+12 -2</span>
                  </div>
                  <div className="p-1 rounded bg-slate-50 border border-slate-200 flex items-center justify-between text-slate-800">
                    <span>login.css</span>
                    <span className="text-emerald-700 font-bold">+8 -1</span>
                  </div>
                  <div className="p-1 rounded bg-slate-50 border border-slate-200 flex items-center justify-between text-slate-800">
                    <span>auth.ts</span>
                    <span className="text-emerald-700 font-bold">+4 -0</span>
                  </div>
                </div>

                {/* Code diff */}
                <div className="p-1.5 rounded bg-slate-900 text-slate-200 font-mono text-[7px] space-y-0.5 shadow-inner">
                  <div className="text-rose-400">- pointer-events: none; /* Touch clipping */</div>
                  <div className="text-emerald-400">+ pointer-events: auto;</div>
                  <div className="text-emerald-400">+ touch-action: manipulation;</div>
                </div>
              </div>
            )}

            {/* ── Tab View: Preview & Automated Testing (Scene 5 & 6) ── */}
            {leftTab === "preview" && (
              <div className="bg-white rounded-lg border border-slate-200/90 p-2.5 shadow-2xs space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <div className="flex items-center gap-1 font-bold text-slate-900 text-[8.5px] sm:text-[9px]">
                    <Smartphone className="w-3 h-3 text-emerald-600" />
                    <span>Mobile Preview & Automated Tests</span>
                  </div>
                  <span className="font-mono text-[7px] text-emerald-700 bg-emerald-50 px-1 rounded font-bold">
                    {testProgress === 4 ? "4/4 Passed" : "Executing"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 items-center">
                  {/* Interactive phone frame */}
                  <div className="p-1.5 rounded bg-slate-100 border border-slate-200 text-center space-y-1">
                    <div className="text-[7.5px] font-bold text-slate-700">Mobile (375px)</div>
                    <div className="p-1.5 bg-white rounded border border-slate-200 space-y-1 text-left text-[6.5px]">
                      <div className="px-1 py-0.5 bg-slate-50 rounded border border-slate-200 font-mono truncate text-slate-600">
                        alex@company.com
                      </div>
                      <div className="px-1 py-0.5 bg-slate-50 rounded border border-slate-200 font-mono text-slate-600">
                        ••••••••••••
                      </div>
                      <button
                        type="button"
                        className={`w-full py-0.5 rounded font-bold text-[7px] text-white transition-all ${mobileLoginSuccess ? "bg-emerald-600" : "bg-blue-600"
                          }`}
                      >
                        {mobileLoginSuccess ? "Logged in ✓" : "Log In"}
                      </button>
                    </div>
                  </div>

                  {/* Test assertions */}
                  <div className="space-y-0.5 text-[7px] sm:text-[7.5px]">
                    <div className="flex justify-between p-0.5 rounded bg-slate-50">
                      <span className="text-slate-600">Login submission</span>
                      <span className="text-emerald-600 font-bold">Passed</span>
                    </div>
                    <div className="flex justify-between p-0.5 rounded bg-slate-50">
                      <span className="text-slate-600">Mobile button</span>
                      <span className="text-emerald-600 font-bold">Passed</span>
                    </div>
                    <div className="flex justify-between p-0.5 rounded bg-slate-50">
                      <span className="text-slate-600">Responsive layout</span>
                      <span className="text-emerald-600 font-bold">Passed</span>
                    </div>
                    <div className="flex justify-between p-0.5 rounded bg-slate-50">
                      <span className="text-slate-600">Form validation</span>
                      <span className="text-emerald-600 font-bold">Passed</span>
                    </div>
                  </div>
                </div>

                {step >= 5 && (
                  <div className="p-1.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between text-[7.5px] font-bold">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>All tests passed (4/4 in 1.2s)</span>
                    </div>
                    <span className="text-emerald-700 font-mono text-[7px]">Ready for PR</span>
                  </div>
                )}
              </div>
            )}

            {/* ── Tab View: Pull Request #48 (Scene 7) ── */}
            {leftTab === "pr" && (
              <div className="bg-white rounded-lg border border-slate-200/90 p-2.5 shadow-2xs space-y-1.5 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <div className="flex items-center gap-1 font-bold text-slate-900 text-[8.5px] sm:text-[9px]">
                    <GitHubMark className="w-3 h-3" />
                    <span>Pull Request #48</span>
                  </div>
                  <span className="text-[7px] font-mono text-white bg-[#2da44e] px-1.5 py-0.2 rounded-full font-bold flex items-center gap-0.5">
                    <GitPullRequest className="w-2.5 h-2.5" /> Open
                  </span>
                </div>

                <div className="font-bold text-[8.5px] sm:text-[9px] text-slate-900 leading-snug">
                  Fix mobile login button interaction
                </div>

                <div className="text-[7px] sm:text-[7.5px] text-slate-500 font-mono">
                  merge into <span className="font-bold text-slate-800">main</span> from{" "}
                  <span className="font-bold text-slate-800">fix/BUG-142-mobile-login</span>
                </div>

                <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-100 text-[6.5px] sm:text-[7px] text-center font-mono">
                  <div className="p-1 rounded bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block font-bold">Issue</span>
                    <span className="font-bold text-rose-600">BUG-142</span>
                  </div>
                  <div className="p-1 rounded bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block font-bold">Files</span>
                    <span className="font-bold text-slate-800">3 modified</span>
                  </div>
                  <div className="p-1 rounded bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 block font-bold">Tests</span>
                    <span className="font-bold text-emerald-600">Passed ✓</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Floating Prompt Bar (Matching Screenshot & SaaS UI) */}
          <div className="p-1.5 sm:p-2 border-t border-slate-200/80 bg-white shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-full px-2.5 py-1 shadow-2xs flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600 shrink-0" />
                <span className="text-[7.5px] sm:text-[8.5px] text-slate-500 font-medium truncate">
                  {step === 0 && "Waiting for incoming Jira issue webhook..."}
                  {step === 1 && "Autonomous agent ingested BUG-142..."}
                  {step === 2 && "Analyzing responsive layout & button interaction..."}
                  {step === 3 && "Applying fix to LoginPage.tsx and login.css..."}
                  {step === 4 && "Running automated mobile validation suite..."}
                  {step === 5 && "All 4/4 test assertions passed in sandbox..."}
                  {step === 6 && "Opening GitHub PR #48 with branch..."}
                  {step === 7 && "Jira status updated to Resolved with verified PR..."}
                </span>
              </div>
              <kbd className="hidden sm:inline-block px-1 py-0.2 text-[7.5px] font-mono text-slate-400 bg-white border border-slate-200 rounded">
                ⌘K
              </kbd>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            RIGHT SIDE: AUTHENTIC JIRA SOFTWARE APPLICATION
           ══════════════════════════════════════════════════════ */}
        <div
          className={`flex flex-col bg-[#F4F5F7] transition-all duration-300 overflow-hidden min-h-0 ${mobileActiveView === "jira"
            ? "w-full md:w-1/2 flex"
            : "hidden md:flex md:w-1/2"
            }`}
        >
          {/* Jira Top Bar */}
          <div className="h-6 sm:h-7 bg-[#0052CC] text-white px-2.5 flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-1.5">
              <JiraMark className="w-3 h-3 text-white" />
              <span className="text-[8.5px] sm:text-[9.5px] font-bold tracking-tight">Jira Software</span>
              <span className="text-white/40 text-[8px]">|</span>
              <span className="text-[7.5px] sm:text-[8.5px] text-white/90 font-medium truncate">
                Web Application
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                ref={createIssueBtnRef}
                type="button"
                className="px-1.5 py-0.5 rounded bg-[#0065FF] hover:bg-[#0747A6] text-white text-[7.5px] font-semibold flex items-center gap-0.5 transition-colors shadow-2xs"
              >
                <Plus className="w-2.5 h-2.5" />
                <span>Create</span>
              </button>
              <div className="w-4 h-4 rounded-full bg-white/20 text-[7px] font-bold flex items-center justify-center text-white">
                AM
              </div>
            </div>
          </div>

          {/* Jira Breadcrumb */}
          <div className="bg-white border-b border-slate-200 px-2.5 py-1 flex items-center justify-between shrink-0 text-[7.5px] sm:text-[8.5px] text-slate-500">
            <div className="flex items-center gap-1">
              <span>Projects</span>
              <ChevronRight className="w-2.5 h-2.5 text-slate-400" />
              <span className="text-slate-700">Web App</span>
              <ChevronRight className="w-2.5 h-2.5 text-slate-400" />
              <span className="font-mono font-bold text-slate-900 bg-slate-100 px-1 rounded">
                BUG-142
              </span>
            </div>
            <span className="text-[7px] text-slate-400">Live Atlassian Sync</span>
          </div>

          {/* Jira Main Content Panel */}
          <div className="flex-1 p-2 sm:p-2.5 space-y-2 overflow-y-auto min-h-0 text-[8px] sm:text-[8.5px]">
            {/* Issue Header Card */}
            <div className="bg-white rounded-lg border border-slate-200/90 p-2 sm:p-2.5 shadow-2xs space-y-1.5">
              <div className="flex items-start justify-between gap-1.5">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded bg-rose-50 border border-rose-200 text-rose-700 text-[7px] font-bold font-mono">
                      <Bug className="w-2.5 h-2.5" />
                      BUG-142
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded bg-amber-50 text-amber-700 text-[7px] font-bold border border-amber-200">
                      <AlertCircle className="w-2 h-2 text-rose-500" />
                      High Priority
                    </span>
                  </div>
                  <h3 className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-tight leading-snug">
                    Login button not working on mobile
                  </h3>
                </div>

                {/* Animated Jira Status Pill */}
                <div
                  ref={statusPillRef}
                  className={`shrink-0 px-2 py-0.5 rounded text-[7.5px] sm:text-[8px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1 shadow-2xs ${jiraStatus === "Resolved"
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300 ring-2 ring-emerald-400/30"
                    : jiraStatus === "In Progress"
                      ? "bg-blue-100 text-blue-800 border border-blue-300"
                      : "bg-slate-200 text-slate-700 border border-slate-300"
                    }`}
                >
                  {jiraStatus === "Resolved" ? (
                    <>
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      <span>Resolved</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                      <span>{jiraStatus}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="bg-slate-50 p-1.5 rounded border border-slate-200/70 text-[7.5px] sm:text-[8px] text-slate-700 leading-relaxed font-sans">
                Users are unable to submit the login form on mobile devices after entering their credentials.
              </p>
            </div>

            {/* Development & PR Section */}
            <div className="bg-white rounded-lg border border-slate-200/90 p-2 sm:p-2.5 shadow-2xs space-y-1">
              <div className="font-bold uppercase tracking-wider text-slate-500 text-[7px]">Development</div>
              {step >= 6 ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-emerald-800 bg-emerald-50 p-1.5 rounded border border-emerald-200 text-[7px] sm:text-[7.5px] font-mono">
                    <div className="flex items-center gap-1 font-bold">
                      <GitPullRequest className="w-2.5 h-2.5 text-emerald-600" />
                      <span>PR #48: Fix mobile login button</span>
                    </div>
                    <span className="font-semibold text-emerald-700">Ready for review ✓</span>
                  </div>
                  <div className="flex items-center gap-1 text-[7px] text-slate-500 font-mono pl-1">
                    <GitBranch className="w-2.5 h-2.5 text-slate-400" />
                    <span>fix/BUG-142-mobile-login</span>
                  </div>
                </div>
              ) : (
                <div className="text-[7.5px] text-slate-400 italic">No branch or pull request linked yet</div>
              )}
            </div>

            {/* Activity Stream & Wyrefy AI Comment (Scene 8) */}
            <div className="bg-white rounded-lg border border-slate-200/90 p-2 sm:p-2.5 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between text-[7.5px] font-bold text-slate-700">
                <div className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#0052CC]" />
                  <span>Activity</span>
                </div>
                <span className="text-[7px] text-slate-400 font-normal">Wyrefy Atlassian Sync</span>
              </div>

              {/* Activity entry 1: Created */}
              <div className="flex items-start gap-1.5 text-[7px] sm:text-[7.5px] text-slate-600">
                <div className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-[6.5px] shrink-0 mt-0.5">
                  AM
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Alex Miller (QA Lead)</span> created issue{" "}
                  <span className="font-mono font-semibold text-slate-800">BUG-142</span>
                  <div className="text-[6.5px] text-slate-400">1m ago</div>
                </div>
              </div>

              {/* Activity entry 2: Wyrefy AI Bot Resolution Comment */}
              {step === 7 ? (
                <div className="p-1.5 rounded bg-emerald-50/80 border border-emerald-200 text-emerald-900 space-y-1 animate-in fade-in zoom-in-95 duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 font-bold text-[7.5px] sm:text-[8px] text-emerald-900">
                      <WyrefyMark className="w-2.5 h-2.5" />
                      <span>Wyrefy AI Automation</span>
                      <span className="text-[6.5px] bg-emerald-200/80 text-emerald-950 px-1 py-0.2 rounded font-mono font-bold">
                        VERIFIED FIX
                      </span>
                    </div>
                    <span className="text-[6.5px] text-emerald-700 font-mono">Just now</span>
                  </div>

                  <p className="text-[7px] sm:text-[7.5px] text-emerald-800 leading-snug">
                    &ldquo;Fix implemented and validated. Pull Request created for review.&rdquo;
                  </p>
                </div>
              ) : (
                <div className="p-1 rounded bg-blue-50/60 border border-blue-200/60 text-blue-800 text-[7px] flex items-center justify-between">
                  <span>Wyrefy agent listening for webhook updates...</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Realistic Interactive Animated Cursor ── */}
      <div
        className="pointer-events-none absolute z-50 transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
          transform: "translate(-2px, -2px)",
        }}
      >
        <svg
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 drop-shadow-md transition-transform duration-150 ${isClicking ? "scale-90" : "scale-100"
            }`}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {isClicking && (
          <span className="absolute -top-1 -left-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />
        )}
      </div>
    </div>
  );
}
