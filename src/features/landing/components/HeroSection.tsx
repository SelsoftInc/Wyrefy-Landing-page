"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { PaintedCanvas } from "./PaintedCanvas";
import { EmptyApplicationUI } from "@/src/components/ui/empty-application-ui";

export function HeroSection({
  onAction,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  return (
    <section
      className="msp-wrap pt-8 pb-12 min-h-[calc(100svh-68px)] flex items-center"
      aria-label="Hero"
    >
      <div className="w-full grid grid-cols-1 min-[1081px]:grid-cols-[0.92fr_1.18fr] gap-10 min-[1081px]:gap-10 items-center">
        {/* Left: Editorial Copy */}
        <div className="flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--msp-soft)] border border-[var(--msp-rule)] text-[12.5px] font-medium text-[var(--msp-ink)] mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--msp-button)]" />
            <span>Autonomous AI Workspace</span>
            <span className="text-[var(--msp-muted)]">·</span>
            <span className="text-[var(--msp-button)]">Plan, Build &amp; Deploy</span>
          </div>

          <h1 className="msp-h1">
            <span className="msp-title-a">Turn ideas into</span>
            <span className="msp-title-b">production software.</span>
          </h1>

          <p className="mt-5 text-[16px] leading-[1.6] text-[var(--msp-muted)] max-w-[440px]">
            Wyrefy pairs instant cloud sandboxes with autonomous AI agents to plan architecture, write multi-file code, run tests, and ship to production.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onAction}
              className="msp-btn-primary"
            >
              <span>Start building free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a href="#platform-tour" className="msp-btn-ghost">
              <span>See how it works</span>
            </a>
          </div>

          <p className="mt-5 text-[12.5px] text-[var(--msp-muted)] flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--msp-button)]" />
            <span>No local setup · Isolated sandbox in &lt; 800ms</span>
          </p>
        </div>

        {/* Right: Painted Blue & White Card with EmptyApplicationUI bleeding off the right edge */}
        <div
          className="relative rounded-[22px] overflow-hidden border border-[var(--msp-rule)] pt-10 sm:pt-14 pl-6 sm:pl-10 pb-10 sm:pb-14 pr-0"
          style={{ boxShadow: "var(--msp-shadow-lg)" }}
        >
          <div className="absolute inset-0">
            <PaintedCanvas scene="hero" />
          </div>

          <div className="relative z-10 w-[122%] sm:w-[116%] h-[340px] sm:h-[365px] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] rounded-l-2xl overflow-hidden">
            <EmptyApplicationUI
              title="Wyrefy Autopilot"
              badge="Autopilot"
              isAutopilotWorkspace={true}
              isActive={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
