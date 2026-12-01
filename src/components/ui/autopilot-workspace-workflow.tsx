"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  GitBranch,
  Inbox,
  Layers,
  MessageSquareCode,
  Sparkles,
  UserCheck,
} from "lucide-react";

export type AutopilotTaskStatus = "reading" | "drafting" | "shipped" | "review";

export interface AutopilotLiveTask {
  id: string;
  initials: string;
  avatarBg: string;
  author: string;
  title: string;
  channel: string;
  time: string;
  status: AutopilotTaskStatus;
  prompt: string;
  readingLabel: string;
  reply: string;
  diffBadge?: string;
}

const INITIAL_TASKS: AutopilotLiveTask[] = [
  {
    id: "t-1",
    initials: "NP",
    avatarBg: "bg-blue-100 text-blue-700",
    author: "Nina Park",
    title: "Add Stripe webhook guard",
    channel: "GitHub PR · main",
    time: "now",
    status: "reading",
    prompt: "Can we verify Stripe webhook signatures and add Vitest coverage before deploying?",
    readingLabel: "reading checkout.ts & running sandbox",
    reply:
      "Added HMAC signature verification in src/api/webhook.ts and 6 Vitest cases. All 33/33 checks pass in the sandbox.",
    diffBadge: "+42 / -6 lines · 33/33 passed",
  },
  {
    id: "t-2",
    initials: "RO",
    avatarBg: "bg-indigo-100 text-indigo-700",
    author: "Rafael Ortiz",
    title: "Auth token refresh race",
    channel: "Jira · WYR-412",
    time: "now",
    status: "review",
    prompt: "Users see a 401 when two tabs refresh expired JWTs simultaneously.",
    readingLabel: "inspecting authMiddleware.ts",
    reply:
      "Implemented a shared refresh promise mutex and escalated to Marcus for security sign-off.",
    diffBadge: "Ready for Marcus · 1 file",
  },
  {
    id: "t-3",
    initials: "CN",
    avatarBg: "bg-sky-100 text-sky-700",
    author: "Clara Novak",
    title: "Sync Figma pricing cards",
    channel: "Figma · v2.4",
    time: "2m",
    status: "shipped",
    prompt: "Update the pricing tier spacing and mobile breakpoints from the latest Figma frame.",
    readingLabel: "syncing Figma tokens",
    reply:
      "Updated PricingSection.tsx tokens, verified 3 viewports in Live Preview, and deployed to staging.",
    diffBadge: "Deployed · 18s build",
  },
  {
    id: "t-4",
    initials: "BI",
    avatarBg: "bg-blue-50 text-blue-600",
    author: "Ben Ito",
    title: "Export filtered CSV rows",
    channel: "GitHub PR · feat/csv",
    time: "5m",
    status: "shipped",
    prompt: "Export only the active table filters when clicking Download CSV.",
    readingLabel: "checking table state",
    reply:
      "Wired current filter predicate into exportCsv() and verified edge cases with empty results.",
    diffBadge: "98% coverage · Shipped",
  },
  {
    id: "t-5",
    initials: "AB",
    avatarBg: "bg-indigo-50 text-indigo-600",
    author: "Aisha Bello",
    title: "Postgres pool limits",
    channel: "Docker · prod",
    time: "9m",
    status: "review",
    prompt: "Raise connection pool ceiling for the analytics worker container.",
    readingLabel: "checking compose config",
    reply:
      "Updated pool max to 25 and flagged production env secret rotation for Marcus.",
    diffBadge: "Awaiting approval",
  },
  {
    id: "t-6",
    initials: "TV",
    avatarBg: "bg-sky-50 text-sky-700",
    author: "Tomás Varga",
    title: "Fix mobile nav sheet",
    channel: "Figma · Mobile",
    time: "14m",
    status: "shipped",
    prompt: "Ensure Escape key closes the mobile navigation drawer cleanly.",
    readingLabel: "testing keyboard focus",
    reply:
      "Added Escape listener and focus-return handler in Navbar.tsx. Verified across mobile breakpoints.",
    diffBadge: "Shipped · Verified",
  },
];

const INCOMING_QUEUE: Omit<AutopilotLiveTask, "id" | "time">[] = [
  {
    initials: "GL",
    avatarBg: "bg-blue-100 text-blue-700",
    author: "Grace Liu",
    title: "OAuth callback redirect",
    channel: "GitHub PR · auth",
    status: "reading",
    prompt: "Preserve the user's intended destination URL after SSO sign-in.",
    readingLabel: "reading callback route",
    reply:
      "Stored sanitized next path in state cookie and added redirect unit tests. All checks green.",
    diffBadge: "+28 / -4 lines · Shipped",
  },
  {
    initials: "MK",
    avatarBg: "bg-sky-100 text-sky-700",
    author: "Maya Kapoor",
    title: "Dark-mode contrast audit",
    channel: "Figma · Tokens",
    status: "reading",
    prompt: "Verify WCAG AA contrast on secondary buttons and badges.",
    readingLabel: "scanning CSS variables",
    reply:
      "Adjusted muted slate tokens to meet 4.6:1 contrast across all cards and pills.",
    diffBadge: "Verified · Deployed",
  },
];

