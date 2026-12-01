"use client";

import React from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Database,
  FileCode2,
  FolderOpen,
  Globe,
  Laptop,
  Loader2,
  Play,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
  Wrench,
} from "lucide-react";
import { SAMPLE_FILES } from "./wyrefy-workflow-data";

export interface DemoState {
  // Stage 1: Plan
  typedIdea: string;
  planGenerated: boolean;
  planProcessing: boolean;
  planStepCount: number;
  // Stage 2: Develop
  developPrompt: string;
  developBuilding: boolean;
  developBuilt: boolean;
  activeFileId: "page" | "api" | "db";
  codeLinesVisible: number;
  // Stage 3: Preview
  previewDevice: "desktop" | "tablet" | "mobile";
  previewFilter30d: boolean;
  // Stage 4: Test
  testPhase: "idle" | "running" | "done";
  selectedFailedTest: boolean;
  // Stage 5: Review & Fix
  fixApplied: boolean;
  reviewValidated: boolean;
  // Stage 6: Deploy
  deployPhase: "config" | "checks" | "deploying" | "live";
  deployProgress: number;
}

export function AnimatedDemoCursor({
  x,
  y,
  isClicking,
  label,
}: {
  x: number;
  y: number;
  isClicking: boolean;
  label?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-40 -translate-x-0.5 -translate-y-0.5"
      animate={{ left: `${x}%`, top: `${y}%` }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Blue Click Ripple */}
      {isClicking && (
        <span className="absolute -left-2 -top-2 h-6 w-6 rounded-full border-2 border-blue-500/80 bg-blue-500/20 animate-ping" />
      )}

      {/* Pointer Arrow */}
      <motion.svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        fill="none"
        animate={{ scale: isClicking ? 0.86 : 1 }}
        transition={{ duration: 0.14 }}
        className="drop-shadow-[0_3px_6px_rgba(15,23,42,0.28)]"
      >
        <path
          d="M1.5 1.5L1.5 17.5L5.8 13.4L9.1 20.2L11.6 19L8.3 12.2L14.5 12.2L1.5 1.5Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Optional Action Label */}
      {label && (
        <div className="ml-4 -mt-1 whitespace-nowrap rounded-full bg-slate-900/95 px-2 py-0.5 text-[9px] font-medium text-white shadow-sm border border-white/15">
          {label}
        </div>
      )}
    </motion.div>
  );
}

