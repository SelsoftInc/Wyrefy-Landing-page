"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaintedCanvas } from "./PaintedCanvas";

const STORIES = [
  {
    company: "Northstar Cloud",
    lead: "We cut our feature-to-production cycle from two weeks to a single afternoon.",
    rest: "Wyrefy turns our Figma handoffs and Jira specs into tested pull requests inside isolated sandboxes before our morning standup.",
    author: "Elena Rostova",
    role: "VP of Engineering, Northstar Cloud",
    stats: [
      { value: "4.2x", label: "Faster release cadence" },
      { value: "98%", label: "Automated test pass rate" },
      { value: "< 1s", label: "Sandbox boot time" },
    ],
  },
  {
    company: "Harbor Financial",
    lead: "Every frontend PR arrives with verified unit tests and zero local setup.",
    rest: "New engineers ship their first production fix on day one because Wyrefy keeps environment configuration, linting, and preview URLs completely deterministic.",
    author: "Marcus Vance",
    role: "Staff Platform Architect, Harbor Financial",
    stats: [
      { value: "14 hrs", label: "Saved per engineer / wk" },
      { value: "100%", label: "Isolated container runs" },
      { value: "0", label: "Local dependency conflicts" },
    ],
  },
  {
    company: "Kestrel Labs",
    lead: "Our product and engineering teams finally review live software, not static mocks.",
    rest: "Whenever a designer updates a flow, Wyrefy updates the Next.js workspace and shares a live viewport preview across desktop and mobile.",
    author: "Priya Nair",
    role: "Head of Product, Kestrel Labs",
    stats: [
      { value: "3.5x", label: "More experiments shipped" },
      { value: "68%", label: "Fewer QA regressions" },
      { value: "18s", label: "Median edge deploy" },
    ],
  },
];

export function CustomerStoriesSection() {
  const [idx, setIdx] = useState(0);
  const current = STORIES[idx];

  const prev = () => setIdx((i) => (i - 1 + STORIES.length) % STORIES.length);
  const next = () => setIdx((i) => (i + 1) % STORIES.length);

  return (
    <section id="customers" className="msp-section msp-wrap">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <div className="msp-eyebrow mb-3">
            <span className="msp-bud" />
            <span>Customer stories</span>
          </div>
          <h2 className="msp-title">
            <span className="msp-title-a">Teams shipping with calm,</span>
            <span className="msp-title-b">measurable speed.</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous customer story"
            className="w-10 h-10 rounded-full border border-[var(--msp-rule)] bg-[var(--msp-card)] hover:bg-[var(--msp-soft)] flex items-center justify-center text-[var(--msp-ink)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next customer story"
            className="w-10 h-10 rounded-full border border-[var(--msp-rule)] bg-[var(--msp-card)] hover:bg-[var(--msp-soft)] flex items-center justify-center text-[var(--msp-ink)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-[24px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] p-5 sm:p-8 grid grid-cols-1 min-[1081px]:grid-cols-[0.8fr_1.2fr] gap-8 items-stretch">
        {/* Left: Painted frame + glassmorphic company pill tabs */}
        <div className="relative rounded-[18px] overflow-hidden border border-[var(--msp-rule)] min-h-[280px] flex flex-col justify-between p-4">
          <div className="absolute inset-0 transition-transform duration-700 scale-100">
            <PaintedCanvas scene="story" seedOffset={idx} />
          </div>

          <div className="relative z-10 flex flex-wrap gap-2">
            {STORIES.map((s, sIdx) => (
              <button
                key={s.company}
                type="button"
                onClick={() => setIdx(sIdx)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium backdrop-blur-md transition-all cursor-pointer ${
                  sIdx === idx
                    ? "bg-white text-[var(--msp-ink)] shadow-sm"
                    : "bg-white/60 text-[var(--msp-ink)]/80 hover:bg-white/85"
                }`}
              >
                {s.company}
              </button>
            ))}
          </div>

          <div className="relative z-10 rounded-xl bg-white/90 backdrop-blur-md border border-blue-100 p-3.5 mt-auto">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--msp-button)] font-semibold">
              Verified Workspace
            </div>
            <div className="text-[14px] font-semibold text-[var(--msp-ink)] mt-0.5">
              {current.company}
            </div>
          </div>
        </div>

        {/* Right: Editorial Quote + Attribution + 3 Stats */}
        <div className="flex flex-col justify-between py-2">
          <blockquote className="font-serif text-[clamp(22px,2.15vw,30px)] leading-[1.28] tracking-[-0.015em]">
            <span className="text-[var(--msp-ink)]">“{current.lead} </span>
            <span className="text-[color-mix(in_srgb,var(--msp-ink)_50%,var(--msp-paper))]">
              {current.rest}”
            </span>
          </blockquote>

          <div className="mt-6">
            <div className="text-[14.5px] font-semibold text-[var(--msp-ink)]">
              {current.author}
            </div>
            <div className="text-[13px] text-[var(--msp-muted)]">{current.role}</div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-[var(--msp-rule)] pt-6 mt-8">
            {current.stats.map((st) => (
              <div key={st.label}>
                <div className="msp-num text-[28px] sm:text-[34px] leading-none text-[var(--msp-ink)]">
                  {st.value}
                </div>
                <div className="text-[12px] text-[var(--msp-muted)] mt-1.5">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
