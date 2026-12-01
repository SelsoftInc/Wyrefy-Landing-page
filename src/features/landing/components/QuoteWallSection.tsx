"use client";

import React from "react";

const COLUMNS = [
  {
    dur: "34s",
    quotes: [
      {
        text: "Our onboarding time dropped from three days of Docker debugging to one click in Wyrefy.",
        author: "Daniel Kim",
        role: "Engineering Manager, LatticeOps",
      },
      {
        text: "Having plan, code, preview, and test cases in one calm window changed how our frontend squad ships.",
        author: "Sofia Alvarez",
        role: "Lead Frontend Engineer, Finch",
      },
      {
        text: "The auto-fix patches catch null-check and type regressions before they ever hit GitHub.",
        author: "Owen Patel",
        role: "Staff Engineer, Canopy",
      },
    ],
  },
  {
    dur: "41s",
    quotes: [
      {
        text: "We connected Figma and Jira on Monday and shipped our entire billing redesign by Thursday.",
        author: "Hannah Brooks",
        role: "Product Lead, Meridian",
      },
      {
        text: "Zero framework lock-in is huge. Our Python services and Next.js apps live side by side.",
        author: "Lucas Meyer",
        role: "CTO, Verve Systems",
      },
      {
        text: "Live viewport previews mean designers sign off in minutes instead of waiting for staging.",
        author: "Nadia Chen",
        role: "Design Systems Lead, Arc",
      },
    ],
  },
  {
    dur: "48s",
    quotes: [
      {
        text: "Every sandbox is air-gapped and deterministic. Security review took less than an afternoon.",
        author: "Rachel Foster",
        role: "CISO, Northstar Cloud",
      },
      {
        text: "Our junior engineers write production-ready PRs faster because Wyrefy explains every test case.",
        author: "Tariq Al-Mansoor",
        role: "Principal Engineer, Beacon",
      },
      {
        text: "It feels like an engineering workspace built by people who actually care about craft.",
        author: "Claire Bennett",
        role: "Founder, Tidepool",
      },
    ],
  },
];

export function QuoteWallSection() {
  return (
    <section className="msp-section msp-wrap" aria-label="Wall of customer quotes">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="msp-eyebrow justify-center mb-3">
          <span className="msp-bud" />
          <span>From engineering teams</span>
        </div>
        <h2 className="msp-title">
          <span className="msp-title-a">Quietly trusted by builders</span>
          <span className="msp-title-b">who ship every day.</span>
        </h2>
      </div>

      <div className="msp-wall-mask">
        <div className="grid grid-cols-1 min-[721px]:grid-cols-3 gap-5">
          {COLUMNS.map((col, cIdx) => {
            const items = [...col.quotes, ...col.quotes];
            return (
              <div
                key={cIdx}
                data-c={cIdx}
                className={`msp-wall-col ${cIdx > 0 ? "hidden min-[721px]:flex" : "flex"}`}
                style={{ "--msp-dur": col.dur } as React.CSSProperties}
              >
                {items.map((q, qIdx) => (
                  <div
                    key={`${cIdx}-${qIdx}`}
                    tabIndex={0}
                    className="rounded-[18px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] p-6 flex flex-col justify-between gap-5"
                  >
                    <p className="text-[15px] leading-[1.6] text-[var(--msp-ink)]">
                      “{q.text}”
                    </p>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--msp-ink)]">
                        {q.author}
                      </div>
                      <div className="text-[12px] text-[var(--msp-muted)]">
                        {q.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
