"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Check,
  CheckCircle2,
  Loader2,
  SquarePen,
  Archive,
  MessageSquare,
  FolderPlus,
  Settings,
  Mail,
  FolderOpen,
  GitBranch,
  Database,
  ListChecks,
  Activity,
  FileText,
  BarChart3,
  ChevronRight,
  X,
  Plug,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

export interface AppIntegrationWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

interface ExternalAppItem {
  id: string;
  name: string;
  description: string;
  category: "Popular" | "New & Noteworthy";
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  permissions: string[];
}

const EXTERNAL_APPS: ExternalAppItem[] = [
  {
    id: "mailflow",
    name: "MailFlow",
    description: "Read and manage team messages",
    category: "Popular",
    icon: Mail,
    iconBg: "bg-rose-50 border-rose-200/70",
    iconColor: "text-rose-600",
    permissions: ["Read incoming messages", "Draft and send replies"],
  },
  {
    id: "cloudvault",
    name: "CloudVault",
    description: "Docs, sheets, and shared files",
    category: "Popular",
    icon: FolderOpen,
    iconBg: "bg-blue-50 border-blue-200/70",
    iconColor: "text-blue-600",
    permissions: ["Access workspace folders", "Sync document updates"],
  },
  {
    id: "codesync",
    name: "CodeSync",
    description: "Track changes, reviews, and flows",
    category: "Popular",
    icon: GitBranch,
    iconBg: "bg-slate-100 border-slate-200",
    iconColor: "text-slate-800",
    permissions: ["Read repository branches", "Sync review status & updates"],
  },
  {
    id: "datagrid",
    name: "DataGrid",
    description: "Manage and query workspaces",
    category: "Popular",
    icon: Database,
    iconBg: "bg-emerald-50 border-emerald-200/70",
    iconColor: "text-emerald-600",
    permissions: ["Inspect workspace schemas", "Run read-only queries"],
  },
  {
    id: "taskboard",
    name: "TaskBoard",
    description: "Organize sprints and team tasks",
    category: "Popular",
    icon: ListChecks,
    iconBg: "bg-indigo-50 border-indigo-200/70",
    iconColor: "text-indigo-600",
    permissions: ["Read assigned tasks", "Update task status automatically"],
  },
  {
    id: "pulsedesk",
    name: "PulseDesk",
    description: "Monitor alerts and live activity",
    category: "Popular",
    icon: Activity,
    iconBg: "bg-amber-50 border-amber-200/70",
    iconColor: "text-amber-600",
    permissions: ["Stream workspace events", "Acknowledge active alerts"],
  },
  {
    id: "notecraft",
    name: "NoteCraft",
    description: "Capture specs and project notes",
    category: "New & Noteworthy",
    icon: FileText,
    iconBg: "bg-violet-50 border-violet-200/70",
    iconColor: "text-violet-600",
    permissions: ["Read project specifications", "Attach notes to tasks"],
  },
  {
    id: "metrichub",
    name: "MetricHub",
    description: "Track analytics and reports",
    category: "New & Noteworthy",
    icon: BarChart3,
    iconBg: "bg-cyan-50 border-cyan-200/70",
    iconColor: "text-cyan-600",
    permissions: ["View performance metrics", "Export summary reports"],
  },
];