export function PulseBoardAppPreview({
  device,
  filter30d,
  onToggleFilter,
  deployedBadge = false,
}: {
  device: "desktop" | "tablet" | "mobile";
  filter30d: boolean;
  onToggleFilter?: () => void;
  deployedBadge?: boolean;
}) {
  const widthClass =
    device === "mobile"
      ? "max-w-[235px]"
      : device === "tablet"
      ? "max-w-[420px]"
      : "max-w-full";

  const bars = filter30d ? [46, 58, 52, 74, 68, 88, 94] : [38, 44, 51, 49, 62, 70, 76];

  return (
    <div
      className={`mx-auto w-full ${widthClass} rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-300`}
    >
      {/* Sample App Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-[10px] font-bold text-white">
            P
          </span>
          <span className="text-[11px] font-bold text-slate-900">
            PulseBoard
          </span>
          {deployedBadge && (
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
              Live
            </span>
          )}
        </div>

        <button
          type="button"
          data-demo-id="preview-filter"
          onClick={onToggleFilter}
          className={`rounded-md border px-2 py-0.5 text-[9px] font-semibold transition-colors cursor-pointer ${
            filter30d
              ? "border-blue-300 bg-blue-50 text-blue-700"
              : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
          }`}
        >
          {filter30d ? "Last 30 days" : "Last 7 days"}
        </button>
      </div>

      {/* Sample App Body */}
      <div className="p-3 space-y-2.5">
        <div
          className={`grid gap-2 ${
            device === "mobile" ? "grid-cols-1" : "grid-cols-3"
          }`}
        >
          <div className="rounded-lg border border-slate-100 bg-slate-50/60 p-2">
            <div className="text-[9px] text-slate-400">Monthly Revenue</div>
            <div className="mt-0.5 text-xs font-bold text-slate-900">
              {filter30d ? "$48,290" : "$12,840"}
            </div>
            <div className="text-[9px] font-medium text-emerald-600">
              +18.4%
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/60 p-2">
            <div className="text-[9px] text-slate-400">Active Teams</div>
            <div className="mt-0.5 text-xs font-bold text-slate-900">312</div>
            <div className="text-[9px] font-medium text-blue-600">99.9% SLA</div>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/60 p-2">
            <div className="text-[9px] text-slate-400">Net Retention</div>
            <div className="mt-0.5 text-xs font-bold text-slate-900">114%</div>
            <div className="text-[9px] font-medium text-slate-500">Pro tier</div>
          </div>
        </div>

        {/* Mini Revenue Chart */}
        <div className="rounded-lg border border-slate-100 bg-white p-2.5">
          <div className="flex items-center justify-between text-[9px] text-slate-500 mb-2">
            <span className="font-semibold text-slate-700">Revenue Trend</span>
            <span>Synced with Stripe</span>
          </div>
          <div className="flex items-end gap-2 h-24 sm:h-28">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-md bg-blue-500/85 transition-all duration-300"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        {/* Recent Subscriptions Table */}
        <div className="rounded-lg border border-slate-100 bg-white overflow-hidden">
          <div className="flex items-center justify-between px-2.5 py-1.5 bg-slate-50/70 border-b border-slate-100 text-[9px] font-semibold text-slate-600">
            <span>Recent Subscriptions</span>
            <span className="text-blue-600">4 active</span>
          </div>
          <div className="divide-y divide-slate-100 text-[10px]">
            {[
              { name: "Acme Corp", plan: "Enterprise", mrr: "$1,200/mo", status: "Active" },
              { name: "Linear Labs", plan: "Pro Team", mrr: "$490/mo", status: "Active" },
              { name: "Northstar AI", plan: "Pro Team", mrr: "$290/mo", status: "Active" },
              { name: "Veloce IO", plan: "Starter", mrr: "$99/mo", status: "Trial" },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                  <span className="font-medium text-slate-800 truncate">{row.name}</span>
                  {device !== "mobile" && (
                    <span className="text-[9px] text-slate-400">{row.plan}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-slate-700">{row.mrr}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[8px] font-semibold ${
                      row.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface PlanNodeDef {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  kind: "agent" | "script" | "gate";
}

const PLAN_ROW_1: PlanNodeDef[] = [
  { id: "clarify", order: 1, title: "Clarify", subtitle: "Agent", kind: "agent" },
  { id: "design", order: 2, title: "Design", subtitle: "Agent", kind: "agent" },
  { id: "implement", order: 3, title: "Implement", subtitle: "Agent", kind: "agent" },
];

const PLAN_ROW_2: PlanNodeDef[] = [
  { id: "signoff", order: 6, title: "Sign-off", subtitle: "Human gate", kind: "gate" },
  { id: "runtests", order: 5, title: "Run tests", subtitle: "Script", kind: "script" },
  { id: "review", order: 4, title: "Review", subtitle: "Agent", kind: "agent" },
];

function PlanPipelineNode({
  node,
  completedCount,
  isProcessing,
}: {
  node: PlanNodeDef;
  completedCount: number;
  isProcessing: boolean;
}) {
  const done = completedCount >= node.order;
  const active = isProcessing && completedCount + 1 === node.order;
  const visible = done || active;

  return (
    <div
      className={`rounded-2xl bg-white px-3 py-2.5 flex items-center justify-between gap-2 transition-all duration-300 border ${
        node.kind === "gate" ? "border-dashed" : "border-solid"
      } ${
        visible
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95 pointer-events-none"
      } ${
        done
          ? "border-emerald-300 shadow-2xs"
          : active
          ? "border-blue-400 ring-2 ring-blue-500/15 shadow-xs"
          : "border-slate-200/90"
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
            node.kind === "script"
              ? "bg-violet-50 text-violet-600"
              : node.kind === "gate"
              ? "bg-amber-50 text-amber-600"
              : "bg-blue-50 text-blue-600"
          }`}
        >
          {node.kind === "script" ? (
            <Code2 className="h-3.5 w-3.5" />
          ) : node.kind === "gate" ? (
            <ShieldCheck className="h-3.5 w-3.5" />
          ) : (
            <Bot className="h-3.5 w-3.5" />
          )}
        </span>
        <div className="min-w-0">
          <div className="text-[11px] font-bold text-slate-900 truncate">
            {node.title}
          </div>
          <div className="text-[10px] text-slate-400 truncate">
            {node.subtitle}
          </div>
        </div>
      </div>

      {done ? (
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="h-3 w-3 stroke-[2.5]" />
        </span>
      ) : active ? (
        <Loader2 className="h-4 w-4 shrink-0 text-blue-600 animate-spin" />
      ) : (
        <span className="h-5 w-5 shrink-0 rounded-full border border-slate-200 bg-slate-50" />
      )}
    </div>
  );
}

export function PlanStageView({
  state,
  onGenerate,
}: {
  state: DemoState;
  onGenerate: () => void;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 h-full">
      {/* Compact Idea Input + Generate Plan Bar */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-2.5 flex flex-col sm:flex-row sm:items-center gap-2">
        <div
          data-demo-id="plan-input"
          className="flex-1 min-h-[34px] rounded-lg border border-blue-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[11px] text-slate-800 flex items-center"
        >
          <span className="truncate">
            {state.typedIdea || (
              <span className="text-slate-400">
                Describe the application you want Wyrefy AI to build...
              </span>
            )}
          </span>
          {state.typedIdea && !state.planGenerated && (
            <span className="inline-block w-0.5 h-3.5 bg-blue-600 ml-0.5 shrink-0 animate-pulse" />
          )}
        </div>

        <button
          type="button"
          data-demo-id="plan-generate"
          onClick={onGenerate}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
        >
          {state.planProcessing ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Planning...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              <span>Generate Plan</span>
            </>
          )}
        </button>
      </div>

      {/* Stage-by-Stage Serpentine Planning Flow */}
      <div className="flex-1 flex flex-col justify-center py-1">
        {/* Top Row: Clarify -> Design -> Implement */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_20px_1fr_20px_1fr] items-center gap-2 sm:gap-0">
          <PlanPipelineNode
            node={PLAN_ROW_1[0]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
          <div
            className={`hidden sm:block h-[2px] w-full transition-all duration-300 ${
              state.planStepCount >= 1
                ? "bg-blue-500 opacity-100"
                : "bg-slate-200 opacity-0"
            }`}
          />
          <PlanPipelineNode
            node={PLAN_ROW_1[1]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
          <div
            className={`hidden sm:block h-[2px] w-full transition-all duration-300 ${
              state.planStepCount >= 2
                ? "bg-blue-500 opacity-100"
                : "bg-slate-200 opacity-0"
            }`}
          />
          <PlanPipelineNode
            node={PLAN_ROW_1[2]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
        </div>

        {/* Vertical Connector: Implement -> Review */}
        <div className="hidden sm:grid grid-cols-[1fr_20px_1fr_20px_1fr] h-6">
          <div />
          <div />
          <div />
          <div />
          <div className="flex justify-center">
            <div
              className={`w-[2px] h-full transition-all duration-300 ${
                state.planStepCount >= 3
                  ? "bg-blue-500 opacity-100"
                  : "bg-slate-200 opacity-0"
              }`}
            />
          </div>
        </div>

        {/* Bottom Row (Right to Left): Sign-off <- Run tests <- Review */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_20px_1fr_20px_1fr] items-center gap-2 sm:gap-0 mt-2 sm:mt-0">
          <PlanPipelineNode
            node={PLAN_ROW_2[0]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
          <div
            className={`hidden sm:block h-[2px] w-full transition-all duration-300 ${
              state.planStepCount >= 5
                ? "bg-blue-500 opacity-100"
                : "bg-slate-200 opacity-0"
            }`}
          />
          <PlanPipelineNode
            node={PLAN_ROW_2[1]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
          <div
            className={`hidden sm:block h-[2px] w-full transition-all duration-300 ${
              state.planStepCount >= 4
                ? "bg-blue-500 opacity-100"
                : "bg-slate-200 opacity-0"
            }`}
          />
          <PlanPipelineNode
            node={PLAN_ROW_2[2]}
            completedCount={state.planStepCount}
            isProcessing={state.planProcessing}
          />
        </div>
      </div>
    </div>
  );
}

export function DevelopStageView({
  state,
  onSelectFile,
  onBuild,
}: {
  state: DemoState;
  onSelectFile: (id: "page" | "api" | "db") => void;
  onBuild: () => void;
}) {
  const activeFile =
    SAMPLE_FILES.find((f) => f.id === state.activeFileId) ?? SAMPLE_FILES[0];
  const lines = activeFile.code.split("\n").slice(0, state.codeLinesVisible);
  const showCode = state.developBuilding || state.developBuilt;

  return (
    <div className="flex flex-col gap-2.5 h-full">
      {/* User Prompt Bar: Enter what to build + Build with AI */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-2.5 flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
        <div
          data-demo-id="develop-prompt-input"
          className="flex-1 min-h-[34px] rounded-lg border border-blue-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[11px] text-slate-800 flex items-center"
        >
          <span className="truncate">
            {state.developPrompt || (
              <span className="text-slate-400">
                Tell Wyrefy AI what you want to build...
              </span>
            )}
          </span>
          {state.developPrompt && !showCode && (
            <span className="inline-block w-0.5 h-3.5 bg-blue-600 ml-0.5 shrink-0 animate-pulse" />
          )}
        </div>

        <button
          type="button"
          data-demo-id="develop-build-btn"
          onClick={onBuild}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
        >
          {state.developBuilding ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>AI Building...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              <span>{state.developBuilt ? "Built" : "Build with AI"}</span>
            </>
          )}
        </button>
      </div>

      {/* File Explorer + Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-[190px_1fr] gap-3 flex-1 min-h-0">
        {/* File Explorer */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <FolderOpen className="h-3 w-3 text-blue-600" />
            <span>Explorer</span>
          </div>

          <div className="space-y-1">
            {SAMPLE_FILES.map((file) => {
              const active = showCode && file.id === state.activeFileId;
              return (
                <button
                  key={file.id}
                  type="button"
                  data-demo-id={`develop-file-${file.id}`}
                  onClick={() => onSelectFile(file.id as "page" | "api" | "db")}
                  className={`w-full flex items-center justify-between rounded-lg px-2 py-1.5 text-left text-[10px] transition-colors cursor-pointer ${
                    active
                      ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200/80"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    {file.id === "db" ? (
                      <Database className="h-3 w-3 shrink-0" />
                    ) : (
                      <FileCode2 className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {file.name.split("/").pop()}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500 space-y-1">
            <div className="flex items-center justify-between">
              <span>Frontend</span>
              <span className={showCode ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                {showCode ? "Done" : "Waiting"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Backend API</span>
              <span className={showCode ? "text-blue-600 font-semibold" : "text-slate-400"}>
                {showCode ? "Active" : "Waiting"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Database</span>
              <span className={state.developBuilt ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                {state.developBuilt ? "Synced" : "Waiting"}
              </span>
            </div>
          </div>
        </div>

        {/* Code Editor + AI Coding Assistant */}
        <div className="rounded-xl border border-slate-200/90 bg-white overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-700">
              <Code2 className="h-3.5 w-3.5 text-blue-600" />
              <span>{showCode ? activeFile.name : "Waiting for build prompt..."}</span>
            </div>
            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-semibold text-blue-700">
              {showCode ? activeFile.badge : "Idle"}
            </span>
          </div>

          {showCode ? (
            <pre className="flex-1 p-3 font-mono text-[10px] leading-relaxed text-slate-800 bg-white overflow-x-auto">
              {lines.map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span className="w-4 select-none text-right text-slate-300">
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </pre>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
              <Sparkles className="h-4 w-4 text-blue-400 mb-1.5" />
              <span className="text-[11px] font-medium text-slate-500">
                Enter what you want to build above and click Build with AI
              </span>
            </div>
          )}

          <div className="border-t border-slate-100 bg-blue-50/40 px-3 py-1.5 flex items-center justify-between text-[10px]">
            <span className="flex items-center gap-1.5 font-medium text-blue-700">
              <Sparkles className="h-3 w-3" />
              {showCode
                ? `Wyrefy AI generated ${activeFile.badge.toLowerCase()} module`
                : "Wyrefy AI ready to generate code"}
            </span>
            <span className="font-mono text-slate-500">
              {showCode ? `${lines.length} lines` : "0 lines"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PreviewStageView({
  state,
  onChangeDevice,
  onToggleFilter,
}: {
  state: DemoState;
  onChangeDevice: (device: "desktop" | "tablet" | "mobile") => void;
  onToggleFilter: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 flex flex-col justify-between gap-3 h-full">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2 shrink-0">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
          <Globe className="h-3.5 w-3.5 text-blue-600" />
          <span>Live Application Preview</span>
        </div>
        <div className="flex items-center gap-1">
          {(
            [
              { id: "desktop", icon: Laptop },
              { id: "tablet", icon: Tablet },
              { id: "mobile", icon: Smartphone },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                data-demo-id={`preview-device-${item.id}`}
                onClick={() => onChangeDevice(item.id)}
                className={`rounded p-1 transition-colors cursor-pointer ${
                  state.previewDevice === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
      </div>

      <PulseBoardAppPreview
        device={state.previewDevice}
        filter30d={state.previewFilter30d}
        onToggleFilter={onToggleFilter}
      />
    </div>
  );
}

export function TestStageView({
  state,
  onRunTests,
  onSelectFailed,
}: {
  state: DemoState;
  onRunTests: () => void;
  onSelectFailed: () => void;
}) {
  const cases = [
    { name: "renders KPI metrics & revenue chart", status: "passed", time: "42ms" },
    { name: "authenticates workspace session token", status: "passed", time: "68ms" },
    {
      name: "POST /api/billing/upgrade validates seat limit",
      status: state.testPhase === "done" ? "failed" : "pending",
      time: "114ms",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 space-y-3 h-full">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold text-slate-900">
            Automated Test Suite
          </div>
          <div className="text-[10px] text-slate-500">
            Unit, API &amp; E2E validation
          </div>
        </div>
        <button
          type="button"
          data-demo-id="test-run-all"
          onClick={onRunTests}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-[10px] font-semibold text-white cursor-pointer"
        >
          {state.testPhase === "running" ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3" />
              <span>Run All Tests</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-1.5">
        {cases.map((tc) => {
          const isFailed = tc.status === "failed";
          const passed = state.testPhase === "done" && tc.status === "passed";
          return (
            <button
              key={tc.name}
              type="button"
              data-demo-id={isFailed ? "test-failed-item" : undefined}
              onClick={isFailed ? onSelectFailed : undefined}
              className={`w-full flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-[10px] transition-colors ${
                isFailed
                  ? "border-amber-200 bg-amber-50/70 hover:border-amber-300 cursor-pointer"
                  : "border-slate-200/80 bg-slate-50/50"
              }`}
            >
              <span className="flex items-center gap-2 font-medium text-slate-800">
                {passed ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                ) : isFailed ? (
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                ) : (
                  <Loader2
                    className={`h-3.5 w-3.5 text-blue-500 shrink-0 ${
                      state.testPhase === "running" ? "animate-spin" : ""
                    }`}
                  />
                )}
                <span>{tc.name}</span>
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                {state.testPhase === "done" ? tc.time : "queued"}
              </span>
            </button>
          );
        })}
      </div>

      {state.selectedFailedTest && (
        <div className="rounded-lg border border-amber-200 bg-slate-900 p-2.5 font-mono text-[10px] text-amber-200">
          <div className="flex items-center gap-1.5 text-amber-400 mb-1">
            <Terminal className="h-3 w-3" />
            <span>Error in src/api/billing/route.ts:24</span>
          </div>
          <div>Expected status 400 when seats = 0, received 200 OK</div>
        </div>
      )}
    </div>
  );
}

export function ReviewStageView({
  state,
  onApplyFix,
}: {
  state: DemoState;
  onApplyFix: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 space-y-3 h-full">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900">
            <Wrench className="h-3.5 w-3.5 text-blue-600" />
            <span>AI Code Review &amp; Fix</span>
          </div>
          <div className="text-[10px] text-slate-500">
            src/api/billing/route.ts · Missing lower-bound seat validation
          </div>
        </div>

        <button
          type="button"
          data-demo-id="review-ai-fix"
          onClick={onApplyFix}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-semibold text-white cursor-pointer transition-colors ${
            state.fixApplied
              ? "bg-emerald-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>{state.fixApplied ? "Fix Applied" : "AI Fix"}</span>
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5 font-mono text-[10px] space-y-1">
        <div className="text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
          - if (seats &gt; 250) return Response.json(&#123; error: &quot;Limit&quot; &#125;);
        </div>
        <div className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
          + if (seats &lt; 1 || seats &gt; 250) return Response.json(&#123; error: &quot;Invalid seats&quot; &#125;, &#123; status: 400 &#125;);
        </div>
      </div>

      {state.reviewValidated && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 flex items-center justify-between text-[10px] text-emerald-800">
          <span className="flex items-center gap-1.5 font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Re-validation passed: 29 / 29 tests green
          </span>
          <span className="font-mono">0 errors</span>
        </div>
      )}
    </div>
  );
}

export function DeployStageView({
  state,
  onStartDeploy,
}: {
  state: DemoState;
  onStartDeploy: () => void;
}) {
  return (
    <div className="space-y-2.5 h-full">
      <div className="rounded-xl border border-slate-200/90 bg-white p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-blue-600" />
            <div>
              <div className="text-[11px] font-bold text-slate-900">
                Production Deployment
              </div>
              <div className="text-[10px] text-slate-500">
                https://pulseboard.wyrefy.app
              </div>
            </div>
          </div>

          <button
            type="button"
            data-demo-id="deploy-start"
            onClick={onStartDeploy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-[10px] font-semibold text-white cursor-pointer"
          >
            {state.deployPhase === "deploying" ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Deploying...</span>
              </>
            ) : state.deployPhase === "live" ? (
              <>
                <ShieldCheck className="h-3 w-3" />
                <span>Live in Production</span>
              </>
            ) : (
              <span>Deploy to Production</span>
            )}
          </button>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${state.deployProgress}%` }}
          />
        </div>
      </div>

      {state.deployPhase === "live" && (
        <PulseBoardAppPreview
          device="desktop"
          filter30d={true}
          deployedBadge={true}
        />
      )}
    </div>
  );
}
