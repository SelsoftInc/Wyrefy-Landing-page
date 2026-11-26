"use client";

import React from "react";
import {
  ClipboardList,
  FolderPlus,
  Plug,
  MessageSquare,
  MonitorPlay,
  FlaskConical,
  FileCheck2,
  Wrench,
  Rocket,
} from "lucide-react";
import { LazyMotion, domAnimation, m as motion, useReducedMotion } from "motion/react";
import {
  PlanProjectUI,
  CreateProjectUI,
  ConnectAppsUI,
  TalkToAiUI,
  PreviewProjectUI,
  TestProjectUI,
  ReviewTestCasesUI,
  FixIssuesAiUI,
  DeployProjectUI,
} from "./HowItWorksUIs";

interface HowItWorksStep {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  ui: React.ReactNode;
}

const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    num: "01",
    title: "Plan Your Project",
    description:
      "Outline your product goals, user flows, and technical architecture in one structured brief. Wyrefy breaks requirements into clear milestones before writing a single line of code.",
    icon: <ClipboardList className="w-4 h-4" />,
    accent: "text-sky-600 bg-sky-50 border-sky-200/80",
    ui: <PlanProjectUI />,
  },
  {
    num: "02",
    title: "Create Your Project",
    description:
      "Spin up a fully isolated cloud sandbox with your preferred framework and runtime in seconds. Every workspace comes pre-configured with dependencies, secrets, and Git.",
    icon: <FolderPlus className="w-4 h-4" />,
    accent: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    ui: <CreateProjectUI />,
  },
  {
    num: "03",
    title: "Connect Your Apps",
    description:
      "Link GitHub, GitLab, Jira, Figma, and team tools directly into your workspace context. Sync issues, pull requests, and design specs automatically without manual handoffs.",
    icon: <Plug className="w-4 h-4" />,
    accent: "text-violet-600 bg-violet-50 border-violet-200/80",
    ui: <ConnectAppsUI />,
  },
  {
    num: "04",
    title: "Talk to Wyrefy AI",
    description:
      "Describe features, UI updates, or backend logic in plain natural language inside the chat. Wyrefy AI reasons across your codebase and implements multi-file changes in real time.",
    icon: <MessageSquare className="w-4 h-4" />,
    accent: "text-fuchsia-600 bg-fuchsia-50 border-fuchsia-200/80",
    ui: <TalkToAiUI />,
  },
  {
    num: "05",
    title: "Preview Your Project",
    description:
      "Inspect your running application immediately in an embedded live preview without leaving Wyrefy. Switch across desktop, tablet, and mobile viewports as changes stream in.",
    icon: <MonitorPlay className="w-4 h-4" />,
    accent: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    ui: <PreviewProjectUI />,
  },
  {
    num: "06",
    title: "Test Your Project",
    description:
      "Run automated unit, integration, and end-to-end test suites inside your cloud sandbox. Validate builds, API responses, and UI interactions continuously on every update.",
    icon: <FlaskConical className="w-4 h-4" />,
    accent: "text-teal-600 bg-teal-50 border-teal-200/80",
    ui: <TestProjectUI />,
  },
  {
    num: "07",
    title: "Review Test Cases",
    description:
      "Inspect AI-generated test cases, coverage summaries, and assertion results in one clear checklist. Approve, refine, or add edge-case scenarios before shipping to production.",
    icon: <FileCheck2 className="w-4 h-4" />,
    accent: "text-blue-600 bg-blue-50 border-blue-200/80",
    ui: <ReviewTestCasesUI />,
  },
  {
    num: "08",
    title: "Fix Issues with Wyrefy AI",
    description:
      "Spot failing checks, runtime errors, or lint warnings and let Wyrefy AI diagnose the root cause. Review the proposed code patch and apply verified fixes with a single click.",
    icon: <Wrench className="w-4 h-4" />,
    accent: "text-amber-600 bg-amber-50 border-amber-200/80",
    ui: <FixIssuesAiUI />,
  },
  {
    num: "09",
    title: "Deploy Your Project",
    description:
      "Publish your tested application to production with built-in build checks and zero-config hosting. Share live URLs with your team or promote releases across environments effortlessly.",
    icon: <Rocket className="w-4 h-4" />,
    accent: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    ui: <DeployProjectUI />,
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function UseCasesSection() {
  const prefersReducedMotion = useReducedMotion();
  const slideDistance = prefersReducedMotion ? 0 : 32;

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="use-cases"
        className="relative w-full px-4 sm:px-6 lg:px-8 py-24 lg:py-28 bg-white text-slate-800 bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] bg-[size:24px_24px] overflow-x-clip"
      >
        <div className="w-full max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.7, ease: EASE_OUT_EXPO }}
            className="text-center mb-16 lg:mb-20 max-w-3xl mx-auto"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100/80">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-serif text-slate-900 tracking-tight leading-[1.14] mt-4">
              From planning to production,{" "}
              <span className="text-slate-400">all in one workspace.</span>
            </h2>
          </motion.div>

          {/* 9-Step Alternating Zigzag Layout */}
          <div className="relative space-y-20 md:space-y-28 lg:space-y-32">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const textFromX = isEven ? -slideDistance : slideDistance;
              const uiFromX = isEven ? slideDistance : -slideDistance;
              const trimmedTitle = step.title.trim();
              const highlightSuffix = trimmedTitle.endsWith("Wyrefy AI")
                ? "Wyrefy AI"
                : trimmedTitle.split(/\s+/).pop() ?? "";
              const leadingTitle = trimmedTitle
                .slice(0, trimmedTitle.length - highlightSuffix.length)
                .trimEnd();

              return (
                <motion.div
                  key={step.num}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-20 items-start"
                >
                  {/* Topic Content + 2-line Explanation (always first on mobile) */}
                  <motion.div
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: prefersReducedMotion ? 0 : 0.12,
                        },
                      },
                    }}
                    className={`flex flex-col items-start text-left ${
                      isEven ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <motion.h3
                      variants={{
                        hidden: { opacity: 0, x: textFromX },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: {
                            duration: prefersReducedMotion ? 0.25 : 0.7,
                            ease: EASE_OUT_EXPO,
                          },
                        },
                      }}
                      className="text-3xl sm:text-4xl lg:text-[40px] font-serif text-slate-900 tracking-tight leading-[1.14] mb-4"
                    >
                      {leadingTitle ? `${leadingTitle} ` : ""}
                      <span className="text-blue-600">{highlightSuffix}</span>
                    </motion.h3>

                    <motion.p
                      variants={{
                        hidden: { opacity: 0, x: textFromX },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: {
                            duration: prefersReducedMotion ? 0.25 : 0.7,
                            ease: EASE_OUT_EXPO,
                          },
                        },
                      }}
                      className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-lg"
                    >
                      {step.description}
                    </motion.p>
                  </motion.div>

                  {/* Corresponding UI Element (always second on mobile) */}
                  <motion.div
                    variants={{
                      hidden: {
                        opacity: 0,
                        x: uiFromX,
                        scale: prefersReducedMotion ? 1 : 0.97,
                      },
                      visible: {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        transition: {
                          duration: prefersReducedMotion ? 0.25 : 0.75,
                          delay: prefersReducedMotion ? 0 : 0.15,
                          ease: EASE_OUT_EXPO,
                        },
                      },
                    }}
                    className={`w-full ${isEven ? "md:order-2" : "md:order-1"}`}
                  >
                    {step.ui}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