export function AppIntegrationWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: AppIntegrationWorkflowProps) {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"Public" | "Connected">("Public");
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [selectedApp, setSelectedApp] = useState<ExternalAppItem | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Cursor animation state
  const [cursorPos, setCursorPos] = useState({ x: 52, y: 45 });
  const [isClicking, setIsClicking] = useState(false);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const codesyncRef = useRef<HTMLButtonElement>(null);
  const taskboardRef = useRef<HTMLButtonElement>(null);
  const connectBtnRef = useRef<HTMLButtonElement>(null);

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
      if (contRect.width === 0 || contRect.height === 0) return;

      const x = ((targetRect.left + targetRect.width / 2 - contRect.left) / contRect.width) * 100;
      const y = ((targetRect.top + targetRect.height / 2 - contRect.top) / contRect.height) * 100;

      setCursorPos({
        x: Math.max(4, Math.min(95, x)),
        y: Math.max(4, Math.min(95, y)),
      });
    },
    []
  );

  const triggerClick = useCallback(
    (callback?: () => void) => {
      setIsClicking(true);
      timeoutRef.current = setTimeout(() => {
        setIsClicking(false);
        callback?.();
      }, 170);
    },
    []
  );

  const restartWorkflow = useCallback(() => {
    clearTimer();
    setConnectedIds([]);
    setSelectedApp(null);
    setIsConnecting(false);
    setActiveFilter("Public");
    setSearchQuery("");
    setCursorPos({ x: 52, y: 45 });
    setStep(0);
    onUrlChange?.("wyrefy.app/app-integration");
  }, [clearTimer, onUrlChange]);

  useEffect(() => {
    if (!isActive) {
      clearTimer();
      return;
    }
    setIsPaused(false);
    restartWorkflow();
    return () => clearTimer();
  }, [isActive, restartWorkflow, clearTimer]);

  // Automated walkthrough:
  // 0 -> pause -> 1 (click CodeSync) -> 2 (click Connect) -> 3 (click TaskBoard) -> 4 (click Connect) -> 5 (complete/loop)
  useEffect(() => {
    if (!isActive || isPaused) return;
    clearTimer();

    if (step === 0) {
      onUrlChange?.("wyrefy.app/app-integration");
      timeoutRef.current = setTimeout(() => setStep(1), 650);
    } else if (step === 1) {
      // Move cursor to CodeSync app row and click
      moveToElement(codesyncRef.current, { x: 40, y: 48 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          const app = EXTERNAL_APPS.find((a) => a.id === "codesync") || null;
          setSelectedApp(app);
          setStep(2);
        });
      }, 520);
    } else if (step === 2) {
      // Move cursor to Connect button in modal and click
      timeoutRef.current = setTimeout(() => {
        moveToElement(connectBtnRef.current, { x: 64, y: 66 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setIsConnecting(true);
            timeoutRef.current = setTimeout(() => {
              setIsConnecting(false);
              setConnectedIds((prev) => (prev.includes("codesync") ? prev : [...prev, "codesync"]));
              setSelectedApp(null);
              setStep(3);
            }, 520);
          });
        }, 480);
      }, 280);
    } else if (step === 3) {
      // Move cursor to TaskBoard app row and click
      timeoutRef.current = setTimeout(() => {
        moveToElement(taskboardRef.current, { x: 40, y: 62 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            const app = EXTERNAL_APPS.find((a) => a.id === "taskboard") || null;
            setSelectedApp(app);
            setStep(4);
          });
        }, 520);
      }, 450);
    } else if (step === 4) {
      // Move cursor to Connect button in modal and click
      timeoutRef.current = setTimeout(() => {
        moveToElement(connectBtnRef.current, { x: 64, y: 66 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setIsConnecting(true);
            timeoutRef.current = setTimeout(() => {
              setIsConnecting(false);
              setConnectedIds((prev) => (prev.includes("taskboard") ? prev : [...prev, "taskboard"]));
              setSelectedApp(null);
              setCursorPos({ x: 50, y: 35 });
              setStep(5);
            }, 520);
          });
        }, 480);
      }, 280);
    } else if (step === 5) {
      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 2400);
    }

    return () => clearTimer();
  }, [step, isActive, isPaused, clearTimer, moveToElement, triggerClick, onUrlChange, onComplete, restartWorkflow]);

  const filteredApps = EXTERNAL_APPS.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      activeFilter === "Public" ? true : connectedIds.includes(app.id);
    return matchesSearch && matchesFilter;
  });

  const popularApps = filteredApps.filter((a) => a.category === "Popular");
  const newApps = filteredApps.filter((a) => a.category === "New & Noteworthy");

  const handleManualAppClick = (app: ExternalAppItem) => {
    setIsPaused(true);
    clearTimer();
    setSelectedApp(app);
  };

  const handleManualConnectToggle = () => {
    if (!selectedApp || isConnecting) return;
    setIsPaused(true);
    clearTimer();
    const isAlreadyConnected = connectedIds.includes(selectedApp.id);
    if (isAlreadyConnected) {
      setConnectedIds((prev) => prev.filter((id) => id !== selectedApp.id));
      setSelectedApp(null);
      return;
    }
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setConnectedIds((prev) =>
        prev.includes(selectedApp.id) ? prev : [...prev, selectedApp.id]
      );
      setSelectedApp(null);
    }, 450);
  };

  const renderAppRow = (app: ExternalAppItem) => {
    const Icon = app.icon;
    const isConnected = connectedIds.includes(app.id);
    const rowRef =
      app.id === "codesync"
        ? codesyncRef
        : app.id === "taskboard"
        ? taskboardRef
        : undefined;

    return (
      <button
        key={app.id}
        ref={rowRef}
        type="button"
        onClick={() => handleManualAppClick(app)}
        className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border text-left transition-all duration-150 cursor-pointer group ${
          selectedApp?.id === app.id
            ? "bg-slate-100/90 border-slate-300 shadow-2xs"
            : isConnected
            ? "bg-emerald-50/40 border-emerald-200/70 hover:bg-emerald-50/70"
            : "bg-white border-slate-200/70 hover:bg-slate-50 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg border flex items-center justify-center shrink-0 ${app.iconBg}`}
          >
            <Icon className={`w-3.5 h-3.5 ${app.iconColor}`} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-900 truncate">
                {app.name}
              </span>
              {isConnected && (
                <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded bg-emerald-100/80 text-emerald-700 text-[7px] sm:text-[8px] font-semibold shrink-0">
                  Connected
                </span>
              )}
            </div>
            <p className="text-[8px] sm:text-[9px] text-slate-500 truncate leading-tight">
              {app.description}
            </p>
          </div>
        </div>

        <span
          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
            isConnected
              ? "bg-emerald-100 text-emerald-700"
              : "text-slate-400 group-hover:text-slate-800 group-hover:bg-slate-100"
          }`}
        >
          {isConnected ? (
            <Check className="w-3 h-3 stroke-[2.5]" />
          ) : (
            <Plus className="w-3 h-3 stroke-[2.2]" />
          )}
        </span>
      </button>
    );
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={() => setIsPaused(true)}
      className="relative w-full h-full flex flex-col bg-slate-50/50 text-slate-800 overflow-hidden font-sans min-h-0"
    >
      {/* ── Realistic Mouse Cursor (auto-play) ── */}
      {!isPaused && (
        <div
          className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
          style={{
            left: `${cursorPos.x}%`,
            top: `${cursorPos.y}%`,
          }}
        >
          {isClicking && (
            <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900/25 animate-ping pointer-events-none" />
          )}
          <svg
            width="20"
            height="20"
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
      )}

      {/* ── Wyrefy Top Navigation Bar ── */}
      <header className="w-full bg-white border-b border-slate-200/90 px-2.5 sm:px-3 py-1 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
          <BrandLogo className="w-3.5 h-3.5 text-slate-900 shrink-0" />
          <span className="text-slate-300 text-[10px]">/</span>
          <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 truncate">
            App Integration
          </span>
          <span className="text-slate-300 text-[10px]">/</span>
          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-900 tracking-tight truncate">
            External Apps
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] text-slate-500 shrink-0">
          <span className="font-medium text-slate-600 hidden xs:inline">
            user@wyrefy.com
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300 hidden xs:inline" />
          <button
            type="button"
            onClick={restartWorkflow}
            className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </header>

      {/* ── Workspace Body: Left Sidebar + Directory Canvas ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="hidden sm:flex w-28 md:w-36 shrink-0 bg-white border-r border-slate-200/80 flex-col justify-between p-1.5 select-none">
          <div className="space-y-1.5 min-h-0 overflow-y-auto">
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={restartWorkflow}
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <SquarePen className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">New thread</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <Archive className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">Archive</span>
              </button>
            </div>

            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100/80 border border-slate-200/60 text-slate-400">
              <Search className="w-2.5 h-2.5 shrink-0" />
              <span className="text-[8px] sm:text-[9px] truncate">Search threads</span>
            </div>

            <div className="space-y-0.5">
              <div className="px-1.5 text-[8px] font-medium text-slate-400">
                Workspace
              </div>
              <div className="flex items-center justify-between gap-1 px-1.5 py-0.5 rounded bg-slate-200/60 text-slate-900">
                <div className="flex items-center gap-1 min-w-0">
                  <Plug className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                  <span className="text-[9px] font-semibold truncate">Integrations</span>
                </div>
                <span className="text-[7px] text-slate-500 shrink-0">
                  {connectedIds.length}
                </span>
              </div>
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded text-slate-600">
                <MessageSquare className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                <span className="text-[9px] truncate">Active chat</span>
              </div>
            </div>

            <div className="space-y-0.5">
              <div className="px-1.5 flex items-center justify-between text-[8px] font-medium text-slate-400">
                <span>Connected Apps</span>
                <FolderPlus className="w-2.5 h-2.5 text-slate-400" />
              </div>
              {connectedIds.map((id) => {
                const app = EXTERNAL_APPS.find((a) => a.id === id);
                if (!app) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50/70 border border-emerald-200/60 text-emerald-900"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-[8px] font-medium truncate">
                      {app.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 space-y-0.5">
            <button
              type="button"
              className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Settings className="w-2.5 h-2.5 text-slate-500 shrink-0" />
              <span className="truncate">Settings</span>
            </button>
            <div className="px-1.5 text-[7px] sm:text-[8px] text-slate-400 truncate leading-tight">
              user@wyrefy.com
            </div>
          </div>
        </aside>

        {/* ── Main Directory Area (matches screenshot layout in Wyrefy light UI) ── */}
        <main className="relative flex-1 min-w-0 min-h-0 flex flex-col bg-white overflow-hidden">
          {/* Header & Search */}
          <div className="px-3 sm:px-4 pt-2.5 pb-2 border-b border-slate-100 shrink-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h1 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                  Apps
                </h1>
                <p className="text-[8px] sm:text-[9px] text-slate-500 mt-0.5 truncate">
                  Connect external apps so Wyrefy can work across your tools
                </p>
              </div>

              {/* Search pill */}
              <div className="relative w-28 sm:w-36 shrink-0">
                <Search className="w-2.5 h-2.5 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setIsPaused(true);
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Search apps"
                  className="w-full pl-6 pr-2 py-0.5 text-[9px] rounded-full bg-slate-100/90 border border-slate-200/80 text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-slate-400 transition-colors"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  setActiveFilter("Public");
                }}
                className={`px-2.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-semibold transition-colors cursor-pointer ${
                  activeFilter === "Public"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                Public
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  setActiveFilter("Connected");
                }}
                className={`px-2.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-semibold transition-colors cursor-pointer ${
                  activeFilter === "Connected"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                Connected ({connectedIds.length})
              </button>
            </div>
          </div>

          {/* Scrollable 2-Column App Sections */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-2 space-y-2.5 min-h-0">
            {popularApps.length > 0 && (
              <section className="space-y-1.5">
                <div className="flex items-center gap-0.5 text-[10px] sm:text-[11px] font-bold text-slate-900">
                  <span>Popular</span>
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {popularApps.map(renderAppRow)}
                </div>
              </section>
            )}

            {newApps.length > 0 && (
              <section className="space-y-1.5">
                <div className="flex items-center gap-0.5 text-[10px] sm:text-[11px] font-bold text-slate-900">
                  <span>New &amp; Noteworthy</span>
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {newApps.map(renderAppRow)}
                </div>
              </section>
            )}

            {filteredApps.length === 0 && (
              <div className="py-6 text-center text-[10px] text-slate-400">
                No matching external apps found.
              </div>
            )}
          </div>

          {/* ── Connect App Modal Overlay (opens when clicking an app) ── */}
          {selectedApp && (
            <div className="absolute inset-0 z-30 bg-slate-900/20 backdrop-blur-[1px] flex items-center justify-center p-3">
              <div className="w-full max-w-[270px] bg-white rounded-xl border border-slate-200/90 shadow-xl p-3 space-y-2.5 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${selectedApp.iconBg}`}
                    >
                      <selectedApp.icon className={`w-4 h-4 ${selectedApp.iconColor}`} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight truncate">
                        {selectedApp.name}
                      </h2>
                      <p className="text-[8px] sm:text-[9px] text-slate-500 truncate">
                        {selectedApp.description}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      setSelectedApp(null);
                    }}
                    className="p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70 space-y-1">
                  <div className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wider text-slate-500">
                    <ShieldCheck className="w-3 h-3 text-blue-500" />
                    <span>Workspace Access</span>
                  </div>
                  <ul className="space-y-0.5">
                    {selectedApp.permissions.map((perm) => (
                      <li
                        key={perm}
                        className="flex items-center gap-1 text-[9px] text-slate-600"
                      >
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                        <span>{perm}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={isConnecting}
                    onClick={() => {
                      setIsPaused(true);
                      setSelectedApp(null);
                    }}
                    className="px-2 py-1 rounded text-[9px] font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    ref={connectBtnRef}
                    type="button"
                    disabled={isConnecting}
                    onClick={handleManualConnectToggle}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded text-[9px] sm:text-[10px] font-semibold transition-all cursor-pointer ${
                      connectedIds.includes(selectedApp.id)
                        ? "bg-rose-600 hover:bg-rose-700 text-white"
                        : "bg-slate-900 hover:bg-black text-white"
                    }`}
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="w-2.5 h-2.5 animate-spin" />
                        <span>Connecting...</span>
                      </>
                    ) : connectedIds.includes(selectedApp.id) ? (
                      <span>Disconnect</span>
                    ) : (
                      <span>Connect</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
