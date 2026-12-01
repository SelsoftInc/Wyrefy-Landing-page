"use client";

import React from "react";
import { PaintedCanvas } from "./PaintedCanvas";
import {
  PlanProjectUI,
  ConnectAppsUI,
  FixIssuesAiUI,
  DeployProjectUI,
} from "./HowItWorksUIs";

const WAYS = [
  {
    key: "plan",
    scene: "resolve" as const,
    eyebrow: "01 · Architect",
    title: "Plan every milestone before code",
    description:
      "Turn product briefs into structured requirements, user flows, and multi-file implementation plans.",
    renderVignette: () => (
      <div className="w-full h-[270px] overflow-hidden rounded-2xl shadow-md bg-white">
        <PlanProjectUI />
      </div>
    ),
  },
  {
    key: "connect",
    scene: "learn" as const,
    eyebrow: "02 · Integrate",
    title: "Connect your repos & design context",
    description:
      "Sync GitHub, GitLab, Jira, and Figma directly into your isolated cloud workspace.",
    renderVignette: () => (
      <div className="w-full h-[270px] overflow-hidden rounded-2xl shadow-md bg-white [&>div]:!h-[270px]">
        <ConnectAppsUI />
      </div>
    ),
  },
  {
    key: "ship",
    scene: "escalate" as const,
    eyebrow: "03 · Verify & Ship",
    title: "Auto-heal issues & deploy live",
    description:
      "Catch failing checks, apply verified AI patches, and ship to production with zero-config hosting.",
    renderVignette: () => (
      <div className="w-full flex flex-col gap-2.5">
        <div className="rounded-2xl overflow-hidden shadow-md">
          <FixIssuesAiUI />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md">
          <DeployProjectUI />
        </div>
      </div>
    ),
  },
];

export function ThreeWaysSection() {
  return (
    <section id="ways" className="msp-section msp-wrap">
      <div className="max-w-2xl mb-12">
        <div className="msp-eyebrow mb-3">
          <span className="msp-bud" />
          <span>How Wyrefy works</span>
        </div>
        <h2 className="msp-title">
          <span className="msp-title-a">Three ways your team</span>
          <span className="msp-title-b">ships faster in one flow.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 min-[721px]:grid-cols-3 gap-6">
        {WAYS.map((way) => (
          <article key={way.key} className="flex flex-col">
            <div
              className="relative aspect-[1.08] rounded-[20px] overflow-hidden border border-[var(--msp-rule)] p-4 flex items-center justify-center"
              style={{ boxShadow: "var(--msp-shadow)" }}
            >
              <div className="absolute inset-0">
                <PaintedCanvas scene={way.scene} />
              </div>
              <div className="relative z-10 w-full">{way.renderVignette()}</div>
            </div>

            <div className="pt-5 px-1">
              <span className="text-[12px] font-medium text-[var(--msp-button)]">
                {way.eyebrow}
              </span>
              <h3 className="font-serif text-[23px] leading-[1.2] tracking-[-0.015em] text-[var(--msp-ink)] mt-1">
                {way.title}
              </h3>
              <p className="text-[14px] text-[var(--msp-muted)] leading-relaxed mt-2">
                {way.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
