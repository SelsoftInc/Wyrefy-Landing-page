"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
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
  Cpu,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Check,
  CheckCircle2,
  Loader2,
  Play,
  Pause,
  RotateCcw,
  LayoutGrid,
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  RefreshCw,
  Folder,
  FolderOpen,
  MessageSquare,
} from "lucide-react";

interface AiDevelopmentWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

// Wyrefy logo using /black_wyrefy_logo.png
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

// Target prompt texts
const PROMPT_USER = "Build a responsive login page with email and password fields, validation, and a modern UI.";
const PROMPT_DEBUG = "Fix the validation error and make the login form responsive.";

export function AiDevelopmentWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: AiDevelopmentWorkflowProps) {
  // Steps: 0 to 11
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Active workspace tab: "files" | "changes" | "preview" | "terminal"
  const [activeTab, setActiveTab] = useState<"files" | "changes" | "preview" | "terminal">("files");

  // Chat conversation state
  const [inputText, setInputText] = useState("");
  const [hasPrompt1Sent, setHasPrompt1Sent] = useState(false);
  const [hasPlanCompleted, setHasPlanCompleted] = useState(false);
  const [hasPrompt2Sent, setHasPrompt2Sent] = useState(false);
  const [hasDebugCompleted, setHasDebugCompleted] = useState(false);

  // Preview form state
  const [previewEmail, setPreviewEmail] = useState("alex@wyrefy.com");
  const [previewPassword, setPreviewPassword] = useState("secretPass123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [previewSuccess, setPreviewSuccess] = useState(false);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 55 });
  const [isClicking, setIsClicking] = useState(false);

  // References
  const containerRef = useRef<HTMLDivElement>(null);
  const promptInputRef = useRef<HTMLInputElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const filesTabRef = useRef<HTMLButtonElement>(null);
  const changesTabRef = useRef<HTMLButtonElement>(null);
  const previewTabRef = useRef<HTMLButtonElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Calculate element center percentage coordinates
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

  // Update browser address bar
  useEffect(() => {
    if (step <= 1) {
      onUrlChange?.("wyrefy.app/ai-development");
    } else if (step >= 2 && step <= 4) {
      onUrlChange?.("wyrefy.app/ai-development/thread/login-page");
    } else if (step === 5 || step === 6) {
      onUrlChange?.("wyrefy.app/ai-development/thread/login-page?tab=files");
    } else if (step === 7) {
      onUrlChange?.("wyrefy.app/ai-development/thread/login-page?tab=changes");
    } else if (step >= 8) {
      onUrlChange?.("wyrefy.app/ai-development/thread/login-page?tab=preview");
    }
  }, [step, onUrlChange]);

  // Restart workflow
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setActiveTab("files");
    setInputText("");
    setHasPrompt1Sent(false);
    setHasPlanCompleted(false);
    setHasPrompt2Sent(false);
    setHasDebugCompleted(false);
    setPreviewError(null);
    setPreviewSuccess(false);
    setCursorPos({ x: 50, y: 55 });
    setIsClicking(false);
  }, [clearTimer]);

  // Main animation timeline
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => {
        restartWorkflow();
      }, 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    clearTimer();

    // STEP 0: Scene 1 - Initial Landing UI
    if (step === 0) {
      setActiveTab("files");
      setInputText("");
      setHasPrompt1Sent(false);
      setHasPlanCompleted(false);
      setHasPrompt2Sent(false);
      setHasDebugCompleted(false);
      setPreviewError(null);
      setPreviewSuccess(false);
      setCursorPos({ x: 42, y: 35 });

      timeoutRef.current = setTimeout(() => {
        setStep(1);
      }, 1000);
    }

    // STEP 1: Scene 1 - Move to input box & click
    else if (step === 1) {
      moveToElement(promptInputRef.current, { x: 50, y: 65 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setStep(2);
        }, 180);
      }, 450);
    }

    // STEP 2: Scene 2 - Animate typing prompt
    else if (step === 2) {
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        charIdx++;
        setInputText(PROMPT_USER.slice(0, charIdx));
        if (charIdx >= PROMPT_USER.length) {
          clearInterval(typeInterval);
          timeoutRef.current = setTimeout(() => {
            setStep(3);
          }, 350);
        }
      }, 20);

      return () => clearInterval(typeInterval);
    }

    // STEP 3: Scene 2 - Click Send button
    else if (step === 3) {
      moveToElement(sendBtnRef.current, { x: 74, y: 68 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setHasPrompt1Sent(true);
          setInputText("");
          setStep(4);
        }, 200);
      }, 400);
    }

    // STEP 4: Scene 3 - AI Planning & structured response
    else if (step === 4) {
      setCursorPos({ x: 32, y: 48 });

      timeoutRef.current = setTimeout(() => {
        setHasPlanCompleted(true);
        timeoutRef.current = setTimeout(() => {
          setStep(5);
        }, 1400);
      }, 1100);
    }

    // STEP 5: Scene 4 & 5 - Start Development & show Files tab
    else if (step === 5) {
      setActiveTab("files");
      setCursorPos({ x: 62, y: 22 });

      timeoutRef.current = setTimeout(() => {
        setStep(6);
      }, 1500);
    }

    // STEP 6: Scene 5 - Modify files & prepare to inspect Changes
    else if (step === 6) {
      moveToElement(changesTabRef.current, { x: 72, y: 6 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveTab("changes");
          setStep(7);
        }, 180);
      }, 700);
    }

    // STEP 7: Scene 5 - Changes tab (diff view)
    else if (step === 7) {
      moveToElement(previewTabRef.current, { x: 78, y: 6 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveTab("preview");
          setStep(8);
        }, 180);
      }, 1300);
    }

    // STEP 8: Scene 6 - Live Preview loaded
    else if (step === 8) {
      setCursorPos({ x: 75, y: 55 });
      setPreviewError(null);

      timeoutRef.current = setTimeout(() => {
        setPreviewError("Invalid email format: RFC strict pattern mismatch");
        timeoutRef.current = setTimeout(() => {
          setStep(9);
        }, 800);
      }, 1200);
    }

    // STEP 9: Scene 7 - Debugging: Type fix prompt & click Send
    else if (step === 9) {
      moveToElement(promptInputRef.current, { x: 26, y: 92 });

      timeoutRef.current = setTimeout(() => {
        let charIdx = 0;
        const typeInterval = setInterval(() => {
          charIdx++;
          setInputText(PROMPT_DEBUG.slice(0, charIdx));
          if (charIdx >= PROMPT_DEBUG.length) {
            clearInterval(typeInterval);
            timeoutRef.current = setTimeout(() => {
              moveToElement(sendBtnRef.current, { x: 45, y: 92 });
              timeoutRef.current = setTimeout(() => {
                setIsClicking(true);
                setTimeout(() => {
                  setIsClicking(false);
                  setHasPrompt2Sent(true);
                  setInputText("");
                  setStep(10);
                }, 180);
              }, 400);
            }, 300);
          }
        }, 18);

        return () => clearInterval(typeInterval);
      }, 400);
    }

    // STEP 10: Scene 7 - AI resolves issue & hot reloads
    else if (step === 10) {
      setCursorPos({ x: 72, y: 52 });

      timeoutRef.current = setTimeout(() => {
        setHasDebugCompleted(true);
        setPreviewError(null);
        setPreviewSuccess(true);

        timeoutRef.current = setTimeout(() => {
          setStep(11);
        }, 800);
      }, 1300);
    }

    // STEP 11: Scene 8 - Final Result
    else if (step === 11) {
      setCursorPos({ x: 75, y: 72 });

      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 3400);
    }

    return () => clearTimer();
  }, [step, isActive, isPaused, clearTimer, restartWorkflow, moveToElement, onComplete]);

  // Jump to specific scene from scrubber
  const handleJumpToScene = (sceneIndex: number) => {
    clearTimer();
    if (sceneIndex === 1) {
      restartWorkflow();
    } else if (sceneIndex === 2) {
      setStep(2);
      setInputText(PROMPT_USER);
      setHasPrompt1Sent(false);
      setHasPlanCompleted(false);
      setActiveTab("files");
    } else if (sceneIndex === 3) {
      setStep(4);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setActiveTab("files");
    } else if (sceneIndex === 4) {
      setStep(5);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setActiveTab("files");
    } else if (sceneIndex === 5) {
      setStep(7);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setActiveTab("changes");
    } else if (sceneIndex === 6) {
      setStep(8);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setActiveTab("preview");
      setPreviewError(null);
    } else if (sceneIndex === 7) {
      setStep(9);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setActiveTab("preview");
      setPreviewError("Invalid email format: RFC strict pattern mismatch");
    } else if (sceneIndex === 8) {
      setStep(11);
      setHasPrompt1Sent(true);
      setHasPlanCompleted(true);
      setHasPrompt2Sent(true);
      setHasDebugCompleted(true);
      setActiveTab("preview");
      setPreviewError(null);
      setPreviewSuccess(true);
    }
  };

  const isSplitWorkspace = step >= 4;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans text-slate-800"
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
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
          1. APPLICATION TOP HEADER
         ══════════════════════════════════════════════════════════ */}
      <header className="w-full h-7 bg-white border-b border-slate-200/90 px-2 sm:px-2.5 flex items-center justify-between shrink-0 z-20">
        {/* Left: Sidebar toggle + Logo + Breadcrumb */}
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
            <span className="text-[10px] font-medium text-slate-600 truncate max-w-[90px] sm:max-w-[130px]">
              {step <= 1 ? "New thread" : "Login page"}
            </span>
          </div>
        </div>

        {/* Right: Workspace Navigation (Files | Changes | Preview | Terminal) */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <div className="hidden sm:flex items-center text-slate-400 mr-0.5">
            <LayoutGrid className="w-3 h-3" />
          </div>

          {/* Files Tab */}
          <button
            ref={filesTabRef}
            type="button"
            onClick={() => setActiveTab("files")}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
              activeTab === "files" && isSplitWorkspace
                ? "bg-slate-100 text-slate-900 border-b border-blue-600 font-semibold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <FileText className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Files</span>
          </button>

          {/* Changes Tab */}
          <button
            ref={changesTabRef}
            type="button"
            onClick={() => setActiveTab("changes")}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
              activeTab === "changes" && isSplitWorkspace
                ? "bg-slate-100 text-slate-900 border-b border-blue-600 font-semibold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <GitBranch className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Changes</span>
            {isSplitWorkspace && (
              <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </button>

          {/* Preview Tab */}
          <button
            ref={previewTabRef}
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
              activeTab === "preview" && isSplitWorkspace
                ? "bg-slate-100 text-slate-900 border-b border-blue-600 font-semibold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Eye className="w-2.5 h-2.5 text-slate-500" />
            <span>Preview</span>
          </button>

          {/* Terminal Tab */}
          <button
            type="button"
            className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Terminal className="w-2.5 h-2.5 text-slate-500" />
            <span>Terminal</span>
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
          2. MAIN WORKSPACE CONTAINER (Sidebar + Workspace)
         ══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-white">
        {/* ── Left Sidebar (Responsive: compact/collapsible) ── */}
        <aside
          className={`border-r border-slate-200/80 bg-[#fbfbfd] flex flex-col justify-between p-1.5 shrink-0 select-none transition-all duration-200 ${
            isSplitWorkspace ? "w-20 sm:w-28" : "w-28 sm:w-36"
          }`}
        >
          <div className="space-y-1.5">
            {/* Top items */}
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

            {/* Search threads box */}
            <div className="relative">
              <Search className="w-2.5 h-2.5 text-slate-400 absolute left-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                readOnly
                placeholder="Search"
                className="w-full bg-slate-100/90 border border-slate-200/70 rounded pl-5 pr-1 py-0.5 text-[8.5px] text-slate-600 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            {/* Standalone Section */}
            <div>
              <div className="px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                Standalone
              </div>
              <div className="w-full flex items-center justify-between px-1.5 py-0.5 rounded bg-slate-200/75 text-slate-900 text-[8.5px] font-medium">
                <div className="flex items-center gap-1 truncate">
                  <MessageSquare className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                  <span className="truncate">
                    {step <= 1 ? "New thread" : "Login page"}
                  </span>
                </div>
                <span className="text-[7.5px] text-slate-400 ml-0.5 shrink-0 font-mono">
                  {step <= 1 ? "now" : "1m"}
                </span>
              </div>
            </div>

            {/* Projects Section */}
            <div className="hidden sm:block">
              <div className="flex items-center justify-between px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                <span>Projects</span>
                <FolderPlus className="w-2.5 h-2.5 text-slate-400 hover:text-slate-600 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Bottom user settings */}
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

        {/* ── Main View: Scene 1-2 Single Pane OR Scene 3-8 Split Pane ── */}
        <div className="flex-1 flex min-h-0 overflow-hidden bg-white">
          {/* ══════════════════════════════════════════════════════
              LEFT SUB-PANE: AI CONVERSATION THREAD
             ══════════════════════════════════════════════════════ */}
          <div
            className={`flex flex-col justify-between h-full bg-white transition-all duration-300 overflow-hidden ${
              isSplitWorkspace
                ? "w-1/2 min-w-0 border-r border-slate-200/80"
                : "w-full max-w-xl mx-auto px-3 py-4"
            }`}
          >
            {/* Thread Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-2 sm:px-3 py-2 space-y-2 scrollbar-none">
              {/* Scene 1: Initial "How can I help you today?" Hero */}
              {!hasPrompt1Sent && (
                <div className="h-full flex flex-col justify-center items-center text-center -mt-4">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-[8.5px] font-medium text-slate-600 mb-4">
                    <span>▾ Delivery workflow</span>
                  </div>

                  <div className="mb-1.5">
                    <WyrefyMark className="w-8 h-8 mx-auto" />
                  </div>
                  <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight mb-4">
                    How can I help you today?
                  </h1>
                </div>
              )}

              {/* Scene 2+: User Prompt 1 */}
              {hasPrompt1Sent && (
                <div className="flex justify-end animate-in fade-in duration-200">
                  <div className="max-w-[92%] bg-slate-100 border border-slate-200/80 text-slate-800 text-[9px] sm:text-[9.5px] rounded-xl rounded-tr-xs px-2.5 py-1.5 shadow-2xs leading-relaxed">
                    {PROMPT_USER}
                  </div>
                </div>
              )}

              {/* Scene 3: AI Response & Structured Plan */}
              {hasPrompt1Sent && (
                <div className="space-y-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* AI Model Header */}
                  <div className="flex items-center justify-between text-[8.5px] text-slate-400">
                    <div className="flex items-center gap-1 font-medium text-slate-700">
                      <WyrefyMark className="w-3 h-3 shrink-0" />
                      <span>GLM 5.3 Flash</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-emerald-600 font-mono text-[8px]">
                        {step >= 5 ? "Completed 3.8s" : "Generating plan..."}
                      </span>
                    </div>
                  </div>

                  {/* Tool Call & Reasoning tags */}
                  <div className="flex items-center gap-1">
                    <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded bg-slate-100 text-[7.5px] font-mono text-slate-600 border border-slate-200/80">
                      <ChevronRight className="w-2 h-2" />
                      <span>1 tool call</span>
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded bg-slate-100 text-[7.5px] font-mono text-slate-600 border border-slate-200/80">
                      <ChevronRight className="w-2 h-2" />
                      <span>Reasoning</span>
                    </span>
                  </div>

                  {/* Structured Plan Checklist */}
                  <div className="bg-slate-50/90 border border-slate-200/80 rounded-lg p-1.5 space-y-1">
                    <div className="text-[8px] font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between">
                      <span>Development Plan</span>
                      <span className="text-blue-600 font-mono text-[7.5px]">
                        {step >= 5 ? "5/5 ready" : "Planning..."}
                      </span>
                    </div>

                    {[
                      { title: "Create login page layout", done: step >= 5 },
                      { title: "Add email & password inputs", done: step >= 5 },
                      { title: "Implement form validation", done: step >= 5 },
                      { title: "Add responsive styling", done: step >= 6 },
                      { title: "Verify in Live Preview", done: step >= 8 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[8px] sm:text-[8.5px]">
                        {item.done ? (
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                        ) : (
                          <div className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0" />
                        )}
                        <span className={item.done ? "text-slate-800 font-medium truncate" : "text-slate-500 truncate"}>
                          {item.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Progress Status Indicators (Scene 4) */}
                  {step >= 5 && (
                    <div className="p-1.5 rounded bg-blue-50/60 border border-blue-200/60 text-[8px] sm:text-[8.5px]">
                      <div className="flex items-center gap-1 text-blue-700 font-medium">
                        {step === 5 ? (
                          <Loader2 className="w-2.5 h-2.5 animate-spin text-blue-600 shrink-0" />
                        ) : (
                          <Check className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                        )}
                        <span className="truncate">
                          {step === 5
                            ? "Creating LoginPage.tsx & login.css..."
                            : "Components generated successfully"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Scene 7: Debugging Interaction (User Prompt 2) */}
              {hasPrompt2Sent && (
                <div className="flex justify-end animate-in fade-in duration-200 pt-1">
                  <div className="max-w-[92%] bg-slate-100 border border-slate-200/80 text-slate-800 text-[9px] rounded-xl rounded-tr-xs px-2 py-1 shadow-2xs leading-relaxed">
                    {PROMPT_DEBUG}
                  </div>
                </div>
              )}

              {/* Scene 7 & 8: AI Debug Resolution & Final Completion */}
              {hasPrompt2Sent && (
                <div className="space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center gap-1 font-medium text-slate-700 text-[8.5px]">
                    <WyrefyMark className="w-3 h-3 shrink-0" />
                    <span>GLM 5.3 Flash</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-emerald-600 font-mono text-[7.5px]">
                      {hasDebugCompleted ? "Resolved 1.2s" : "Debugging..."}
                    </span>
                  </div>

                  <div className="text-[8.5px] text-slate-700 leading-tight">
                    {hasDebugCompleted ? (
                      <span className="text-slate-800 font-medium">
                        Completed! The login page has been created, validation implemented, and responsive layout fixed.
                      </span>
                    ) : (
                      "Updating email regex and responsive CSS..."
                    )}
                  </div>

                  {hasDebugCompleted && (
                    <div className="p-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[8px] font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                      <span className="truncate">Validation tests passing · Responsive verified</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Input Box */}
            <div className="p-1.5 sm:p-2 border-t border-slate-100 bg-white">
              <div
                className={`relative rounded-lg border transition-all duration-200 bg-white shadow-2xs ${
                  step === 1 || step === 9
                    ? "border-blue-500 ring-1 ring-blue-500/20"
                    : "border-slate-200/90"
                } p-1.5`}
              >
                <input
                  ref={promptInputRef}
                  type="text"
                  value={inputText}
                  readOnly
                  placeholder="Ask anything, @ files, / commands..."
                  className="w-full text-[9px] sm:text-[9.5px] text-slate-800 placeholder:text-slate-400 bg-transparent focus:outline-none pr-8"
                />

                {/* Bottom row of Input Box */}
                <div className="flex items-center justify-between pt-1 mt-0.5 border-t border-slate-100/80">
                  {/* Model Selector */}
                  <div className="flex items-center gap-0.5 text-[8px] text-slate-500 bg-slate-50 border border-slate-200/80 px-1.5 py-0.2 rounded-full">
                    <Cpu className="w-2 h-2 text-slate-600 shrink-0" />
                    <span className="font-medium text-slate-700">GLM 5.3 Flash</span>
                    <span className="text-slate-400 hidden xs:inline">· Default</span>
                    <ChevronDown className="w-2 h-2 text-slate-400 shrink-0" />
                  </div>

                  {/* Send Button */}
                  <button
                    ref={sendBtnRef}
                    type="button"
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center transition-all ${
                      inputText.length > 0
                        ? "bg-slate-900 text-white scale-105 shadow-xs"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    <ArrowUp className="w-2.5 h-2.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
              <div className="text-[7.5px] text-center text-slate-400 pt-0.5 font-mono">
                Ctrl or ⌘ + Enter
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              RIGHT SUB-PANE: WORKSPACE (Files | Changes | Preview)
             ══════════════════════════════════════════════════════ */}
          {isSplitWorkspace && (
            <div className="flex-1 min-w-0 flex flex-col h-full bg-slate-50/50 overflow-hidden">
              {/* Workspace Sub-header */}
              <div className="h-6 bg-white border-b border-slate-200/80 px-2 flex items-center justify-between shrink-0 text-[8.5px] text-slate-500">
                <div className="flex items-center gap-1 font-mono truncate">
                  <Folder className="w-2.5 h-2.5 text-blue-500 shrink-0" />
                  <span className="font-semibold text-slate-700 shrink-0">wyrefy-app</span>
                  <span className="text-slate-300 shrink-0">/</span>
                  <span className="text-slate-500 truncate">
                    {activeTab === "files"
                      ? "src/LoginPage.tsx"
                      : activeTab === "changes"
                      ? "Working Tree"
                      : "localhost:3000"}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[7.5px] shrink-0">
                  <span className="w-1 h-1 rounded-full bg-emerald-500" />
                  <span className="text-slate-400 hidden sm:inline">Live</span>
                </div>
              </div>

              {/* TAB 1: FILES PANEL */}
              {activeTab === "files" && (
                <div className="flex-1 flex min-h-0 overflow-hidden bg-white">
                  {/* File tree sub-rail */}
                  <div className="w-24 sm:w-28 border-r border-slate-200/80 bg-slate-50/60 p-1.5 text-[8.5px] space-y-0.5 select-none shrink-0">
                    <div className="text-[7.5px] font-bold uppercase tracking-wider text-slate-400 pb-0.5">
                      Explorer
                    </div>
                    <div className="flex items-center gap-1 text-slate-700 font-medium">
                      <FolderOpen className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                      <span>src</span>
                    </div>
                    <div className="pl-2 space-y-0.5">
                      <div className="flex items-center gap-1 px-1 py-0.2 rounded bg-blue-50 text-blue-700 font-semibold border border-blue-200/60">
                        <FileText className="w-2 h-2 text-blue-600 shrink-0" />
                        <span className="truncate">LoginPage.tsx</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 pl-0.5">
                        <FileText className="w-2 h-2 text-slate-400 shrink-0" />
                        <span className="truncate">login.css</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 pl-0.5">
                        <FileText className="w-2 h-2 text-slate-400 shrink-0" />
                        <span className="truncate">App.tsx</span>
                      </div>
                    </div>
                  </div>

                  {/* Code Editor */}
                  <div className="flex-1 p-2 font-mono text-[7.5px] sm:text-[8px] leading-tight overflow-hidden bg-[#fafafa]">
                    <div className="text-slate-400 mb-1 flex items-center justify-between pb-0.5 border-b border-slate-200/70 text-[7.5px]">
                      <span>LoginPage.tsx</span>
                      <span className="text-emerald-600 font-medium">● AI Active</span>
                    </div>
                    <pre className="text-slate-800 space-y-0.5 overflow-hidden">
                      <div><span className="text-purple-600">import</span> React, &#123; useState &#125; <span className="text-purple-600">from</span> <span className="text-emerald-600">&quot;react&quot;</span>;</div>
                      <div><span className="text-blue-600">export function</span> <span className="text-amber-600 font-bold">LoginPage</span>() &#123;</div>
                      <div>  <span className="text-blue-600">const</span> [email, setEmail] = useState(<span className="text-emerald-600">&quot;&quot;</span>);</div>
                      <div>  <span className="text-blue-600">const</span> [password, setPass] = useState(<span className="text-emerald-600">&quot;&quot;</span>);</div>
                      <div className="bg-blue-50/80 -mx-1 px-1 rounded border-l border-blue-500">
                        <span className="text-blue-600">  const</span> valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
                      </div>
                      <div>  <span className="text-purple-600">return</span> (</div>
                      <div>    &lt;<span className="text-blue-600">div</span> <span className="text-amber-600">className</span>=<span className="text-emerald-600">&quot;login-card responsive&quot;</span>&gt;</div>
                      <div>      &lt;<span className="text-blue-600">h3</span>&gt;Sign in&lt;/<span className="text-blue-600">h3</span>&gt;</div>
                      <div>      &lt;<span className="text-blue-600">LoginForm</span> /&gt;</div>
                      <div>    &lt;/<span className="text-blue-600">div</span>&gt;</div>
                      <div>  );</div>
                      <div>&#125;</div>
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 2: CHANGES / DIFF PANEL */}
              {activeTab === "changes" && (
                <div className="flex-1 p-2 bg-white overflow-y-auto font-mono text-[8px] space-y-2">
                  <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                    <span className="font-semibold text-slate-800 text-[8.5px]">Changes</span>
                    <span className="text-[7.5px] px-1 py-0.2 rounded bg-emerald-50 text-emerald-700 font-bold">
                      +70 -4 lines
                    </span>
                  </div>

                  {/* Diff Item 1 */}
                  <div className="border border-slate-200 rounded overflow-hidden">
                    <div className="bg-slate-50 px-1.5 py-0.5 flex items-center justify-between border-b border-slate-200 text-slate-700 font-semibold text-[8px]">
                      <span>src/LoginPage.tsx</span>
                      <span className="text-emerald-600 font-bold">+48</span>
                    </div>
                    <div className="p-1 space-y-0.5 bg-[#fbfbfb]">
                      <div className="bg-emerald-50 text-emerald-800 px-1 rounded flex items-center gap-1">
                        <span className="text-emerald-500 font-bold">+</span>
                        <span className="truncate">export function LoginPage() &#123;</span>
                      </div>
                      <div className="bg-emerald-50 text-emerald-800 px-1 rounded flex items-center gap-1">
                        <span className="text-emerald-500 font-bold">+</span>
                        <span className="truncate">  const [showPassword, setShow] = useState(false);</span>
                      </div>
                    </div>
                  </div>

                  {/* Diff Item 2 */}
                  <div className="border border-slate-200 rounded overflow-hidden">
                    <div className="bg-slate-50 px-1.5 py-0.5 flex items-center justify-between border-b border-slate-200 text-slate-700 font-semibold text-[8px]">
                      <span>src/login.css</span>
                      <span className="text-slate-500 font-bold">+22 -4</span>
                    </div>
                    <div className="p-1 space-y-0.5 bg-[#fbfbfb]">
                      <div className="bg-rose-50 text-rose-800 px-1 rounded flex items-center gap-1">
                        <span className="text-rose-500 font-bold">-</span>
                        <span className="line-through truncate">.card &#123; width: 440px; &#125;</span>
                      </div>
                      <div className="bg-emerald-50 text-emerald-800 px-1 rounded flex items-center gap-1">
                        <span className="text-emerald-500 font-bold">+</span>
                        <span className="truncate">.card &#123; width: 100%; max-width: 380px; &#125;</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: LIVE PREVIEW PANEL (Scaled Down & Fully Responsive) */}
              {activeTab === "preview" && (
                <div className="flex-1 flex flex-col min-h-0 bg-slate-100/60 p-1.5 sm:p-2 overflow-y-auto">
                  {/* Mini Preview Toolbar */}
                  <div className="w-full bg-white rounded border border-slate-200/90 px-2 py-0.5 flex items-center justify-between mb-1 shadow-2xs shrink-0">
                    <div className="flex items-center gap-1 text-[8.5px] text-slate-600 font-mono">
                      <RefreshCw
                        className={`w-2.5 h-2.5 text-slate-400 ${
                          step === 10 ? "animate-spin text-blue-500" : ""
                        }`}
                      />
                      <span>localhost:3000/login</span>
                    </div>
                    <span className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 px-1 rounded">
                      100%
                    </span>
                  </div>

                  {/* Rendered Application (Login Form: Compact to fit 100% vertically) */}
                  <div className="flex-1 flex items-center justify-center p-1">
                    <div className="w-full max-w-[190px] sm:max-w-[210px] bg-white rounded-lg border border-slate-200 shadow-2xs p-2 sm:p-2.5 space-y-1.5">
                      {/* Form Header */}
                      <div className="text-center">
                        <WyrefyMark className="w-4 h-4 mx-auto mb-0.5" />
                        <h3 className="text-[10px] font-bold text-slate-900 tracking-tight leading-none">
                          Sign in to Wyrefy
                        </h3>
                        <p className="text-[7.5px] text-slate-400 leading-tight mt-0.5">
                          Welcome back! Please enter your details.
                        </p>
                      </div>

                      {/* Error Banner in Scene 7 */}
                      {previewError && (
                        <div className="px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 text-[7.5px] flex items-center gap-1 animate-in fade-in duration-200">
                          <AlertCircle className="w-2.5 h-2.5 text-rose-500 shrink-0" />
                          <span className="truncate">{previewError}</span>
                        </div>
                      )}

                      {/* Success Banner in Scene 8 */}
                      {previewSuccess && (
                        <div className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[7.5px] flex items-center gap-1 animate-in fade-in duration-200">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                          <span className="truncate">Validation passed · Responsive ready</span>
                        </div>
                      )}

                      {/* Email field */}
                      <div className="space-y-0.5">
                        <label className="text-[7.5px] font-semibold text-slate-700 block leading-none">
                          Email address
                        </label>
                        <div
                          className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[8.5px] ${
                            previewError
                              ? "border-rose-400 bg-rose-50/20"
                              : "border-slate-200 bg-slate-50/50"
                          }`}
                        >
                          <Mail className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                          <input
                            type="text"
                            value={previewEmail}
                            readOnly
                            className="w-full bg-transparent text-slate-800 focus:outline-none text-[8.5px] py-0"
                          />
                        </div>
                      </div>

                      {/* Password field */}
                      <div className="space-y-0.5">
                        <label className="text-[7.5px] font-semibold text-slate-700 block leading-none">
                          Password
                        </label>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50/50 text-[8.5px]">
                          <Lock className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                          <input
                            type={showPassword ? "text" : "password"}
                            value={previewPassword}
                            readOnly
                            className="w-full bg-transparent text-slate-800 focus:outline-none text-[8.5px] py-0 tracking-wider"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-slate-400 hover:text-slate-600 shrink-0"
                          >
                            {showPassword ? (
                              <EyeOff className="w-2.5 h-2.5" />
                            ) : (
                              <Eye className="w-2.5 h-2.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Controls row */}
                      <div className="flex items-center justify-between text-[7px] text-slate-500">
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            readOnly
                            className="rounded text-blue-600 w-2 h-2"
                          />
                          <span>Remember me</span>
                        </label>
                        <a href="#forgot" className="text-blue-600 hover:underline">
                          Forgot?
                        </a>
                      </div>

                      {/* Sign In Button */}
                      <button
                        type="button"
                        className="w-full py-1 rounded bg-slate-900 text-white text-[8px] sm:text-[8.5px] font-semibold hover:bg-black transition-colors shadow-2xs leading-none"
                      >
                        Sign in
                      </button>

                      {/* Footer */}
                      <div className="text-center text-[7px] text-slate-400 leading-none">
                        Don&apos;t have an account?{" "}
                        <span className="text-blue-600 font-medium">Sign up</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
