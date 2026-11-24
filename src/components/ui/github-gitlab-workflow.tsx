"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  FileText,
  GitBranch,
  Terminal,
  ChevronDown,
  Check,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  GitPullRequest,
  GitCommit,
  GitMerge,
  Folder,
  FileCode,
  ShieldCheck,
  Code2,
  CheckCheck,
  ArrowUp,
  Cpu,
} from "lucide-react";

interface GithubGitlabWorkflowProps {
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

// GitHub Mark SVG for authentic GitHub panel header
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

const PROMPT_USER = "Add a dark mode toggle to the dashboard and update the settings page.";
const COMMIT_MESSAGE = "Add dark mode toggle and settings";
const PR_TITLE = "Add dark mode toggle";
const PR_DESCRIPTION = "Implements dark mode toggle functionality across the dashboard and settings page.";

export function GithubGitlabWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: GithubGitlabWorkflowProps) {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Left Workspace Tab: "changes" | "files" | "terminal"
  const [leftTab, setLeftTab] = useState<"changes" | "files" | "terminal">("changes");

  // Mobile active subview toggle ("ai" vs "github") when screen is very narrow
  const [mobileActiveView, setMobileActiveView] = useState<"ai" | "github">("ai");

  // User input simulation state
  const [inputText, setInputText] = useState("");
  const [hasPromptSent, setHasPromptSent] = useState(false);

  // GitHub panel state
  const [currentBranch, setCurrentBranch] = useState("main");
  const [isBranchDropdownOpen, setIsBranchDropdownOpen] = useState(false);
  const [branchCreatedToast, setBranchCreatedToast] = useState(false);
  const [githubView, setGithubView] = useState<"repo" | "commit" | "pr_form" | "pr_view">("repo");
  const [isMergeModalOpen, setIsMergeModalOpen] = useState(false);
  const [isMerged, setIsMerged] = useState(false);

  // Cursor state
  const [cursorPos, setCursorPos] = useState({ x: 28, y: 78 });
  const [isClicking, setIsClicking] = useState(false);

  // DOM Refs for dynamic cursor alignment
  const containerRef = useRef<HTMLDivElement>(null);
  const promptInputRef = useRef<HTMLInputElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const branchDropdownBtnRef = useRef<HTMLButtonElement>(null);
  const newBranchOptionRef = useRef<HTMLDivElement>(null);
  const commitBtnRef = useRef<HTMLButtonElement>(null);
  const submitPrBtnRef = useRef<HTMLButtonElement>(null);
  const mergePrBtnRef = useRef<HTMLButtonElement>(null);
  const confirmMergeBtnRef = useRef<HTMLButtonElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Precision element center targeting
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
        x: Math.min(97, Math.max(3, Math.round(x * 10) / 10)),
        y: Math.min(95, Math.max(3, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  // Update URL in browser pill
  useEffect(() => {
    if (step === 0 || step === 1) {
      onUrlChange?.("wyrefy.app/github-gitlab");
    } else if (step === 2 || step === 3) {
      onUrlChange?.("wyrefy.app/github-gitlab?repo=dashboard-app");
    } else if (step === 4) {
      onUrlChange?.("wyrefy.app/github-gitlab?branch=feature/dark-mode");
    } else if (step >= 5 && step <= 7) {
      onUrlChange?.("wyrefy.app/github-gitlab?pull=24");
    } else if (step === 8) {
      onUrlChange?.("wyrefy.app/github-gitlab?pull=24&status=merged");
    }
  }, [step, onUrlChange]);

  // Restart loop
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setLeftTab("changes");
    setMobileActiveView("ai");
    setInputText("");
    setHasPromptSent(false);
    setCurrentBranch("main");
    setIsBranchDropdownOpen(false);
    setBranchCreatedToast(false);
    setGithubView("repo");
    setIsMergeModalOpen(false);
    setIsMerged(false);
    setCursorPos({ x: 28, y: 78 });
    setIsClicking(false);
  }, [clearTimer]);

  // Main animated step machine
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => {
        restartWorkflow();
      }, 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    // ── STEP 0: Scene 1 — AI Workspace typing ──
    if (step === 0) {
      setMobileActiveView("ai");
      moveToElement(promptInputRef.current, { x: 25, y: 78 });
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        charIdx += 2;
        if (charIdx <= PROMPT_USER.length) {
          setInputText(PROMPT_USER.slice(0, charIdx));
        } else {
          clearInterval(typeInterval);
          setInputText(PROMPT_USER);
          timeoutRef.current = setTimeout(() => {
            // Move cursor to Send button
            moveToElement(sendBtnRef.current, { x: 42, y: 78 });
            timeoutRef.current = setTimeout(() => {
              setIsClicking(true);
              timeoutRef.current = setTimeout(() => {
                setIsClicking(false);
                setHasPromptSent(true);
                setStep(1);
              }, 250);
            }, 600);
          }, 400);
        }
      }, 35);

      return () => {
        clearInterval(typeInterval);
        clearTimer();
      };
    }

    // ── STEP 1: Scene 1b — AI responds and modifies files in Changes tab ──
    if (step === 1) {
      setHasPromptSent(true);
      timeoutRef.current = setTimeout(() => {
        setStep(2);
      }, 1800);
      return clearTimer;
    }

    // ── STEP 2: Scene 2 — GitHub Repository View (dashboard-app main branch) ──
    if (step === 2) {
      setMobileActiveView("github");
      setGithubView("repo");
      setCurrentBranch("main");
      timeoutRef.current = setTimeout(() => {
        moveToElement(branchDropdownBtnRef.current, { x: 57, y: 24 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setIsBranchDropdownOpen(true);
            setStep(3);
          }, 250);
        }, 700);
      }, 800);
      return clearTimer;
    }

    // ── STEP 3: Scene 3 — Create Branch "feature/dark-mode-toggle" ──
    if (step === 3) {
      setMobileActiveView("github");
      setIsBranchDropdownOpen(true);
      timeoutRef.current = setTimeout(() => {
        moveToElement(newBranchOptionRef.current, { x: 62, y: 38 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setIsBranchDropdownOpen(false);
            setCurrentBranch("feature/dark-mode-toggle");
            setBranchCreatedToast(true);

            timeoutRef.current = setTimeout(() => {
              setBranchCreatedToast(false);
              setStep(4);
            }, 1200);
          }, 250);
        }, 700);
      }, 600);
      return clearTimer;
    }

    // ── STEP 4: Scene 4 — Commit Changes (Add dark mode toggle and settings) ──
    if (step === 4) {
      setMobileActiveView("github");
      setGithubView("commit");
      timeoutRef.current = setTimeout(() => {
        moveToElement(commitBtnRef.current, { x: 88, y: 37 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            timeoutRef.current = setTimeout(() => {
              setStep(5);
            }, 900);
          }, 250);
        }, 800);
      }, 700);
      return clearTimer;
    }

    // ── STEP 5: Scene 5 — Raise Pull Request Form & Click Submit ──
    if (step === 5) {
      setMobileActiveView("github");
      setGithubView("pr_form");
      timeoutRef.current = setTimeout(() => {
        moveToElement(submitPrBtnRef.current, { x: 88, y: 72 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            timeoutRef.current = setTimeout(() => {
              setStep(6);
            }, 600);
          }, 250);
        }, 900);
      }, 900);
      return clearTimer;
    }

    // ── STEP 6: Scene 6 — Pull Request Review (#24 Open, AI Review completed) ──
    if (step === 6) {
      setMobileActiveView("github");
      setGithubView("pr_view");
      setIsMerged(false);
      timeoutRef.current = setTimeout(() => {
        moveToElement(mergePrBtnRef.current, { x: 64, y: 74 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setIsMergeModalOpen(true);
            setStep(7);
          }, 250);
        }, 800);
      }, 1600);
      return clearTimer;
    }

    // ── STEP 7: Scene 7 — Merge Pull Request Confirmation & Transition ──
    if (step === 7) {
      setMobileActiveView("github");
      setIsMergeModalOpen(true);
      timeoutRef.current = setTimeout(() => {
        moveToElement(confirmMergeBtnRef.current, { x: 74, y: 56 });
        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setIsMergeModalOpen(false);
            setIsMerged(true);
            timeoutRef.current = setTimeout(() => {
              setStep(8);
            }, 800);
          }, 250);
        }, 700);
      }, 600);
      return clearTimer;
    }

    // ── STEP 8: Scene 8 — Final State Showcase & Auto-Loop ──
    if (step === 8) {
      setIsMerged(true);
      moveToElement(null, { x: 92, y: 90 });
      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 3500);
      return clearTimer;
    }
  }, [
    isActive,
    isPaused,
    step,
    moveToElement,
    clearTimer,
    restartWorkflow,
    onComplete,
  ]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans"
    >
      {/* ── Top Wyrefy Navigation Bar (Light Clean SaaS) ── */}
      <header className="h-7 sm:h-8 bg-white border-b border-slate-200/80 px-2 sm:px-3 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <WyrefyMark className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-800 shrink-0">
            Wyrefy
          </span>
          <span className="text-slate-300 hidden xs:inline shrink-0">/</span>
          <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 truncate max-w-[80px] xs:max-w-[120px] sm:max-w-[180px]">
            dashboard-app
          </span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-semibold bg-blue-50 text-blue-600 border border-blue-200/80 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="hidden xs:inline">Sandbox Active</span>
            <span className="xs:hidden">Live</span>
          </span>
        </div>

        {/* Global Controls & Flow Indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile view switch pills (visible only on small screens) */}
          <div className="flex md:hidden items-center bg-slate-100 p-0.5 rounded-md text-[8px] font-medium">
            <button
              type="button"
              onClick={() => setMobileActiveView("ai")}
              className={`px-1.5 py-0.5 rounded transition-all ${
                mobileActiveView === "ai"
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-500"
              }`}
            >
              AI Chat
            </button>
            <button
              type="button"
              onClick={() => setMobileActiveView("github")}
              className={`px-1.5 py-0.5 rounded transition-all ${
                mobileActiveView === "github"
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-500"
              }`}
            >
              GitHub
            </button>
          </div>

          {/* Workflow Sequence Badges (on medium+ screens) */}
          <div className="hidden lg:flex items-center gap-1 text-[8px] font-medium text-slate-500">
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${
                step <= 1
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              1. AI Dev
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${
                step >= 2 && step <= 3
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              2. Branch
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${
                step === 4
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              3. Commit
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${
                step === 5 || step === 6
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              4. PR & Review
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-1.5 py-0.5 rounded transition-colors ${
                step >= 7
                  ? "bg-emerald-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              5. Merge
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
              {isPaused ? <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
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

      {/* ── Main Workspace Body (Responsive Split Layout: Left Wyrefy AI | Right GitHub Repo) ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-slate-50/50">
        {/* ══════════════════════════════════════════════════════
            LEFT SIDE: WYREFY AI CHAT & CODING WORKSPACE
           ══════════════════════════════════════════════════════ */}
        <div
          className={`flex flex-col border-r border-slate-200/90 bg-white transition-all duration-300 overflow-hidden ${
            mobileActiveView === "ai"
              ? "w-full md:w-1/2 flex"
              : "hidden md:flex md:w-1/2"
          }`}
        >
          {/* Workspace Sub-Header / Tabs */}
          <div className="h-6 sm:h-7 bg-slate-50/80 border-b border-slate-200/80 px-2 flex items-center justify-between shrink-0 text-[8.5px] sm:text-[9px]">
            <div className="flex items-center gap-1 text-slate-600 font-semibold truncate">
              <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600 shrink-0" />
              <span className="truncate">Wyrefy AI Workspace</span>
            </div>

            {/* Tabs: Changes, Files, Terminal */}
            <div className="flex items-center gap-0.5 bg-slate-200/70 p-0.5 rounded-md text-[7.5px] sm:text-[8.5px]">
              <button
                type="button"
                onClick={() => setLeftTab("changes")}
                className={`px-1 sm:px-1.5 py-0.5 rounded transition-all font-medium flex items-center gap-1 ${
                  leftTab === "changes"
                    ? "bg-white text-slate-800 shadow-2xs font-semibold"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <span>Changes</span>
                <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-blue-100 text-blue-700 text-[6.5px] sm:text-[7px] flex items-center justify-center font-bold">
                  3
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("files")}
                className={`px-1 sm:px-1.5 py-0.5 rounded transition-all font-medium ${
                  leftTab === "files"
                    ? "bg-white text-slate-800 shadow-2xs font-semibold"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Files
              </button>
              <button
                type="button"
                onClick={() => setLeftTab("terminal")}
                className={`px-1 sm:px-1.5 py-0.5 rounded transition-all font-medium hidden xs:inline-block ${
                  leftTab === "terminal"
                    ? "bg-white text-slate-800 shadow-2xs font-semibold"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Terminal
              </button>
            </div>
          </div>

          {/* Left Upper Area: Scrollable Chat Activity */}
          <div className="flex-1 overflow-y-auto p-2 sm:p-2.5 space-y-1.5 sm:space-y-2 text-[8px] sm:text-[9px] scrollbar-none">
            {/* User message */}
            {hasPromptSent ? (
              <div className="flex justify-end animate-in fade-in duration-200">
                <div className="max-w-[92%] sm:max-w-[90%] bg-blue-50 border border-blue-200/80 text-blue-950 rounded-xl rounded-tr-xs px-2 sm:px-2.5 py-1 sm:py-1.5 shadow-2xs leading-relaxed font-medium text-[8px] sm:text-[9px]">
                  {PROMPT_USER}
                </div>
              </div>
            ) : (
              <div className="h-24 sm:h-28 flex flex-col justify-center items-center text-center">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center mb-1 text-blue-600 shadow-2xs">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="text-[9px] sm:text-[10px] font-bold text-slate-800">
                  Wyrefy Cloud AI
                </div>
                <p className="text-[7.5px] sm:text-[8px] text-slate-400 max-w-[180px]">
                  Autonomous developer workspace connected to GitHub
                </p>
              </div>
            )}

            {/* AI Response and progress */}
            {hasPromptSent && (
              <div className="space-y-1 sm:space-y-1.5 animate-in fade-in duration-300">
                <div className="flex items-center gap-1 text-[7.5px] sm:text-[8px] text-slate-500">
                  <WyrefyMark className="w-2.5 h-2.5 shrink-0" />
                  <span className="font-semibold text-slate-700">Wyrefy Agent</span>
                  <span>·</span>
                  <span className="text-emerald-600 font-mono">
                    {step >= 2 ? "Changes applied" : "Analyzing repository..."}
                  </span>
                </div>

                <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-1.5 sm:p-2 space-y-1 sm:space-y-1.5">
                  <div className="flex items-center justify-between text-[7.5px] sm:text-[8px] font-bold text-slate-700 uppercase tracking-wider">
                    <span>Active Workflow</span>
                    <span className="text-blue-600 font-mono text-[7px] sm:text-[7.5px]">
                      {step >= 8 ? "Merged to main" : step >= 4 ? "Git synchronized" : "Modifying files"}
                    </span>
                  </div>

                  {/* Task checklist */}
                  <div className="space-y-0.5 sm:space-y-1 text-[7.5px] sm:text-[8px]">
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      <span className="text-slate-700 font-medium truncate">
                        Add DarkModeToggle component to Dashboard.tsx
                      </span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      <span className="text-slate-700 font-medium truncate">
                        Update appearance preference in Settings.tsx
                      </span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      <span className="text-slate-700 font-medium truncate">
                        Configure CSS variables in theme.css
                      </span>
                    </div>
                  </div>
                </div>

                {/* Changes Tab File List Inside Left Area */}
                <div className="bg-white border border-slate-200/90 rounded-lg p-1.5 sm:p-2 space-y-1 shadow-2xs">
                  <div className="flex items-center justify-between text-[7.5px] sm:text-[8px] text-slate-500 pb-1 border-b border-slate-100">
                    <span className="font-bold text-slate-700">Modified Files (3)</span>
                    <span className="font-mono text-emerald-600 font-medium">+48 -6 lines</span>
                  </div>

                  <div className="space-y-1 font-mono text-[7px] sm:text-[8px]">
                    <div className="flex items-center justify-between px-1.5 py-0.5 rounded bg-amber-50/60 border border-amber-200/50">
                      <div className="flex items-center gap-1 text-slate-700 truncate min-w-0">
                        <FileCode className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                        <span className="truncate">src/components/Dashboard.tsx</span>
                      </div>
                      <span className="text-amber-600 font-semibold shrink-0 ml-1">MODIFIED</span>
                    </div>

                    <div className="flex items-center justify-between px-1.5 py-0.5 rounded bg-amber-50/60 border border-amber-200/50">
                      <div className="flex items-center gap-1 text-slate-700 truncate min-w-0">
                        <FileCode className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                        <span className="truncate">src/pages/Settings.tsx</span>
                      </div>
                      <span className="text-amber-600 font-semibold shrink-0 ml-1">MODIFIED</span>
                    </div>

                    <div className="flex items-center justify-between px-1.5 py-0.5 rounded bg-emerald-50/60 border border-emerald-200/50">
                      <div className="flex items-center gap-1 text-slate-700 truncate min-w-0">
                        <FileCode className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                        <span className="truncate">src/styles/theme.css</span>
                      </div>
                      <span className="text-emerald-600 font-semibold shrink-0 ml-1">UPDATED</span>
                    </div>
                  </div>
                </div>

                {/* Status completion notice */}
                {step >= 8 && (
                  <div className="p-1.5 sm:p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[7.5px] sm:text-[8.5px] font-medium flex items-center gap-1.5 animate-in fade-in duration-300">
                    <CheckCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                    <span className="leading-tight">
                      Task completed! Dark mode toggle and settings changes merged into main branch.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Left Bottom: AI Prompt Input */}
          <div className="p-1.5 sm:p-2 border-t border-slate-200/80 bg-white shrink-0">
            <div
              className={`relative rounded-lg border transition-all duration-200 bg-white shadow-2xs ${
                step === 0 ? "border-blue-500 ring-1 ring-blue-500/20" : "border-slate-200/90"
              } p-1 sm:p-1.5`}
            >
              <input
                ref={promptInputRef}
                type="text"
                value={inputText}
                readOnly
                placeholder="Ask Wyrefy AI to modify files or git workflow..."
                className="w-full text-[8px] sm:text-[8.5px] text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none pr-7"
              />

              <div className="flex items-center justify-between pt-1 mt-0.5 border-t border-slate-100/80">
                <div className="flex items-center gap-0.5 text-[7px] sm:text-[7.5px] text-slate-500 bg-slate-50 border border-slate-200/80 px-1 py-0.2 rounded-full">
                  <Cpu className="w-2 h-2 text-slate-600 shrink-0" />
                  <span className="font-medium text-slate-700">Claude 3.7 Sonnet</span>
                </div>

                <button
                  ref={sendBtnRef}
                  type="button"
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center transition-all ${
                    inputText.length > 0 ? "bg-slate-900 text-white scale-105" : "bg-slate-100 text-slate-400"
                  }`}
                >
                  <ArrowUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            RIGHT SIDE: GITHUB REPOSITORY & PULL REQUEST INTERFACE
           ══════════════════════════════════════════════════════ */}
        <div
          className={`flex flex-col bg-slate-50/50 transition-all duration-300 overflow-hidden ${
            mobileActiveView === "github"
              ? "w-full md:w-1/2 flex"
              : "hidden md:flex md:w-1/2"
          }`}
        >
          {/* GitHub Header Bar */}
          <div className="h-6 sm:h-7 bg-[#24292f] text-white px-2 sm:px-2.5 flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
              <GitHubMark className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white shrink-0" />
              <span className="font-semibold text-[8.5px] sm:text-[9.5px] tracking-tight truncate">wyrefy-org</span>
              <span className="text-slate-400 text-[8px] sm:text-[9px] shrink-0">/</span>
              <span className="font-bold text-[8.5px] sm:text-[9.5px] text-white truncate">dashboard-app</span>
              <span className="text-[6.5px] sm:text-[7.5px] font-mono px-1 py-0.2 rounded border border-slate-600 text-slate-300 ml-0.5 shrink-0 hidden xs:inline">
                Public
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[7.5px] sm:text-[8px] text-slate-300 shrink-0">
              <span className="inline-flex items-center gap-0.5">
                <GitBranch className="w-2.5 h-2.5 shrink-0" />
                <span className="font-mono text-slate-200 truncate max-w-[80px] sm:max-w-[120px]">{currentBranch}</span>
              </span>
            </div>
          </div>

          {/* GitHub Sub-navigation */}
          <div className="bg-white border-b border-slate-200/90 px-2 sm:px-2.5 py-1 flex items-center justify-between shrink-0 text-[8px] sm:text-[8.5px]">
            <div className="flex items-center gap-2 sm:gap-3 font-medium text-slate-600">
              <span className="flex items-center gap-1 text-slate-900 font-semibold border-b-2 border-orange-500 pb-0.5 -mb-1">
                <Code2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-700" />
                Code
              </span>
              <span
                className={`flex items-center gap-1 transition-colors ${
                  step >= 5 ? "text-slate-900 font-bold" : "text-slate-500"
                }`}
              >
                <GitPullRequest className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span>PRs</span>
                {step >= 5 && (
                  <span className="px-1 rounded-full bg-slate-200 text-slate-800 text-[6.5px] sm:text-[7px] font-bold">
                    1
                  </span>
                )}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-500">
                <ShieldCheck className="w-3 h-3" />
                Security
              </span>
            </div>

            {/* Branch Selector Dropdown Button */}
            <div className="relative shrink-0">
              <button
                ref={branchDropdownBtnRef}
                type="button"
                className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md border text-[7.5px] sm:text-[8px] font-medium transition-all ${
                  isBranchDropdownOpen
                    ? "bg-slate-100 border-slate-400 text-slate-900"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-700"
                }`}
              >
                <GitBranch className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-slate-500 shrink-0" />
                <span className="font-mono font-semibold truncate max-w-[70px] sm:max-w-[100px]">
                  {currentBranch}
                </span>
                <ChevronDown className="w-2 h-2 text-slate-400 shrink-0" />
              </button>

              {/* Branch Dropdown Menu (Scene 3) */}
              {isBranchDropdownOpen && (
                <div className="absolute top-full right-0 sm:left-0 mt-1 w-44 sm:w-48 bg-white border border-slate-200 rounded-lg shadow-xl z-30 p-1 text-[7.5px] sm:text-[8px] animate-in fade-in duration-150">
                  <div className="font-bold text-slate-700 px-1.5 py-0.5 border-b border-slate-100 flex items-center justify-between">
                    <span>Switch branches</span>
                    <span className="text-slate-400 text-[6.5px] sm:text-[7px]">2 branches</span>
                  </div>

                  <div className="py-0.5">
                    <div className="flex items-center justify-between px-1.5 py-1 rounded hover:bg-slate-50 text-slate-600">
                      <div className="flex items-center gap-1 font-mono">
                        <Check className="w-2 h-2 text-slate-400" />
                        <span>main</span>
                      </div>
                      <span className="text-[6.5px] text-slate-400">default</span>
                    </div>

                    <div
                      ref={newBranchOptionRef}
                      className={`flex items-center justify-between px-1.5 py-1 rounded transition-colors ${
                        step === 3
                          ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200"
                          : "hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-1 font-mono truncate">
                        <GitBranch className="w-2 h-2 text-blue-600 shrink-0" />
                        <span className="truncate">feature/dark-mode-toggle</span>
                      </div>
                      <span className="text-[6.5px] bg-blue-100 text-blue-700 px-1 rounded font-bold shrink-0 ml-1">
                        NEW
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Branch created success toast */}
          {branchCreatedToast && (
            <div className="mx-2 mt-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-[7.5px] sm:text-[8px] font-semibold flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
              <span className="truncate">Branch created: feature/dark-mode-toggle</span>
            </div>
          )}

          {/* GitHub Panel Content Body */}
          <div className="flex-1 overflow-y-auto p-2 sm:p-2.5 text-[8px] sm:text-[8.5px] space-y-1.5 sm:space-y-2 scrollbar-none">
            {/* ── VIEW 1: REPOSITORY HOME (Scene 2 & 3) ── */}
            {githubView === "repo" && (
              <div className="space-y-1.5 sm:space-y-2 animate-in fade-in duration-200">
                {/* Recent Commit Banner */}
                <div className="p-1 sm:p-1.5 bg-slate-100/90 border border-slate-200/80 rounded-md flex items-center justify-between text-[7.5px] sm:text-[8px]">
                  <div className="flex items-center gap-1 sm:gap-1.5 text-slate-700 truncate min-w-0">
                    <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-slate-800 text-white flex items-center justify-center text-[6.5px] font-bold shrink-0">
                      W
                    </div>
                    <span className="font-semibold shrink-0">Wyrefy AI</span>
                    <span className="text-slate-500 truncate">Initial setup and clean dashboard layout</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 font-mono text-[6.5px] sm:text-[7px] shrink-0 ml-1">
                    <span>9b2f4c1</span>
                    <span>·</span>
                    <span>2m ago</span>
                  </div>
                </div>

                {/* Repository File Tree */}
                <div className="bg-white border border-slate-200/90 rounded-md overflow-hidden text-[7.5px] sm:text-[8px]">
                  <div className="px-2 py-1 bg-slate-50 border-b border-slate-200/80 font-bold text-slate-700 flex items-center justify-between">
                    <span>Repository Files</span>
                    <span className="font-mono text-slate-400 font-normal truncate max-w-[120px]">branch: {currentBranch}</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    <div className="px-2 py-1 flex items-center justify-between hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 text-slate-700 truncate">
                        <Folder className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-500 shrink-0" />
                        <span className="truncate">src/components</span>
                      </div>
                      <span className="text-slate-400 text-[6.5px] sm:text-[7px] shrink-0 ml-1">Add Dashboard.tsx</span>
                    </div>

                    <div className="px-2 py-1 flex items-center justify-between hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 text-slate-700 truncate">
                        <Folder className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-500 shrink-0" />
                        <span className="truncate">src/pages</span>
                      </div>
                      <span className="text-slate-400 text-[6.5px] sm:text-[7px] shrink-0 ml-1">Update Settings.tsx</span>
                    </div>

                    <div className="px-2 py-1 flex items-center justify-between hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 text-slate-700 truncate">
                        <Folder className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-500 shrink-0" />
                        <span className="truncate">src/styles</span>
                      </div>
                      <span className="text-slate-400 text-[6.5px] sm:text-[7px] shrink-0 ml-1">Update theme.css</span>
                    </div>

                    <div className="px-2 py-1 flex items-center justify-between hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 text-slate-700 truncate">
                        <FileCode className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-400 shrink-0" />
                        <span className="truncate">package.json</span>
                      </div>
                      <span className="text-slate-400 text-[6.5px] sm:text-[7px] shrink-0 ml-1">Dependencies</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── VIEW 2: COMMIT CHANGES VIEW (Scene 4) ── */}
            {githubView === "commit" && (
              <div className="space-y-1.5 sm:space-y-2 animate-in fade-in duration-200">
                <div className="bg-white border border-slate-200/90 rounded-md p-1.5 sm:p-2 space-y-1 sm:space-y-1.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-[8px] sm:text-[9px] text-slate-800 truncate">
                      Commit staged changes to branch
                    </span>
                    <span className="font-mono text-[7px] sm:text-[8px] text-blue-600 bg-blue-50 px-1 py-0.2 rounded font-semibold shrink-0">
                      feature/dark-mode
                    </span>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1 font-mono text-[7.5px] sm:text-[8px] bg-slate-50 p-1 sm:p-1.5 rounded border border-slate-200/70">
                    <div className="text-slate-500 font-bold mb-0.5 uppercase text-[6.5px] sm:text-[7px]">
                      Staged Files for Commit:
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>• Dashboard.tsx</span>
                      <span className="text-emerald-600 font-semibold">+22 -2</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>• Settings.tsx</span>
                      <span className="text-emerald-600 font-semibold">+18 -4</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span>• theme.css</span>
                      <span className="text-emerald-600 font-semibold">+8 -0</span>
                    </div>
                  </div>

                  {/* Commit message box */}
                  <div className="space-y-0.5">
                    <div className="text-[7px] sm:text-[7.5px] font-semibold text-slate-600">Commit Message</div>
                    <div className="p-1 sm:p-1.5 rounded bg-slate-100 border border-slate-200 font-mono text-[7.5px] sm:text-[8px] text-slate-800 truncate">
                      {COMMIT_MESSAGE}
                    </div>
                  </div>

                  {/* Commit action button */}
                  <div className="flex justify-end pt-0.5">
                    <button
                      ref={commitBtnRef}
                      type="button"
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-[#2da44e] hover:bg-[#2c974b] text-white text-[7.5px] sm:text-[8px] font-bold shadow-xs flex items-center gap-1"
                    >
                      <GitCommit className="w-2 sm:w-2.5 sm:h-2.5" />
                      <span>Commit to feature branch</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── VIEW 3: PULL REQUEST FORM (Scene 5) ── */}
            {githubView === "pr_form" && (
              <div className="space-y-1.5 sm:space-y-2 animate-in fade-in duration-200">
                {/* Branch comparison bar */}
                <div className="p-1 sm:p-1.5 bg-blue-50/70 border border-blue-200/80 rounded-md flex items-center gap-1 sm:gap-1.5 text-[7.5px] sm:text-[8px] text-slate-700 truncate">
                  <GitPullRequest className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600 shrink-0" />
                  <span className="shrink-0">Compare:</span>
                  <span className="font-mono bg-white px-1 rounded border border-slate-200 font-bold text-slate-800 shrink-0">
                    base: main
                  </span>
                  <span className="shrink-0">←</span>
                  <span className="font-mono bg-white px-1 rounded border border-slate-200 font-bold text-blue-600 truncate">
                    compare: feature/dark-mode-toggle
                  </span>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-md p-1.5 sm:p-2 space-y-1 sm:space-y-1.5 shadow-2xs">
                  <div className="space-y-0.5">
                    <div className="text-[7px] sm:text-[7.5px] font-bold text-slate-600 uppercase">PR Title</div>
                    <div className="p-1 rounded bg-slate-50 border border-slate-200 font-medium text-[8px] sm:text-[8.5px] text-slate-800">
                      {PR_TITLE}
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-[7px] sm:text-[7.5px] font-bold text-slate-600 uppercase">Description</div>
                    <div className="p-1 sm:p-1.5 rounded bg-slate-50 border border-slate-200 text-[7.5px] sm:text-[8px] text-slate-700 leading-relaxed">
                      {PR_DESCRIPTION}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[7px] sm:text-[7.5px] text-slate-500 pt-0.5 border-t border-slate-100">
                    <span className="truncate">Changed files: 3 · Commits: 1</span>
                    <button
                      ref={submitPrBtnRef}
                      type="button"
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-[#2da44e] hover:bg-[#2c974b] text-white text-[7.5px] sm:text-[8px] font-bold shadow-xs flex items-center gap-1 shrink-0 ml-1"
                    >
                      <GitPullRequest className="w-2 sm:w-2.5 sm:h-2.5" />
                      <span>Create PR</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── VIEW 4: PULL REQUEST REVIEW & MERGE (Scene 6, 7, 8) ── */}
            {githubView === "pr_view" && (
              <div className="space-y-1.5 sm:space-y-2 animate-in fade-in duration-200">
                {/* PR Header */}
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[10px] sm:text-[11px] font-bold text-slate-900 tracking-tight truncate">
                      Add dark mode toggle <span className="text-slate-400 font-normal">#24</span>
                    </h3>
                  </div>

                  {/* PR Status badge */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    {isMerged ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.2 sm:py-0.5 rounded-full bg-[#8250df] text-white text-[7px] sm:text-[7.5px] font-bold uppercase tracking-wider">
                        <GitMerge className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                        Merged
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.2 sm:py-0.5 rounded-full bg-[#2da44e] text-white text-[7px] sm:text-[7.5px] font-bold uppercase tracking-wider">
                        <GitPullRequest className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                        Open
                      </span>
                    )}

                    <span className="text-[7px] sm:text-[7.5px] text-slate-500 truncate">
                      merge into <span className="font-mono text-slate-800 font-semibold">main</span> from <span className="font-mono text-slate-800 font-semibold">feature/dark-mode</span>
                    </span>
                  </div>
                </div>

                {/* AI Review Summary Box (Scene 6) */}
                <div className="p-1.5 sm:p-2 rounded-md bg-emerald-50/70 border border-emerald-200 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between text-[7.5px] sm:text-[8px]">
                    <div className="flex items-center gap-1 text-emerald-800 font-bold">
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 shrink-0" />
                      <span>AI Review completed</span>
                    </div>
                    <span className="text-emerald-700 text-[6.5px] sm:text-[7px] font-mono font-semibold">
                      Passed 1.4s
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 text-[7px] sm:text-[7.5px] text-emerald-700 pl-3.5 sm:pl-4 flex-wrap">
                    <span>✓ No issues found</span>
                    <span>✓ Types verified</span>
                    <span>✓ Approved</span>
                  </div>
                </div>

                {/* Merge Action Box */}
                {!isMerged ? (
                  <div className="p-1.5 sm:p-2 rounded-md bg-white border border-slate-200/90 space-y-1 sm:space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between text-[7.5px] sm:text-[8px]">
                      <div className="flex items-center gap-1 text-slate-700 font-semibold">
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
                        <span>All checks passed</span>
                      </div>
                      <span className="text-[6.5px] sm:text-[7px] text-slate-400">1 check passed</span>
                    </div>

                    <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-1">
                      <button
                        ref={mergePrBtnRef}
                        type="button"
                        className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-[#2da44e] hover:bg-[#2c974b] text-white text-[7.5px] sm:text-[8px] font-bold shadow-xs flex items-center gap-1 transition-all shrink-0"
                      >
                        <GitMerge className="w-2 sm:w-2.5 sm:h-2.5" />
                        <span>Merge pull request</span>
                      </button>
                      <span className="text-[6.5px] sm:text-[7px] text-slate-400 truncate hidden xs:inline">
                        Squash & merge
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Scene 8: Merged Successfully Banner */
                  <div className="p-1.5 sm:p-2 rounded-md bg-purple-50 border border-purple-200/90 space-y-0.5 sm:space-y-1 text-purple-900 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center gap-1.5 text-[8px] sm:text-[8.5px] font-bold">
                      <GitMerge className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#8250df] shrink-0" />
                      <span className="truncate">PR #24 successfully merged</span>
                    </div>
                    <p className="text-[7px] sm:text-[7.5px] text-purple-700 leading-tight">
                      The <span className="font-mono font-semibold">feature/dark-mode-toggle</span> branch is merged into <span className="font-mono font-semibold">main</span>.
                    </p>
                    <div className="text-[7px] sm:text-[7.5px] font-mono text-purple-800 font-semibold pt-0.5">
                      Main updated: commit 8c4b210
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Merge confirmation modal (Scene 7) */}
          {isMergeModalOpen && (
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-2 sm:p-3 z-30 animate-in fade-in duration-200">
              <div className="w-full max-w-[240px] sm:max-w-[260px] bg-white rounded-xl border border-slate-200 p-2.5 sm:p-3 shadow-2xl space-y-1.5 sm:space-y-2">
                <div className="flex items-center gap-1.5 text-slate-900 font-bold text-[8.5px] sm:text-[9px]">
                  <GitMerge className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8250df] shrink-0" />
                  <span>Confirm merge pull request</span>
                </div>

                <p className="text-[7.5px] sm:text-[8px] text-slate-500 leading-relaxed">
                  The changes from <span className="font-mono text-slate-800">feature/dark-mode</span> will be merged into <span className="font-mono text-slate-800">main</span>.
                </p>

                <div className="flex items-center justify-end gap-1.5 pt-1">
                  <button
                    type="button"
                    className="px-2 py-0.5 rounded border border-slate-200 text-slate-600 text-[7.5px] sm:text-[8px] font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    ref={confirmMergeBtnRef}
                    type="button"
                    className="px-2 sm:px-2.5 py-0.5 rounded bg-[#2da44e] text-white text-[7.5px] sm:text-[8px] font-bold shadow-xs flex items-center gap-1"
                  >
                    <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                    <span>Confirm merge</span>
                  </button>
                </div>
              </div>
            </div>
          )}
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
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 drop-shadow-md transition-transform duration-150 ${
            isClicking ? "scale-90" : "scale-100"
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

        {/* Click ripple animation */}
        {isClicking && (
          <span className="absolute -top-1 -left-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />
        )}
      </div>
    </div>
  );
}
