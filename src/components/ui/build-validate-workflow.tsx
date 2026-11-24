"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import {
  PanelLeft,
  FileText,
  GitBranch,
  Terminal,
  Eye,
  Check,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Loader2,
  LayoutGrid,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
  Code2,
  Settings,
} from "lucide-react";

interface BuildValidateWorkflowProps {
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

// Task card interface
interface TaskItem {
  id: string;
  title: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  status: "todo" | "in_progress" | "completed";
  assignee: string;
}

const INITIAL_TASKS: TaskItem[] = [
  {
    id: "TASK-101",
    title: "Implement OAuth 2.0 SSO login",
    category: "Auth",
    priority: "High",
    status: "todo",
    assignee: "WY",
  },
  {
    id: "TASK-102",
    title: "PostgreSQL migrations",
    category: "Backend",
    priority: "Medium",
    status: "todo",
    assignee: "SL",
  },
  {
    id: "TASK-103",
    title: "Real-time task status filter logic",
    category: "Frontend",
    priority: "High",
    status: "in_progress",
    assignee: "WY",
  },
  {
    id: "TASK-104",
    title: "Drag and drop Kanban board cards",
    category: "UI/UX",
    priority: "Medium",
    status: "in_progress",
    assignee: "JS",
  },
  {
    id: "TASK-105",
    title: "Responsive grid layout & navigation",
    category: "Frontend",
    priority: "Low",
    status: "completed",
    assignee: "MK",
  },
  {
    id: "TASK-106",
    title: "Automated E2E validation test suite",
    category: "QA",
    priority: "High",
    status: "completed",
    assignee: "WY",
  },
];

export function BuildValidateWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: BuildValidateWorkflowProps) {
  // Steps: 0 to 6
  // 0: Scene 1 — Open Application Preview (Clicks Preview tab)
  // 1: Scene 2 — Start Testing (Clicks Test Application button)
  // 2: Scene 3 — Automated Interaction (Clicks Add Task, enters task, saves task)
  // 3: Scene 4 — Detect Bug (Clicks status filter, filter fails to update cards, red highlight)
  // 4: Scene 5 — AI Fix & Code Diff (Briefly switches to Changes tab, shows code diff)
  // 5: Scene 6 — Retest Application (Returns to Preview, tests filter, updates cards correctly)
  // 6: Scene 7 — Final Success (All tests pass, application validated successfully)
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Active workspace tab: "preview" | "changes" | "files"
  const [activeTab, setActiveTab] = useState<"preview" | "changes" | "files">("preview");

  // Application Preview State
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [activeFilter, setActiveFilter] = useState<"all" | "todo" | "in_progress" | "completed">("all");
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isFilterBugVisible, setIsFilterBugVisible] = useState(false);

  // Realistic cursor state (calculated dynamically via getBoundingClientRect)
  const [cursorPos, setCursorPos] = useState({ x: 65, y: 5 });
  const [isClicking, setIsClicking] = useState(false);

  // Element Refs for dynamic precision cursor tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const previewTabRef = useRef<HTMLButtonElement>(null);
  const changesTabRef = useRef<HTMLButtonElement>(null);
  const runTestsBtnRef = useRef<HTMLButtonElement>(null);
  const addTaskBtnRef = useRef<HTMLButtonElement>(null);
  const modalInputRef = useRef<HTMLInputElement>(null);
  const saveTaskBtnRef = useRef<HTMLButtonElement>(null);
  const inProgressFilterRef = useRef<HTMLButtonElement>(null);
  const allFilterRef = useRef<HTMLButtonElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Dynamically calculate element center coordinates relative to container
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

  // Sync browser frame URL
  useEffect(() => {
    if (activeTab === "changes") {
      onUrlChange?.("wyrefy.app/build-validate/changes");
    } else if (step <= 1) {
      onUrlChange?.("wyrefy.app/build-validate");
    } else if (step >= 2 && step <= 5) {
      onUrlChange?.("wyrefy.app/build-validate/testing");
    } else if (step === 6) {
      onUrlChange?.("wyrefy.app/build-validate/passed");
    }
  }, [step, activeTab, onUrlChange]);

  // Restart demo workflow
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setActiveTab("preview");
    setTasks(INITIAL_TASKS);
    setActiveFilter("all");
    setIsAddTaskModalOpen(false);
    setNewTaskTitle("");
    setIsFilterBugVisible(false);
    setCursorPos({ x: 65, y: 5 });
    setIsClicking(false);
  }, [clearTimer]);

  // Jump to specific step
  const handleJumpToStep = (targetStep: number) => {
    clearTimer();
    setStep(targetStep);
    if (targetStep === 0) {
      setActiveTab("preview");
      setTasks(INITIAL_TASKS);
      setActiveFilter("all");
      setIsAddTaskModalOpen(false);
      setNewTaskTitle("");
      setIsFilterBugVisible(false);
      moveToElement(previewTabRef.current, { x: 65, y: 5 });
    } else if (targetStep === 1) {
      setActiveTab("preview");
      setIsAddTaskModalOpen(false);
      setIsFilterBugVisible(false);
      moveToElement(runTestsBtnRef.current, { x: 92, y: 5 });
    } else if (targetStep === 2) {
      setActiveTab("preview");
      setIsAddTaskModalOpen(true);
      setNewTaskTitle("Setup SSO authentication");
      setIsFilterBugVisible(false);
      setCursorPos({ x: 48, y: 46 });
    } else if (targetStep === 3) {
      setActiveTab("preview");
      setIsAddTaskModalOpen(false);
      setActiveFilter("in_progress");
      setIsFilterBugVisible(true);
      moveToElement(inProgressFilterRef.current, { x: 55, y: 15 });
    } else if (targetStep === 4) {
      setActiveTab("changes");
      setIsAddTaskModalOpen(false);
      setIsFilterBugVisible(false);
      moveToElement(changesTabRef.current, { x: 55, y: 5 });
    } else if (targetStep === 5) {
      setActiveTab("preview");
      setIsAddTaskModalOpen(false);
      setActiveFilter("in_progress");
      setIsFilterBugVisible(false);
      moveToElement(inProgressFilterRef.current, { x: 55, y: 15 });
    } else if (targetStep === 6) {
      setActiveTab("preview");
      setIsAddTaskModalOpen(false);
      setActiveFilter("all");
      setIsFilterBugVisible(false);
      setCursorPos({ x: 45, y: 45 });
    }
  };

  // ══════════════════════════════════════════════════════
  // Animation State Machine with Dynamic Cursor Tracking
  // ══════════════════════════════════════════════════════
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => {
        restartWorkflow();
      }, 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    clearTimer();

    // ── SCENE 1: Open Application Preview (Step 0) ──
    if (step === 0) {
      setActiveTab("preview");
      setTasks(INITIAL_TASKS);
      setActiveFilter("all");
      setIsAddTaskModalOpen(false);
      setIsFilterBugVisible(false);

      // Move cursor dynamically to Preview tab
      timeoutRef.current = setTimeout(() => {
        moveToElement(previewTabRef.current, { x: 65, y: 5 });

        timeoutRef.current = setTimeout(() => {
          setIsClicking(true);
          setActiveTab("preview");

          timeoutRef.current = setTimeout(() => {
            setIsClicking(false);
            setStep(1); // Advance to Scene 2
          }, 200);
        }, 500);
      }, 700);
    }

    // ── SCENE 2: Start Testing (Step 1) ──
    else if (step === 1) {
      // Move cursor dynamically to "Run Tests" button in the top header
      moveToElement(runTestsBtnRef.current, { x: 92, y: 5 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);
          // Testing begins!
          timeoutRef.current = setTimeout(() => {
            setStep(2); // Advance to Scene 3: Automated Interaction
          }, 600);
        }, 220);
      }, 600);
    }

    // ── SCENE 3: Automated Interaction (Step 2) ──
    else if (step === 2) {
      // 1. Cursor moves dynamically to "+ Add Task" button in preview app
      moveToElement(addTaskBtnRef.current, { x: 14, y: 19 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setIsAddTaskModalOpen(true);

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);

          // 2. Cursor moves to task title input field in the modal
          setTimeout(() => {
            moveToElement(modalInputRef.current, { x: 48, y: 46 });

            // 3. Types the task name
            const sampleText = "Setup SSO authentication";
            let charIdx = 0;
            const typingTimer = setInterval(() => {
              charIdx += 2;
              setNewTaskTitle(sampleText.slice(0, charIdx));
              if (charIdx >= sampleText.length) {
                clearInterval(typingTimer);

                // 4. Move to "Save Task" button
                setTimeout(() => {
                  moveToElement(saveTaskBtnRef.current, { x: 56, y: 58 });

                  setTimeout(() => {
                    setIsClicking(true);

                    setTimeout(() => {
                      setIsClicking(false);
                      // Add new task to To Do column
                      setTasks((prev) => [
                        {
                          id: "TASK-107",
                          title: "Setup SSO authentication",
                          category: "Auth",
                          priority: "High",
                          status: "todo",
                          assignee: "WY",
                        },
                        ...prev,
                      ]);
                      setIsAddTaskModalOpen(false);
                      setNewTaskTitle("");

                      // Advance to Scene 4: Detect Bug
                      setTimeout(() => {
                        setStep(3);
                      }, 800);
                    }, 200);
                  }, 400);
                }, 300);
              }
            }, 45);
          }, 100);
        }, 250);
      }, 600);
    }

    // ── SCENE 4: Detect Bug (Step 3) ──
    else if (step === 3) {
      // Cursor moves dynamically to click "In Progress" status filter
      moveToElement(inProgressFilterRef.current, { x: 58, y: 14 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setActiveFilter("in_progress");

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);

          // Bug manifests: filter is clicked, but task cards do NOT update!
          setIsFilterBugVisible(true);

          timeoutRef.current = setTimeout(() => {
            setStep(4); // Advance to Scene 5: AI Fix
          }, 2400);
        }, 220);
      }, 700);
    }

    // ── SCENE 5: AI Fix & Code Diff (Step 4) ──
    else if (step === 4) {
      // Cursor moves dynamically to "Changes" tab to inspect the AI patch
      moveToElement(changesTabRef.current, { x: 54, y: 5 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setActiveTab("changes");

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);

          // Hold on code diff briefly while AI applies the fix
          timeoutRef.current = setTimeout(() => {
            setIsFilterBugVisible(false);
            setStep(5); // Advance to Scene 6: Retest Application
          }, 2400);
        }, 200);
      }, 600);
    }

    // ── SCENE 6: Retest Application (Step 5) ──
    else if (step === 5) {
      // Cursor moves back to "Preview" tab
      moveToElement(previewTabRef.current, { x: 65, y: 5 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setActiveTab("preview");

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);

          // Test filter interaction again: cursor clicks "In Progress"
          setTimeout(() => {
            moveToElement(inProgressFilterRef.current, { x: 58, y: 14 });

            setTimeout(() => {
              setIsClicking(true);
              setActiveFilter("in_progress");

              setTimeout(() => {
                setIsClicking(false);

                // Now task cards update correctly!
                setTimeout(() => {
                  setStep(6); // Advance to Scene 7: Final Success
                }, 1200);
              }, 200);
            }, 600);
          }, 500);
        }, 200);
      }, 600);
    }

    // ── SCENE 7: Final Success (Step 6) ──
    else if (step === 6) {
      // Cursor clicks "All" filter to verify full dashboard view
      moveToElement(allFilterRef.current, { x: 42, y: 14 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setActiveFilter("all");

        timeoutRef.current = setTimeout(() => {
          setIsClicking(false);
          setCursorPos({ x: 45, y: 45 });

          // Hold final validated state before seamless transition
          timeoutRef.current = setTimeout(() => {
            if (onComplete) {
              onComplete();
            } else {
              setStep(0);
            }
          }, 3400);
        }, 200);
      }, 900);
    }

    return () => clearTimer();
  }, [step, isActive, isPaused, clearTimer, moveToElement, onComplete, restartWorkflow]);

  // Filtered task lists
  // During bug state (step 3), cards don't filter even when activeFilter is in_progress!
  const isBugActive = step === 3 && isFilterBugVisible;
  const filteredTodo = isBugActive || activeFilter === "all" || activeFilter === "todo"
    ? tasks.filter((t) => t.status === "todo")
    : [];
  const filteredInProgress = isBugActive || activeFilter === "all" || activeFilter === "in_progress"
    ? tasks.filter((t) => t.status === "in_progress")
    : [];
  const filteredCompleted = isBugActive || activeFilter === "all" || activeFilter === "completed"
    ? tasks.filter((t) => t.status === "completed")
    : [];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans text-slate-800"
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
    >
      {/* ── Realistic Desktop Mouse Cursor ── */}
      <div
        className="absolute pointer-events-none z-50 transition-all duration-400 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
        }}
      >
        {isClicking && (
          <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />
        )}
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-transform duration-100 ${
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
          1. APPLICATION TOP HEADER (WYREFY SANDBOX WORKSPACE BAR)
         ══════════════════════════════════════════════════════════ */}
      <header className="w-full h-7 bg-white border-b border-slate-200/90 px-2 sm:px-2.5 flex items-center justify-between shrink-0 z-20">
        {/* Left: Sidebar toggle + Logo + Project Breadcrumb */}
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
            <span className="text-[10px] font-medium text-slate-600 truncate max-w-[100px] sm:max-w-[130px]">
              taskflow-app
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 ml-1 px-1.5 py-0.2 rounded-full text-[8.5px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
              <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
              Build Ready
            </span>
          </div>
        </div>

        {/* Right: Workspace Navigation Tabs (Files | Changes | Preview | Terminal) */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Files Tab */}
          <button
            type="button"
            onClick={() => setActiveTab("files")}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === "files"
                ? "bg-slate-100 text-slate-900 font-semibold"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <FileText className="w-2.5 h-2.5 text-slate-400" />
            <span className="hidden xs:inline">Files</span>
          </button>

          {/* Changes Tab with Diff Badge */}
          <button
            ref={changesTabRef}
            type="button"
            onClick={() => setActiveTab("changes")}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === "changes"
                ? "bg-blue-50 text-blue-700 font-semibold border-b-2 border-blue-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <GitBranch className="w-2.5 h-2.5 text-slate-400" />
            <span className="hidden xs:inline">Changes</span>
            {step >= 4 && (
              <span className="px-1 py-0.2 rounded text-[7.5px] font-bold bg-amber-100 text-amber-700 font-mono">
                +1
              </span>
            )}
          </button>

          {/* Preview Tab (Main Workspace Focus) */}
          <button
            ref={previewTabRef}
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === "preview"
                ? "bg-blue-50 text-blue-700 font-semibold border-b-2 border-blue-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Eye className="w-2.5 h-2.5 text-blue-600" />
            <span>Preview</span>
          </button>

          {/* Terminal Tab */}
          <button
            type="button"
            className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-500 hover:text-slate-900"
          >
            <Terminal className="w-2.5 h-2.5 text-slate-400" />
            <span>Terminal</span>
          </button>

          <div className="w-[1px] h-3.5 bg-slate-200 mx-0.5" />

          {/* Primary "Run Tests" Control Button */}
          <button
            ref={runTestsBtnRef}
            type="button"
            onClick={() => handleJumpToStep(1)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[9.5px] font-semibold transition-all duration-200 shadow-2xs ${
              step >= 1 && step < 6
                ? "bg-blue-600 text-white ring-1 ring-blue-500/50"
                : step === 6
                ? "bg-emerald-600 text-white"
                : "bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            {step >= 1 && step < 6 ? (
              <>
                <Loader2 className="w-2.5 h-2.5 animate-spin" />
                <span>Testing...</span>
              </>
            ) : step === 6 ? (
              <>
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>Validated</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-white" />
                <span>Run Tests</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════
          2. WORKSPACE BODY: LEFT RAIL + PREVIEW APP + TEST RUNNER
         ══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-slate-50/50">
        {/* ── Left Mini Navigation Rail ── */}
        <aside className="w-9 sm:w-10 border-r border-slate-200/80 bg-white/70 flex flex-col items-center justify-between py-2 shrink-0">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
              title="Files Explorer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
              title="Source Control"
            >
              <GitBranch className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              className="w-6 h-6 rounded-lg flex items-center justify-center text-emerald-600 bg-emerald-50 hover:bg-emerald-100 transition-colors"
              title="Automated Test Runner"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-2 text-slate-400">
            <Settings className="w-3.5 h-3.5 hover:text-slate-600 cursor-pointer" />
          </div>
        </aside>

        {/* ── Central Application Workspace ── */}
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden bg-slate-100/60 p-1.5 sm:p-2">
          {/* ══════════════════════════════════════════════════════
              VIEW A: LIVE APPLICATION PREVIEW (PREVIEW TAB)
             ══════════════════════════════════════════════════════ */}
          {activeTab === "preview" && (
            <div className="flex-1 flex flex-col bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden min-h-0">
              {/* Preview In-App URL / Viewport Sub-Header */}
              <div className="px-2.5 py-1 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between shrink-0 text-[9.5px]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-200 rounded-md font-mono text-[9px] text-slate-500 truncate max-w-[200px]">
                    <span className="text-emerald-500 font-bold">http</span>
                    <span className="text-slate-300">://</span>
                    <span>localhost:3000/dashboard</span>
                  </div>
                  <button
                    type="button"
                    onClick={restartWorkflow}
                    className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
                    title="Reload preview"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[8.5px] font-mono text-slate-400">100% Responsive</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* ── The Task Management Web Application UI ── */}
              <div className="flex-1 flex flex-col p-2 sm:p-2.5 overflow-hidden bg-slate-50/40 relative min-h-0">
                {/* 1. App Header Layout matching user screenshot */}
                <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-slate-200/70 shrink-0">
                  {/* Left: Brand + Add Task Button underneath */}
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold flex items-center justify-center text-[10px] shadow-2xs">
                        TF
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 leading-none">
                          TaskFlow Dashboard
                        </h3>
                        <span className="text-[8.5px] text-slate-400 font-medium">
                          Team Sprint Board
                        </span>
                      </div>
                    </div>

                    {/* "+ Add Task" Button on the left */}
                    <button
                      ref={addTaskBtnRef}
                      type="button"
                      onClick={() => setIsAddTaskModalOpen(true)}
                      className="self-start flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-[9px] font-semibold transition-colors shadow-2xs"
                    >
                      <Plus className="w-2.5 h-2.5 stroke-[3]" />
                      <span>Add Task</span>
                    </button>
                  </div>

                  {/* Right: Status Filters Bar matching screenshot */}
                  <div
                    className={`flex items-center gap-0.5 bg-white border rounded-lg p-0.5 shadow-2xs transition-all duration-200 shrink-0 ${
                      isBugActive
                        ? "border-rose-400 ring-2 ring-rose-500/30 bg-rose-50/20"
                        : "border-slate-200"
                    }`}
                  >
                    <button
                      ref={allFilterRef}
                      type="button"
                      onClick={() => setActiveFilter("all")}
                      className={`px-1.5 py-0.5 rounded text-[8.5px] font-medium transition-all ${
                        activeFilter === "all"
                          ? "bg-slate-900 text-white font-semibold shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      All ({tasks.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFilter("todo")}
                      className={`px-1.5 py-0.5 rounded text-[8.5px] font-medium transition-all ${
                        activeFilter === "todo"
                          ? "bg-slate-900 text-white font-semibold shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      To Do ({tasks.filter((t) => t.status === "todo").length})
                    </button>
                    <button
                      ref={inProgressFilterRef}
                      type="button"
                      onClick={() => setActiveFilter("in_progress")}
                      className={`px-1.5 py-0.5 rounded text-[8.5px] font-medium transition-all ${
                        activeFilter === "in_progress"
                          ? isBugActive
                            ? "bg-rose-600 text-white font-semibold"
                            : "bg-blue-600 text-white font-semibold shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      In Progress ({tasks.filter((t) => t.status === "in_progress").length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFilter("completed")}
                      className={`px-1.5 py-0.5 rounded text-[8.5px] font-medium transition-all ${
                        activeFilter === "completed"
                          ? "bg-emerald-600 text-white font-semibold shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Completed ({tasks.filter((t) => t.status === "completed").length})
                    </button>
                  </div>
                </div>

                {/* Bug Banner Alert (Scene 4) */}
                {isBugActive && (
                  <div className="mb-2 p-1.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-[9px] font-medium flex items-center justify-between shrink-0 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className="w-3 h-3 text-rose-600 shrink-0" />
                      <span className="font-bold">Test Failed:</span>
                      <span>Status filter not updating task cards</span>
                    </div>
                    <span className="font-mono text-[8px] bg-rose-100 text-rose-700 px-1 py-0.2 rounded border border-rose-200">
                      ERR_FILTER_DISCONNECT
                    </span>
                  </div>
                )}

                {/* 2. Kanban Columns Grid matching exact screenshot styling */}
                <div className="flex-1 grid grid-cols-3 gap-2 overflow-hidden min-h-0">
                  {/* Column 1: To Do */}
                  <div className="flex flex-col bg-slate-100/70 border border-slate-200/80 rounded-lg p-1.5 overflow-hidden min-h-0">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-200/60 mb-1.5 shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        <span className="text-[9.5px] font-bold text-slate-700">To Do</span>
                      </div>
                      <span className="text-[8.5px] font-mono text-slate-500 font-semibold px-1 rounded bg-slate-200">
                        {filteredTodo.length}
                      </span>
                    </div>

                    <div className="space-y-1.5 overflow-y-auto pr-0.5 min-h-0 flex-1">
                      {filteredTodo.map((t) => (
                        <div
                          key={t.id}
                          className="p-1.5 bg-white rounded-md border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors animate-in fade-in"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span
                              className={`text-[7.5px] font-bold uppercase tracking-wider px-1 py-0.2 rounded border ${
                                t.priority === "High"
                                  ? "bg-rose-50 text-rose-600 border-rose-200"
                                  : "bg-slate-50 text-slate-600 border-slate-200"
                              }`}
                            >
                              {t.priority}
                            </span>
                            <span className="text-[7.5px] font-mono text-slate-400">{t.id}</span>
                          </div>
                          <p className="text-[9px] font-semibold text-slate-900 leading-tight mb-1 line-clamp-2">
                            {t.title}
                          </p>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[8px] text-slate-400">
                            <span className="truncate max-w-[50px]">{t.category}</span>
                            <span className="w-3.5 h-3.5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[7px]">
                              {t.assignee}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: In Progress */}
                  <div className="flex flex-col bg-blue-50/40 border border-blue-200/60 rounded-lg p-1.5 overflow-hidden min-h-0">
                    <div className="flex items-center justify-between pb-1 border-b border-blue-200/60 mb-1.5 shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-[9.5px] font-bold text-blue-800">In Progress</span>
                      </div>
                      <span className="text-[8.5px] font-mono text-blue-700 font-semibold px-1 rounded bg-blue-100">
                        {filteredInProgress.length}
                      </span>
                    </div>

                    <div className="space-y-1.5 overflow-y-auto pr-0.5 min-h-0 flex-1">
                      {filteredInProgress.map((t) => (
                        <div
                          key={t.id}
                          className="p-1.5 bg-white rounded-md border border-blue-200/90 shadow-2xs hover:border-blue-300 transition-colors animate-in fade-in ring-1 ring-blue-500/10"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[7.5px] font-bold uppercase tracking-wider px-1 py-0.2 rounded border bg-blue-50 text-blue-600 border-blue-200">
                              Active
                            </span>
                            <span className="text-[7.5px] font-mono text-blue-500 font-semibold">
                              {t.id}
                            </span>
                          </div>
                          <p className="text-[9px] font-semibold text-slate-900 leading-tight mb-1 line-clamp-2">
                            {t.title}
                          </p>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[8px] text-slate-400">
                            <span className="truncate max-w-[50px]">{t.category}</span>
                            <span className="w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-[7px]">
                              {t.assignee}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Completed */}
                  <div className="flex flex-col bg-emerald-50/40 border border-emerald-200/60 rounded-lg p-1.5 overflow-hidden min-h-0">
                    <div className="flex items-center justify-between pb-1 border-b border-emerald-200/60 mb-1.5 shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[9.5px] font-bold text-emerald-800">Completed</span>
                      </div>
                      <span className="text-[8.5px] font-mono text-emerald-700 font-semibold px-1 rounded bg-emerald-100">
                        {filteredCompleted.length}
                      </span>
                    </div>

                    <div className="space-y-1.5 overflow-y-auto pr-0.5 min-h-0 flex-1">
                      {filteredCompleted.map((t) => (
                        <div
                          key={t.id}
                          className="p-1.5 bg-white rounded-md border border-emerald-200/90 shadow-2xs hover:border-emerald-300 transition-colors animate-in fade-in"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[7.5px] font-bold uppercase tracking-wider px-1 py-0.2 rounded border bg-emerald-50 text-emerald-600 border-emerald-200">
                              Done
                            </span>
                            <span className="text-[7.5px] font-mono text-slate-400">{t.id}</span>
                          </div>
                          <p className="text-[9px] font-semibold text-slate-900 leading-tight mb-1 line-clamp-2">
                            {t.title}
                          </p>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[8px] text-slate-400">
                            <span className="truncate max-w-[50px]">{t.category}</span>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Add Task Interactive Modal (Scene 3) ── */}
                {isAddTaskModalOpen && (
                  <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px] flex items-center justify-center p-3 z-30 animate-in fade-in duration-150">
                    <div className="w-full max-w-[240px] bg-white rounded-xl border border-slate-200 shadow-xl p-3 animate-in zoom-in-95 duration-150">
                      <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 mb-2">
                        <h4 className="text-[10px] font-bold text-slate-900">Add New Task</h4>
                        <button
                          type="button"
                          onClick={() => setIsAddTaskModalOpen(false)}
                          className="p-0.5 rounded text-slate-400 hover:text-slate-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <label className="text-[8px] font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                            Task Title
                          </label>
                          <input
                            ref={modalInputRef}
                            type="text"
                            value={newTaskTitle}
                            readOnly
                            placeholder="Enter task description..."
                            className="w-full px-2 py-1 bg-slate-50 border border-slate-300 rounded text-[9px] font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 text-[8px]">
                          <div>
                            <span className="text-slate-400 block mb-0.5 font-bold uppercase text-[7px]">
                              Category
                            </span>
                            <span className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-700 block truncate font-medium">
                              Auth Provider
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-400 block mb-0.5 font-bold uppercase text-[7px]">
                              Priority
                            </span>
                            <span className="px-1.5 py-0.5 bg-rose-50 text-rose-600 rounded block font-medium">
                              High
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-1.5 pt-1.5 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => setIsAddTaskModalOpen(false)}
                            className="px-2 py-1 text-[8.5px] font-semibold text-slate-500 hover:bg-slate-100 rounded"
                          >
                            Cancel
                          </button>
                          <button
                            ref={saveTaskBtnRef}
                            type="button"
                            className="px-2.5 py-1 text-[8.5px] font-bold bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors shadow-2xs"
                          >
                            Save Task
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════════
              VIEW B: CHANGES CODE DIFF (CHANGES TAB - SCENE 5)
             ══════════════════════════════════════════════════════ */}
          {activeTab === "changes" && (
            <div className="flex-1 flex flex-col bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden animate-in fade-in duration-200 min-h-0">
              {/* File Diff Header */}
              <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5 text-[9.5px]">
                  <Code2 className="w-3.5 h-3.5 text-blue-600" />
                  <span className="font-mono font-semibold text-slate-800">
                    src/components/dashboard/FilterState.tsx
                  </span>
                  <span className="text-[8px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                    MODIFIED BY WYREFY AI
                  </span>
                </div>
                <span className="text-[8.5px] font-mono text-slate-400">git diff (HEAD~1)</span>
              </div>

              {/* Code Diff Display */}
              <div className="flex-1 p-3 bg-slate-950 text-slate-200 font-mono text-[9px] leading-relaxed overflow-y-auto">
                <div className="text-slate-500 pb-1">
                  @@ -14,6 +14,8 @@ export function useTaskFilter(tasks, activeStatus) &#123;
                </div>
                <div className="text-slate-400">
                  {"  "}const [filter, setFilter] = useState(activeStatus);
                </div>
                <div className="bg-rose-950/50 text-rose-300 border-l-2 border-rose-500 px-1.5 py-0.5">
                  - const filteredTasks = tasks; // BUG: status filter not applied
                </div>
                <div className="bg-emerald-950/50 text-emerald-300 border-l-2 border-emerald-500 px-1.5 py-0.5">
                  + const filteredTasks = filter === &apos;all&apos;
                </div>
                <div className="bg-emerald-950/50 text-emerald-300 border-l-2 border-emerald-500 px-1.5 py-0.5">
                  + {"  "}? tasks
                </div>
                <div className="bg-emerald-950/50 text-emerald-300 border-l-2 border-emerald-500 px-1.5 py-0.5">
                  + {"  "}: tasks.filter((task) =&gt; task.status === filter);
                </div>
                <div className="text-slate-400">{"  "}return &#123; filteredTasks &#125;;</div>
                <div className="text-slate-500 pt-2 border-t border-slate-800 mt-2 text-[8px]">
                  ✓ Patch verified syntax clean · Zero regression detected
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ══════════════════════════════════════════════════════
            3. RIGHT-SIDE TEST RUNNER & VALIDATION PANEL
           ══════════════════════════════════════════════════════ */}
        <aside className="w-36 sm:w-40 lg:w-44 border-l border-slate-200/80 bg-white/95 flex flex-col p-2.5 text-[9.5px] shrink-0 overflow-y-auto min-h-0">
          {/* Header */}
          <div className="pb-1.5 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1 font-bold uppercase tracking-wider text-slate-700 text-[9px]">
              <ShieldCheck className="w-3 h-3 text-blue-600" />
              <span>Test Runner</span>
            </div>
            <span
              className={`font-mono text-[8px] font-bold px-1.5 py-0.2 rounded ${
                step === 3
                  ? "bg-rose-100 text-rose-700"
                  : step === 4
                  ? "bg-blue-100 text-blue-700"
                  : step === 6
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {step === 0 && "IDLE"}
              {step === 1 && "STARTING"}
              {step === 2 && "RUNNING"}
              {step === 3 && "FAILED"}
              {step === 4 && "AI PATCH"}
              {step === 5 && "RETESTING"}
              {step === 6 && "PASSED"}
            </span>
          </div>

          {/* Test Status Banner */}
          <div className="py-2 border-b border-slate-100 shrink-0">
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Active Status
            </span>
            <div className="text-[9.5px] font-medium text-slate-700">
              {step === 0 && "Ready to validate"}
              {step === 1 && "Running automated tests..."}
              {step === 2 && "Interacting with preview..."}
              {step === 3 && (
                <span className="text-rose-600 font-semibold block">
                  1 test failed: filter logic
                </span>
              )}
              {step === 4 && (
                <span className="text-blue-600 font-semibold block">
                  AI applying self-healing fix...
                </span>
              )}
              {step === 5 && "Re-validating interactions..."}
              {step === 6 && (
                <span className="text-emerald-600 font-bold block">
                  All tests passed (4/4)
                </span>
              )}
            </div>
          </div>

          {/* ── Test Suite Checklist ── */}
          <div className="py-2 space-y-1.5 border-b border-slate-100 shrink-0">
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
              Automated Tests
            </span>

            {/* Test 1: Task Creation */}
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-slate-600 truncate max-w-[75px]">Task creation</span>
              {step >= 2 ? (
                <span className="inline-flex items-center gap-0.5 text-emerald-600 font-semibold text-[8px] shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" /> Passed
                </span>
              ) : step === 1 ? (
                <Loader2 className="w-2.5 h-2.5 text-blue-500 animate-spin shrink-0" />
              ) : (
                <span className="text-slate-400 text-[8px] shrink-0">Queued</span>
              )}
            </div>

            {/* Test 2: Status Filtering */}
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-slate-600 truncate max-w-[75px]">Status filtering</span>
              {step === 3 ? (
                <span className="inline-flex items-center gap-0.5 text-rose-600 font-semibold text-[8px] shrink-0">
                  <AlertCircle className="w-2.5 h-2.5" /> Failed
                </span>
              ) : step === 4 ? (
                <span className="inline-flex items-center gap-0.5 text-blue-600 font-semibold text-[8px] shrink-0">
                  <Sparkles className="w-2.5 h-2.5 animate-pulse" /> Fixing
                </span>
              ) : step >= 5 ? (
                <span className="inline-flex items-center gap-0.5 text-emerald-600 font-semibold text-[8px] shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" /> Passed
                </span>
              ) : (
                <span className="text-slate-400 text-[8px] shrink-0">Pending</span>
              )}
            </div>

            {/* Test 3: UI Interactions */}
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-slate-600 truncate max-w-[75px]">UI interactions</span>
              {step >= 5 ? (
                <span className="inline-flex items-center gap-0.5 text-emerald-600 font-semibold text-[8px] shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" /> Passed
                </span>
              ) : (
                <span className="text-slate-400 text-[8px] shrink-0">Pending</span>
              )}
            </div>

            {/* Test 4: Responsive Layout */}
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-slate-600 truncate max-w-[75px]">Responsive layout</span>
              {step >= 5 ? (
                <span className="inline-flex items-center gap-0.5 text-emerald-600 font-semibold text-[8px] shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" /> Passed
                </span>
              ) : (
                <span className="text-slate-400 text-[8px] shrink-0">Pending</span>
              )}
            </div>
          </div>

          {/* AI Self-Healing Compact Status Box (Scene 5) */}
          {step === 4 && (
            <div className="py-2 space-y-1 animate-in fade-in shrink-0">
              <span className="text-[8px] font-bold uppercase tracking-wider text-blue-600 block">
                Wyrefy AI Fix
              </span>
              <div className="p-1.5 bg-blue-50/80 border border-blue-200 rounded text-[8.5px] text-blue-800 space-y-0.5">
                <div className="flex items-center gap-1">
                  <Check className="w-2 h-2 text-blue-600 stroke-[3]" />
                  <span>Analyzing issue</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-2 h-2 text-blue-600 stroke-[3]" />
                  <span>Updating filter logic</span>
                </div>
                <div className="flex items-center gap-1">
                  <Check className="w-2 h-2 text-blue-600 stroke-[3]" />
                  <span>Applying fix</span>
                </div>
              </div>
            </div>
          )}

          {/* Final Success Summary (Scene 7) */}
          {step === 6 && (
            <div className="mt-auto pt-2 border-t border-slate-100 animate-in fade-in shrink-0">
              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-1">
                <div className="flex items-center gap-1 font-bold text-[9.5px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span>All tests passed</span>
                </div>
                <p className="text-[8.5px] leading-tight text-emerald-700">
                  Application validated successfully in Cloud Sandbox.
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
