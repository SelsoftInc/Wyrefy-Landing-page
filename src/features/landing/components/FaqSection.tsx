"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "How fast does a Wyrefy cloud sandbox boot?",
    a: "Isolated cloud sandboxes boot in under 800 milliseconds with your runtime, dependencies, terminal, and live preview URL pre-configured.",
  },
  {
    q: "Which frameworks and languages are supported?",
    a: "Wyrefy has zero framework lock-in. Teams build with Next.js, React, Vue, Node.js, Python, FastAPI, PostgreSQL, and Docker inside the same workspace.",
  },
  {
    q: "Does Wyrefy train AI models on our source code?",
    a: "Never. Your repositories, Figma designs, Jira tickets, and prompts are strictly isolated per workspace with zero-retention AI guarantees.",
  },
  {
    q: "Can we connect GitHub, GitLab, Jira, and Figma?",
    a: "Yes. Connect your existing repositories, issue trackers, and design files in one click so Wyrefy AI always has accurate project context.",
  },
  {
    q: "How does automated testing and issue fixing work?",
    a: "Wyrefy generates and runs unit, integration, and UI tests inside your sandbox. When a check fails, it diagnoses the root cause and proposes a verified diff.",
  },
  {
    q: "Can human engineers review changes before deploying?",
    a: "Always. You can inspect every milestone plan, code diff, test assertion, and live viewport preview before approving a release to production.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="msp-section msp-wrap">
      <div className="max-w-2xl mb-10">
        <div className="msp-eyebrow mb-3">
          <span className="msp-bud" />
          <span>Common questions</span>
        </div>
        <h2 className="msp-title">
          <span className="msp-title-a">Everything you might ask</span>
          <span className="msp-title-b">before starting a sandbox.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 min-[721px]:grid-cols-2 gap-4 items-start">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              data-open={isOpen ? "true" : "false"}
              className="msp-faq-item rounded-[18px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] px-6 py-5"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="text-[15.5px] font-medium text-[var(--msp-ink)] leading-snug">
                  {item.q}
                </span>
                <span className="msp-faq-plus w-7 h-7 rounded-full border border-[var(--msp-rule)] bg-white flex items-center justify-center shrink-0 text-[var(--msp-ink)]">
                  <Plus className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="msp-faq-panel">
                <div className="msp-faq-inner">
                  <p className="pt-3.5 text-[14px] leading-[1.6] text-[var(--msp-muted)]">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
