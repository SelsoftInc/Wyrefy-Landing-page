"use client";

import React, { useState } from "react";
import { BrandLogo } from "@/src/components/ui/brand-logo";
import { CloudSandboxCreationUI } from "@/src/components/ui/cloud-sandbox-creation-ui";
import { TechnologyFreedomWorkflow } from "@/src/components/ui/technology-freedom-workflow";
import { AiDevelopmentWorkflow } from "@/src/components/ui/ai-development-workflow";
import { BuildValidateWorkflow } from "@/src/components/ui/build-validate-workflow";
import { GithubGitlabWorkflow } from "@/src/components/ui/github-gitlab-workflow";
import { JiraAiAutomationWorkflow } from "@/src/components/ui/jira-ai-automation-workflow";
import { AppIntegrationWorkflow } from "@/src/components/ui/app-integration-workflow";
import { PreviewDashboardWorkflow } from "@/src/components/ui/preview-dashboard-workflow";
import { TestRunnerWorkflow } from "@/src/components/ui/test-runner-workflow";
import { AutopilotWorkspaceWorkflow } from "@/src/components/ui/autopilot-workspace-workflow";
import {
  LayoutGrid,
  Boxes,
  MessageSquare,
  Sparkles,
  Settings,
  Laptop,
  Tablet,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  LucideIcon,
} from "lucide-react";

export interface EmptyApplicationUIProps {
  title?: string;
  badge?: string;
  subtitle?: string;
  icon?: LucideIcon;
  accentColor?: string;
  isActive?: boolean;
  isCloudSandbox?: boolean;
  isTechFreedom?: boolean;
  isAiDev?: boolean;
  isBuildValidate?: boolean;
  isGithubGitlab?: boolean;
  isJiraAutomation?: boolean;
  isAppIntegration?: boolean;
  isPreviewDashboard?: boolean;
  isTestRunner?: boolean;
  isAutopilotWorkspace?: boolean;
  onComplete?: () => void;
}

