"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  FolderPlus,
  GitBranch,
  Laptop,
  MonitorPlay,
  Play,
  Plug,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
  Wrench,
  AlertCircle,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { EmptyApplicationUI } from "@/src/components/ui/empty-application-ui";

export { PlanProjectUI } from "@/src/components/ui/plan-project-ui";

function WindowShell({
  url,
  badge,
  badgeClass = "text-emerald-600 bg-emerald-50 border-emerald-200/70",
  dotColor = "#10B981",
  flush = false,
  children,
}: {
  url: string;
  badge: string;
  badgeClass?: string;
  dotColor?: string;
  flush?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/[0.04] overflow-hidden select-none">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-slate-200/80 text-[11px] font-mono text-slate-500 truncate max-w-[200px] sm:max-w-xs">
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: dotColor }}
          />
          <span className="truncate">{url}</span>
        </div>
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${badgeClass}`}
        >
          {badge}
        </span>
      </div>
      <div className={flush ? "bg-white" : "p-4 sm:p-5 bg-gradient-to-b from-white to-slate-50/50"}>
        {children}
      </div>
    </div>
  );
}

export function CreateProjectUI() {
  return (
    <WindowShell
      url="wyrefy.app/new-project"
      badge="Sandbox Ready"
      badgeClass="text-indigo-700 bg-indigo-50 border-indigo-200/80"
      dotColor="#6366F1"
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
            <span className="text-[10px] text-slate-400 block">Project Name</span>
            <span className="text-xs font-semibold text-slate-800">acme-analytics</span>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
            <span className="text-[10px] text-slate-400 block">Stack</span>
            <span className="text-xs font-semibold text-slate-800">Next.js 16 · TS</span>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200/70">
          <div className="flex items-center gap-2">
            <FolderPlus className="w-4 h-4 text-indigo-600" />
            <div>
              <p className="text-xs font-semibold text-slate-900">Cloud Sandbox</p>
              <p className="text-[10px] text-slate-500">4 vCPU · 8 GB RAM · Isolated</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white bg-indigo-600 px-2.5 py-1 rounded-lg">
            <Check className="w-3 h-3" /> Created
          </span>
        </div>
      </div>
    </WindowShell>
  );
}

export function ConnectAppsUI() {
  return (
    <div className="w-full h-[320px] sm:h-[360px] lg:h-[380px]">
      <EmptyApplicationUI
        title="App Integration"
        badge="App Integration"
        isAppIntegration={true}
        isActive={true}
      />
    </div>
  );
}

const UI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StaggerGroup({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : 0.12,
            delayChildren: prefersReducedMotion ? 0 : 0.2,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0.2 : 0.5,
            ease: UI_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TalkToAiUI() {
  return (
    <WindowShell
      url="wyrefy.app/ai-chat"
      badge="Wyrefy AI"
      badgeClass="text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200/80"
      dotColor="#D946EF"
    >
      <StaggerGroup className="space-y-2.5">
        <StaggerItem className="ml-auto max-w-[85%] px-3 py-2 rounded-xl rounded-br-xs bg-slate-900 text-white text-xs leading-relaxed">
          Add role-based access control and an export CSV button to the reports table.
        </StaggerItem>

        <StaggerItem className="mr-auto max-w-[92%] px-3 py-2.5 rounded-xl rounded-bl-xs bg-white border border-slate-200/90 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-fuchsia-600">
            <Sparkles className="w-3 h-3" />
            Wyrefy AI
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Updated <code className="text-[11px] bg-slate-100 px-1 rounded">authGuard.ts</code> and{" "}
            <code className="text-[11px] bg-slate-100 px-1 rounded">ReportsTable.tsx</code> with RBAC checks and CSV export.
          </p>
        </StaggerItem>
      </StaggerGroup>
    </WindowShell>
  );
}

export function PreviewProjectUI() {
  return (
    <WindowShell
      url="preview-94a.wyrefy.app"
      badge="Live Preview"
      badgeClass="text-emerald-700 bg-emerald-50 border-emerald-200/80"
      dotColor="#10B981"
    >
      <StaggerGroup className="space-y-3">
        <StaggerItem className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="p-1 rounded bg-slate-100 text-slate-700">
              <Laptop className="w-3.5 h-3.5" />
            </span>
            <span className="p-1 rounded">
              <Tablet className="w-3.5 h-3.5" />
            </span>
            <span className="p-1 rounded">
              <Smartphone className="w-3.5 h-3.5" />
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
            <MonitorPlay className="w-3.5 h-3.5" /> Hot Reload Active
          </span>
        </StaggerItem>

        <StaggerItem className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">Revenue Overview</span>
            <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              +18.4%
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-10 rounded-lg bg-sky-50 border border-sky-100 p-1.5">
              <div className="w-8 h-1.5 rounded bg-sky-300 mb-1" />
              <div className="w-12 h-2 rounded bg-slate-700" />
            </div>
            <div className="h-10 rounded-lg bg-violet-50 border border-violet-100 p-1.5">
              <div className="w-8 h-1.5 rounded bg-violet-300 mb-1" />
              <div className="w-10 h-2 rounded bg-slate-700" />
            </div>
            <div className="h-10 rounded-lg bg-emerald-50 border border-emerald-100 p-1.5">
              <div className="w-8 h-1.5 rounded bg-emerald-300 mb-1" />
              <div className="w-11 h-2 rounded bg-slate-700" />
            </div>
          </div>
        </StaggerItem>
      </StaggerGroup>
    </WindowShell>
  );
}

export function TestProjectUI() {
  const suites = [
    { name: "Unit Tests", count: "18 / 18 passed", time: "1.2s" },
    { name: "API Integration", count: "9 / 9 passed", time: "2.4s" },
    { name: "E2E User Flows", count: "6 / 6 passed", time: "4.1s" },
  ];

  return (
    <WindowShell
      url="wyrefy.app/test-runner"
      badge="33 / 33 Passed"
      badgeClass="text-teal-700 bg-teal-50 border-teal-200/80"
      dotColor="#14B8A6"
    >
      <StaggerGroup className="space-y-2.5">
        <StaggerItem className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 text-slate-100 font-mono text-[11px]">
          <span className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-teal-400" />
            wyrefy test --all
          </span>
          <span className="text-teal-400 font-semibold">100%</span>
        </StaggerItem>

        <div className="space-y-1.5">
          {suites.map((suite) => (
            <StaggerItem
              key={suite.name}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-slate-200/80"
            >
              <div className="flex items-center gap-2">
                <Play className="w-3 h-3 text-teal-600 fill-teal-600" />
                <span className="text-xs font-medium text-slate-800">{suite.name}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="text-slate-400">{suite.time}</span>
                <span className="font-semibold text-emerald-600">{suite.count}</span>
              </div>
            </StaggerItem>
          ))}
        </div>
      </StaggerGroup>
    </WindowShell>
  );
}

export function ReviewTestCasesUI() {
  const cases = [
    { id: "TC-01", title: "Validates JWT session & role guard", status: "Approved" },
    { id: "TC-02", title: "Exports filtered rows to CSV", status: "Approved" },
    { id: "TC-03", title: "Handles empty state & network retry", status: "Verified" },
  ];

  return (
    <WindowShell
      url="wyrefy.app/test-cases"
      badge="98% Coverage"
      badgeClass="text-blue-700 bg-blue-50 border-blue-200/80"
      dotColor="#3B82F6"
    >
      <StaggerGroup className="space-y-2">
        {cases.map((tc) => (
          <StaggerItem
            key={tc.id}
            className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200/80"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded shrink-0">
                {tc.id}
              </span>
              <span className="text-xs font-medium text-slate-700 truncate">
                {tc.title}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
              <ShieldCheck className="w-3 h-3" />
              {tc.status}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </WindowShell>
  );
}

export function FixIssuesAiUI() {
  return (
    <WindowShell
      url="wyrefy.app/auto-fix"
      badge="Issue Resolved"
      badgeClass="text-amber-700 bg-amber-50 border-amber-200/80"
      dotColor="#F59E0B"
    >
      <StaggerGroup className="space-y-2.5">
        <StaggerItem className="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/80">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-xs font-semibold text-slate-800">
              Null check missing in authMiddleware.ts:42
            </span>
          </div>
          <Wrench className="w-3.5 h-3.5 text-amber-600" />
        </StaggerItem>

        <StaggerItem className="rounded-xl bg-slate-900 p-3 font-mono text-[11px] space-y-1">
          <div className="text-rose-400">- const userId = req.user.id;</div>
          <div className="text-emerald-400">+ const userId = req.user?.id ?? null;</div>
        </StaggerItem>

        <StaggerItem className="flex items-center justify-between text-[10px] text-slate-500 px-1">
          <span>Patched by Wyrefy AI</span>
          <span className="font-semibold text-emerald-600">Build &amp; tests re-verified</span>
        </StaggerItem>
      </StaggerGroup>
    </WindowShell>
  );
}

export function DeployProjectUI() {
  const stages = ["Build", "Checks", "Edge Live"];

  return (
    <WindowShell
      url="acme-analytics.wyrefy.app"
      badge="Production"
      badgeClass="text-emerald-700 bg-emerald-50 border-emerald-200/80"
      dotColor="#10B981"
    >
      <StaggerGroup className="space-y-3">
        <StaggerItem className="flex items-center justify-between gap-2">
          {stages.map((stage, i) => (
            <div
              key={stage}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs font-semibold text-emerald-800"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{stage}</span>
              {i < stages.length - 1 && <span className="sr-only">to</span>}
            </div>
          ))}
        </StaggerItem>

        <StaggerItem className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-slate-200/80">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <Rocket className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">v1.4.0 Deployed</p>
              <p className="text-[10px] text-slate-500 flex items-center gap-1">
                <GitBranch className="w-3 h-3" /> main · 18s build
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600">
            Visit <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </StaggerItem>
      </StaggerGroup>
    </WindowShell>
  );
}