function StatusPill({ status }: { status: AutopilotTaskStatus }) {
  if (status === "reading") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full text-[9px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 shrink-0">
        <span className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
        Reading
      </span>
    );
  }
  if (status === "drafting") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full text-[9px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 shrink-0">
        <span className="w-1 h-1 rounded-full bg-blue-600 animate-pulse" />
        Building
      </span>
    );
  }
  if (status === "review") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full text-[9px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shrink-0">
        <span className="w-1 h-1 rounded-full bg-indigo-500" />
        To Marcus
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full text-[9px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shrink-0">
      <span className="w-1 h-1 rounded-full bg-emerald-500" />
      Shipped
    </span>
  );
}

export function AutopilotWorkspaceWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}) {
  const [tasks, setTasks] = useState<AutopilotLiveTask[]>(INITIAL_TASKS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_TASKS[0].id);
  const [pinned, setPinned] = useState(false);
  const [activeCount, setActiveCount] = useState(18);
  const [shippedCount, setShippedCount] = useState(1331);
  const [typedLen, setTypedLen] = useState(0);
  const [queueIdx, setQueueIdx] = useState(0);

  const selectedTask = tasks.find((t) => t.id === selectedId) ?? tasks[0];

  useEffect(() => {
    if (onUrlChange) {
      onUrlChange("wyrefy.app/autopilot");
    }
  }, [onUrlChange]);

  // Progress the selected reading -> drafting -> shipped
  useEffect(() => {
    if (!isActive) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    if (selectedTask.status === "reading") {
      const t = window.setTimeout(() => {
        setTasks((prev) =>
          prev.map((item) =>
            item.id === selectedTask.id ? { ...item, status: "drafting" } : item
          )
        );
        setTypedLen(0);
      }, 1600);
      return () => window.clearTimeout(t);
    }

    if (selectedTask.status === "drafting") {
      if (typedLen < selectedTask.reply.length) {
        const t = window.setTimeout(() => {
          setTypedLen((n) => Math.min(selectedTask.reply.length, n + 4));
        }, 24);
        return () => window.clearTimeout(t);
      } else {
        const t = window.setTimeout(() => {
          setTasks((prev) =>
            prev.map((item) =>
              item.id === selectedTask.id ? { ...item, status: "shipped" } : item
            )
          );
          setShippedCount((c) => c + 1);
          if (onComplete) onComplete();
        }, 450);
        return () => window.clearTimeout(t);
      }
    }
  }, [isActive, selectedTask.id, selectedTask.status, selectedTask.reply.length, typedLen, onComplete]);

  // Autopilot incoming tasks every ~5.5s
  useEffect(() => {
    if (!isActive) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      const next = INCOMING_QUEUE[queueIdx % INCOMING_QUEUE.length];
      const newId = `live-${Date.now()}`;
      const created: AutopilotLiveTask = {
        ...next,
        id: newId,
        time: "now",
        status: "reading",
      };
      setTasks((prev) => [created, ...prev.slice(0, 6)]);
      setActiveCount((c) => c + 1);
      setQueueIdx((q) => q + 1);
      if (!pinned) {
        setSelectedId(newId);
        setTypedLen(0);
      }
    }, 5500);

    return () => window.clearInterval(id);
  }, [isActive, pinned, queueIdx]);

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden select-none">
      {/* 3-Column Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-[128px_215px_1fr] overflow-hidden">
        {/* Col 1: Sidebar */}
        <div className="hidden sm:flex flex-col justify-between bg-[#f8fbff] border-r border-slate-200/80 p-1.5 text-[10px]">
          <div className="space-y-2.5">
            <div>
              <div className="text-[8.5px] font-semibold uppercase tracking-[0.07em] text-slate-400 px-1.5 mb-1">
                Workspace
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center justify-between px-1.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    <Inbox className="w-2.5 h-2.5 shrink-0" />
                    All active
                  </span>
                  <span className="tabular-nums text-[9.5px]">{activeCount}</span>
                </div>
                <div className="flex items-center justify-between px-1.5 py-1 rounded-md text-slate-500 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="w-2.5 h-2.5 shrink-0" />
                    To Marcus
                  </span>
                  <span className="tabular-nums text-[9.5px]">10</span>
                </div>
                <div className="flex items-center justify-between px-1.5 py-1 rounded-md text-slate-500 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                    Shipped
                  </span>
                  <span className="tabular-nums text-[9.5px] font-semibold text-blue-600">
                    {shippedCount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="text-[8.5px] font-semibold uppercase tracking-[0.07em] text-slate-400 px-1.5 mb-1">
                Sources
              </div>
              <div className="space-y-0.5 text-slate-500">
                <div className="flex items-center gap-1.5 px-1.5 py-1 rounded-md whitespace-nowrap">
                  <GitBranch className="w-2.5 h-2.5 shrink-0" />
                  <span>GitHub PRs</span>
                </div>
                <div className="flex items-center gap-1.5 px-1.5 py-1 rounded-md whitespace-nowrap">
                  <Layers className="w-2.5 h-2.5 shrink-0" />
                  <span>Figma Specs</span>
                </div>
                <div className="flex items-center gap-1.5 px-1.5 py-1 rounded-md whitespace-nowrap">
                  <MessageSquareCode className="w-2.5 h-2.5 shrink-0" />
                  <span>Jira Issues</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Task List */}
        <div className="border-r border-slate-200/80 flex flex-col bg-white overflow-hidden">
          <div className="flex items-center justify-between px-2 py-1 border-b border-slate-200/80 shrink-0">
            <span className="text-[10px] font-semibold text-slate-800">All active</span>
            {pinned ? (
              <button
                type="button"
                onClick={() => {
                  setPinned(false);
                  setSelectedId(tasks[0].id);
                }}
                className="text-[9px] font-medium text-blue-600 hover:underline cursor-pointer"
              >
                Follow live
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-[9px] font-medium text-blue-600">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                Live
              </span>
            )}
          </div>

          <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
            {tasks.map((t) => {
              const isSel = t.id === selectedTask.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(t.id);
                    setPinned(true);
                    setTypedLen(t.reply.length);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center gap-2 transition-colors cursor-pointer ${
                    isSel ? "bg-blue-50/75" : "hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-semibold shrink-0 ${t.avatarBg}`}
                  >
                    {t.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold text-slate-800 truncate">
                        {t.author}
                      </span>
                      <span className="text-[8.5px] text-slate-400 shrink-0">{t.time}</span>
                    </div>
                    <div className="text-[9.5px] text-slate-500 truncate">{t.title}</div>
                  </div>
                  <StatusPill status={t.status} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Col 3: Detail & Live Agent Stream */}
        <div className="bg-white p-2.5 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="pb-1.5 border-b border-slate-100">
              <h2 className="text-[11px] font-semibold text-slate-900 truncate">
                {selectedTask.title}
              </h2>
              <p className="text-[9.5px] text-slate-500 mt-0.5">
                {selectedTask.author} via {selectedTask.channel}
              </p>
            </div>

            <div className="mt-2.5 flex items-start gap-1.5">
              <span
                className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[8px] font-semibold shrink-0 ${selectedTask.avatarBg}`}
              >
                {selectedTask.initials}
              </span>
              <div className="rounded-xl rounded-tl-sm bg-slate-50 border border-slate-200/80 px-2.5 py-1.5 text-[10px] text-slate-800 leading-snug">
                {selectedTask.prompt}
              </div>
            </div>

            <div className="mt-2.5 flex items-start gap-1.5">
              <span className="w-4.5 h-4.5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-2.5 h-2.5" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[9.5px] text-slate-500 mb-1">
                  <strong className="text-slate-900 font-semibold">Wyrefy AI</strong>{" "}
                  {selectedTask.status === "reading"
                    ? selectedTask.readingLabel
                    : "in isolated sandbox"}
                </div>

                {selectedTask.status === "reading" ? (
                  <div className="rounded-xl rounded-tl-sm bg-blue-50/70 border border-blue-100 p-2 space-y-1.5">
                    <div className="h-1.5 w-4/5 rounded bg-blue-200/70 animate-pulse" />
                    <div className="h-1.5 w-3/5 rounded bg-blue-200/60 animate-pulse" />
                  </div>
                ) : (
                  <div className="rounded-xl rounded-tl-sm bg-blue-50/80 border border-blue-200/70 px-2.5 py-1.5 text-[10px] text-slate-800 leading-snug">
                    {selectedTask.status === "drafting"
                      ? selectedTask.reply.slice(0, typedLen)
                      : selectedTask.reply}
                    {selectedTask.status === "drafting" && (
                      <span className="inline-block w-1 h-2.5 bg-blue-600 ml-0.5 align-middle animate-pulse" />
                    )}
                  </div>
                )}

                {selectedTask.status !== "reading" && selectedTask.diffBadge && (
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-slate-200/80 text-[9px] font-medium text-slate-800 shadow-2xs">
                    <CheckCircle2 className="w-2.5 h-2.5 text-blue-600" />
                    <span>{selectedTask.diffBadge}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