export function EmptyApplicationUI({
  title = "Lightning Fast Sandboxes",
  badge = "Instant Setup",
  subtitle = "Launch fully isolated, secure development environments in milliseconds.",
  icon: Icon,
  isActive = true,
  isCloudSandbox,
  isTechFreedom,
  isAiDev,
  isBuildValidate,
  isGithubGitlab,
  isJiraAutomation,
  isAppIntegration,
  isPreviewDashboard,
  isTestRunner,
  isAutopilotWorkspace,
  onComplete,
}: EmptyApplicationUIProps) {
  const isSandbox = isCloudSandbox || title === "Cloud Sandbox" || badge === "Cloud Sandbox";
  const isTechnologyFreedom =
    isTechFreedom || title === "Technology Freedom" || badge === "Tech Freedom";
  const isAiDevelopment =
    isAiDev || title === "AI Application Development" || badge === "AI Development";
  const isBuildValidation =
    isBuildValidate || title === "Build & Validate" || badge === "Build & Validate";
  const isGitWorkflow =
    isGithubGitlab ||
    title === "GitHub & GitLab" ||
    badge === "Version Control" ||
    title?.toLowerCase().includes("github");
  const isJira =
    isJiraAutomation ||
    title === "Jira AI Automation" ||
    badge === "Jira Automation" ||
    title?.toLowerCase().includes("jira");
  const isAppIntegrationFlow =
    isAppIntegration ||
    title === "App Integration" ||
    badge === "App Integration";
  const isPreviewDashboardFlow =
    isPreviewDashboard ||
    title === "Preview Dashboard";
  const isTestRunnerFlow =
    isTestRunner ||
    title === "Test Runner";
  const isAutopilotFlow =
    isAutopilotWorkspace ||
    title === "Wyrefy Autopilot" ||
    badge === "Autopilot";

  const isDeployment =
    title?.toLowerCase().includes("deploy") ||
    badge?.toLowerCase().includes("deploy");

  const [activeUrl, setActiveUrl] = useState(
    isSandbox
      ? "wyrefy.app/cloudsandbox"
      : isAiDevelopment
      ? "wyrefy.app/ai-development"
      : isTechnologyFreedom
      ? "wyrefy.app/technology-freedom"
      : isBuildValidation
      ? "wyrefy.app/build-validate"
      : isGitWorkflow
      ? title === "App Integration"
        ? "wyrefy.app/app-integration"
        : "wyrefy.app/github-gitlab"
      : isJira
      ? "wyrefy.app/jira-automation"
      : isAppIntegrationFlow
      ? "wyrefy.app/app-integration"
      : isPreviewDashboardFlow
      ? "preview-94a.wyrefy.app/dashboard"
      : isTestRunnerFlow
      ? "wyrefy.app/test-runner"
      : isAutopilotFlow
      ? "wyrefy.app/autopilot"
      : isDeployment
      ? "wyrefy.app/deployment"
      : "wyrefy.app/cloudsandbox"
  );

  // Auto-advance for static fallback features (Deployment)
  React.useEffect(() => {
    if (!isActive || !onComplete) return;
    const isInteractive =
      isSandbox ||
      isTechnologyFreedom ||
      isAiDevelopment ||
      isBuildValidation ||
      isGitWorkflow ||
      isJira ||
      isAppIntegrationFlow ||
      isPreviewDashboardFlow ||
      isTestRunnerFlow ||
      isAutopilotFlow;

    if (!isInteractive) {
      const timer = setTimeout(() => {
        onComplete();
      }, 4200);
      return () => clearTimeout(timer);
    }
  }, [
    isActive,
    onComplete,
    isSandbox,
    isTechnologyFreedom,
    isAiDevelopment,
    isBuildValidation,
    isGitWorkflow,
    isJira,
    isAppIntegrationFlow,
    isPreviewDashboardFlow,
    isTestRunnerFlow,
    isAutopilotFlow,
  ]);
  return (
    <div className="w-full h-full min-h-0 flex flex-col bg-white/95 border border-slate-200/80 rounded-2xl overflow-hidden shadow-xl shadow-slate-900/5 select-none font-sans text-slate-800">
      {/* ── Top Window Bar (macOS Chrome + URL) ── */}
      <div className="bg-slate-100/80 border-b border-slate-200/80 px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between shrink-0 backdrop-blur-xs">
        {/* Window controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-400" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400" />
        </div>

        {/* Center URL / Context capsule */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-0.5 bg-white border border-slate-200/90 rounded-full shadow-2xs max-w-[170px] xs:max-w-[240px] sm:max-w-[340px] truncate">
          <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-500 shrink-0" />
          <span className="text-[9px] sm:text-[11px] font-mono text-slate-500 truncate">
            {activeUrl}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 ml-auto text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Ready
          </span>
        </div>

        {/* Viewport switchers */}
        <div className="hidden sm:flex items-center gap-1 text-slate-400 shrink-0">
          <div className="p-1 rounded text-slate-600 bg-slate-200/60">
            <Laptop className="w-3.5 h-3.5" />
          </div>
          <div className="p-1 rounded hover:text-slate-600">
            <Tablet className="w-3.5 h-3.5" />
          </div>
          <div className="p-1 rounded hover:text-slate-600">
            <Smartphone className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* ── Main Workspace Body ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-slate-50/50">
        {/* Left Mini Sidebar / Activity Rail (Only on non-sandbox, non-AI, non-BuildValidate, non-Git, non-Jira, and non-AppIntegration preview frames) */}
        {!isSandbox && !isAiDevelopment && !isBuildValidation && !isGitWorkflow && !isJira && !isAppIntegrationFlow && !isPreviewDashboardFlow && !isTestRunnerFlow && !isAutopilotFlow && (
          <div className="w-8 sm:w-10 border-r border-slate-200/80 bg-white/70 flex flex-col items-center justify-between py-2 sm:py-2.5 shrink-0">
            <div className="flex flex-col items-center gap-2 sm:gap-2.5">
              <BrandLogo className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              <div className="w-4 sm:w-5 h-[1px] bg-slate-200" />
              <button
                type="button"
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center transition-colors ${
                  !isTechnologyFreedom && !isBuildValidation
                    ? "text-blue-600 bg-blue-50 hover:bg-blue-100"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                title="Layers"
              >
                <LayoutGrid className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <button
                type="button"
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center transition-colors ${
                  isTechnologyFreedom
                    ? "text-purple-600 bg-purple-50 hover:bg-purple-100"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                title="Technology Freedom"
              >
                <Boxes className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <button
                type="button"
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center transition-colors ${
                  isBuildValidation
                    ? "text-emerald-600 bg-emerald-50 hover:bg-emerald-100"
                    : "text-slate-400 hover:text-slate-700"
                }`}
                title="Build & Validate"
              >
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <button
                type="button"
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
                title="AI Assistant"
              >
                <MessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-2 text-slate-400">
              <Settings className="w-3 h-3 sm:w-3.5 sm:h-3.5 hover:text-slate-600 cursor-pointer" />
            </div>
          </div>
        )}

        {/* Central Canvas Area: Technology Freedom Workflow, Cloud Sandbox Workflow, AI Dev, or Static Artboard */}
        {isSandbox ? (
          <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden p-0 bg-white min-h-0">
            <div className="relative z-10 w-full h-full flex flex-col min-h-0">
              <CloudSandboxCreationUI isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
            </div>
          </div>
        ) : isTechnologyFreedom ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden">
            <TechnologyFreedomWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isAiDevelopment ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <AiDevelopmentWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isBuildValidation ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <BuildValidateWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isGitWorkflow ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <GithubGitlabWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isJira ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <JiraAiAutomationWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isAppIntegrationFlow ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <AppIntegrationWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isPreviewDashboardFlow ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <PreviewDashboardWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isTestRunnerFlow ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <TestRunnerWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : isAutopilotFlow ? (
          <div className="flex-1 relative flex min-h-0 overflow-hidden bg-white">
            <AutopilotWorkspaceWorkflow isActive={isActive} onUrlChange={setActiveUrl} onComplete={onComplete} />
          </div>
        ) : (
          <>
            <div className="flex-1 relative flex flex-col items-center justify-center overflow-hidden p-2 sm:p-3 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:16px_16px]">
              {/* Subtle Ambient Grid glow */}
              <div className="absolute inset-0 bg-radial from-blue-500/5 via-transparent to-transparent pointer-events-none" />

              {/* Empty Artboard Frame */}
              <div className="relative z-10 w-full max-w-[320px] sm:max-w-[350px] rounded-xl border-2 border-dashed border-slate-300/80 bg-white/95 p-3 sm:p-4 shadow-xs backdrop-blur-xs flex flex-col items-center text-center transition-all duration-300">
                {/* Feature Mode Badge */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1.5 shadow-2xs">
                  {Icon && <Icon className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                  <span>{badge}</span>
                </div>

                {/* Empty Canvas Placeholder Graphic */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50/80 border border-blue-200/60 flex items-center justify-center mb-1.5 text-blue-600 shadow-inner">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight mb-0.5">
                  {title}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed max-w-[260px] mb-2">
                  {subtitle}
                </p>

                {/* Empty wireframe placeholder guides */}
                <div className="w-full flex flex-col gap-1 pt-2 border-t border-slate-100">
                  <div className="w-full h-1 rounded-full bg-slate-100" />
                  <div className="w-2/3 h-1 rounded-full bg-slate-100" />
                </div>
              </div>

              {/* Bottom Floating Prompt Bar */}
              <div className="relative z-10 w-full max-w-[300px] sm:max-w-[340px] mt-2 bg-white/95 border border-slate-200 rounded-full px-3 py-1 shadow-sm flex items-center justify-between gap-2 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3 h-3 text-blue-600 shrink-0" />
                  <span className="text-[11px] text-slate-400 font-medium truncate">
                    Describe component or drop Figma link...
                  </span>
                </div>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono text-slate-400 bg-slate-100 border border-slate-200 rounded">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Right Slim Inspector Panel (Visible on static frames) */}
            <div className="hidden md:flex w-28 lg:w-32 border-l border-slate-200/80 bg-white/70 flex-col p-3 text-[10px] font-medium text-slate-400 space-y-3 shrink-0">
              <div className="font-bold uppercase tracking-wider text-slate-500 text-[9px]">
                Inspector
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Canvas</span>
                  <span className="font-mono text-slate-700">100%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="w-full h-full bg-blue-500" />
                </div>
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <div className="flex justify-between text-slate-500">
                  <span>Mode</span>
                  <span className="font-mono text-slate-700">Live</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Status</span>
                  <span className="font-mono text-emerald-600">Clean</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
