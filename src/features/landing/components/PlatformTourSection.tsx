"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PaintedCanvas } from "./PaintedCanvas";
import {
  PlanProjectUI,
  CreateProjectUI,
  PreviewProjectUI,
  ReviewTestCasesUI,
  DeployProjectUI,
} from "./HowItWorksUIs";

const TOUR_TABS = [
  {
    id: "plan",
    label: "Plan & Spec",
    slug: "ai-development",
    heading: "Structured milestones before a single line is written",
    bullets: [
      "Break product briefs into clear architecture & task graphs",
      "Sync Figma frames, Jira tickets, and repo conventions",
      "Review and approve execution plans with human sign-off",
    ],
    renderUI: () => (
      <div className="w-full max-h-[380px] overflow-hidden rounded-2xl shadow-lg bg-white">
        <PlanProjectUI />
      </div>
    ),
  },
  {
    id: "sandbox",
    label: "Cloud Sandbox",
    slug: "cloud-sandbox",
    heading: "Isolated containers that boot in under 800ms",
    bullets: [
      "Zero local Node, Python, or Docker conflicts",
      "Full terminal, port forwarding, and secret management",
      "Instant HTTPS preview URLs shareable with your team",
    ],
    renderUI: () => (
      <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-white [&>div]:!h-[360px]">
        <CreateProjectUI />
      </div>
    ),
  },
  {
    id: "preview",
    label: "Live Preview",
    slug: "app-integration",
    heading: "Inspect every viewport as code streams in",
    bullets: [
      "Switch between desktop, tablet, and mobile viewports",
      "Hot-reload changes live without leaving the workspace",
      "Verify responsive layout and interactive states immediately",
    ],
    renderUI: () => (
      <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-white [&>div]:!h-[360px]">
        <PreviewProjectUI />
      </div>
    ),
  },
  {
    id: "deploy",
    label: "Test & Deploy",
    slug: "build-validate",
    heading: "Automated test checklists & one-click edge deploys",
    bullets: [
      "AI-generated test cases with 98% assertion coverage",
      "Automatic build checks, type validation, and linting",
      "Promote verified releases straight to production URLs",
    ],
    renderUI: () => (
      <div className="w-full flex flex-col gap-3">
        <ReviewTestCasesUI />
        <DeployProjectUI />
      </div>
    ),
  },
] as const;

export function PlatformTourSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReduced) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TOUR_TABS.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, activeIdx]);

  const current = TOUR_TABS[activeIdx];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPaused(true);
      setActiveIdx((prev) => (prev + 1) % TOUR_TABS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPaused(true);
      setActiveIdx((prev) => (prev - 1 + TOUR_TABS.length) % TOUR_TABS.length);
    }
  };

  return (
    <section id="platform-tour" className="msp-section msp-wrap">
      <div className="max-w-2xl mb-10">
        <div className="msp-eyebrow mb-3">
          <span className="msp-bud" />
          <span>Platform tour</span>
        </div>
        <h2 className="msp-title">
          <span className="msp-title-a">One calm workspace,</span>
          <span className="msp-title-b">built for every stage.</span>
        </h2>
      </div>

      <div
        className="rounded-[24px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] p-5 sm:p-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Wyrefy platform stages"
          onKeyDown={handleKeyDown}
          className="grid grid-cols-2 min-[721px]:grid-cols-4 gap-2 border-b border-[var(--msp-rule)] pb-4 mb-7"
        >
          {TOUR_TABS.map((tab, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                className={`relative text-left px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                  active
                    ? "bg-white text-[var(--msp-ink)] shadow-sm"
                    : "text-[var(--msp-muted)] hover:text-[var(--msp-ink)] hover:bg-white/60"
                }`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-button)] block">
                  0{idx + 1}
                </span>
                <span className="text-[14.5px] font-medium block mt-0.5">{tab.label}</span>
                {active && !paused && (
                  <span
                    key={activeIdx}
                    className="msp-tab-progress absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[var(--msp-button)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tour Body */}
        <div className="grid grid-cols-1 min-[1081px]:grid-cols-[0.88fr_1.12fr] gap-8 items-center">
          <div className="flex flex-col items-start">
            <h3 className="msp-step-heading text-[var(--msp-ink)]">{current.heading}</h3>
            <ul className="mt-6 space-y-3.5">
              {current.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15px] text-[var(--msp-ink)]">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[var(--msp-button)] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.6]" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/features/${current.slug}`}
              className="msp-btn-primary mt-8"
            >
              <span>Explore {current.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            className="relative rounded-[20px] overflow-hidden border border-[var(--msp-rule)] p-4 sm:p-5 min-h-[380px] flex items-center justify-center"
            style={{ boxShadow: "var(--msp-shadow)" }}
          >
            <div className="absolute inset-0">
              <PaintedCanvas scene="platform" />
            </div>
            <div className="relative z-10 w-full">{current.renderUI()}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
