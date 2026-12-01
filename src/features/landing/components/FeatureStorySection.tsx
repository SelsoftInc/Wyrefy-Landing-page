"use client";

import React, { useEffect, useRef, useState } from "react";
import { PaintedCanvas, type SceneKey } from "./PaintedCanvas";
import {
  CreateProjectUI,
  TalkToAiUI,
  TestProjectUI,
} from "./HowItWorksUIs";

const SPARK_DATA: Record<"7d" | "30d" | "90d", { speed: string; shipped: string; points: number[] }> = {
  "7d": { speed: "< 800ms", shipped: "42 builds", points: [28, 36, 33, 45, 52, 64, 78] },
  "30d": { speed: "< 760ms", shipped: "184 builds", points: [20, 32, 40, 48, 55, 70, 86] },
  "90d": { speed: "< 720ms", shipped: "612 builds", points: [16, 28, 44, 58, 68, 82, 94] },
};

function SmarterMetricsCard() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");
  const data = SPARK_DATA[range];
  const max = 100;
  const pts = data.points
    .map((v, i) => `${(i / (data.points.length - 1)) * 220},${44 - (v / max) * 38}`)
    .join(" ");

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-blue-100 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--msp-muted)] font-semibold">
            Sandbox Velocity
          </span>
          <div className="flex items-baseline gap-3 mt-0.5">
            <span className="msp-num text-[24px] text-[var(--msp-ink)]">{data.shipped}</span>
            <span className="text-[12px] font-medium text-[var(--msp-button)]">
              Boot {data.speed}
            </span>
          </div>
        </div>
        <div className="inline-flex rounded-full bg-[var(--msp-soft)] p-0.5 border border-[var(--msp-rule)]">
          {(["7d", "30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                range === r
                  ? "bg-[var(--msp-button)] text-white"
                  : "text-[var(--msp-muted)] hover:text-[var(--msp-ink)]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 220 46" className="w-full h-11 overflow-visible" aria-hidden="true">
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={pts}
        />
      </svg>
    </div>
  );
}

const STACKS = [
  { id: "next", label: "Next.js + TS", line: "App Router, RSC, Tailwind v4 & Prisma schema ready." },
  { id: "python", label: "Python + FastAPI", line: "Async Pydantic routes, pytest suite & Postgres pool." },
  { id: "node", label: "Node + Express", line: "Typed REST endpoints, JWT guard & Vitest coverage." },
  { id: "docker", label: "Docker + Postgres", line: "Isolated multi-container compose & migration scripts." },
] as const;

function StackSwitchCard() {
  const [selected, setSelected] = useState<string>("next");
  const current = STACKS.find((s) => s.id === selected) ?? STACKS[0];

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-blue-100 p-4 shadow-sm">
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        {STACKS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelected(s.id)}
            className={`px-3 py-1 rounded-full text-[11.5px] font-medium border transition-colors cursor-pointer ${
              selected === s.id
                ? "bg-[var(--msp-button)] text-white border-[var(--msp-button)]"
                : "bg-[var(--msp-soft)] text-[var(--msp-ink)] border-[var(--msp-rule)] hover:border-blue-300"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-[12.5px] text-[var(--msp-ink)] font-medium">{current.line}</p>
    </div>
  );
}

const NIGHT_BARS: Record<"this" | "last", { label: string; pct: string; bars: number[] }> = {
  this: { label: "98.4% pass rate", pct: "+6.2%", bars: [72, 84, 78, 91, 95, 89, 98] },
  last: { label: "92.2% pass rate", pct: "+2.4%", bars: [64, 70, 75, 80, 82, 85, 90] },
};

function OvernightTestsCard() {
  const [week, setWeek] = useState<"this" | "last">("this");
  const data = NIGHT_BARS[week];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-blue-100 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--msp-muted)] font-semibold">
            Automated Verification
          </span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="msp-num text-[22px] text-[var(--msp-ink)]">{data.label}</span>
            <span className="text-[12px] font-medium text-[var(--msp-good)]">{data.pct}</span>
          </div>
        </div>
        <div className="inline-flex rounded-full bg-[var(--msp-soft)] p-0.5 border border-[var(--msp-rule)]">
          <button
            type="button"
            onClick={() => setWeek("this")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
              week === "this" ? "bg-[var(--msp-button)] text-white" : "text-[var(--msp-muted)]"
            }`}
          >
            This week
          </button>
          <button
            type="button"
            onClick={() => setWeek("last")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer ${
              week === "last" ? "bg-[var(--msp-button)] text-white" : "text-[var(--msp-muted)]"
            }`}
          >
            Last week
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 items-end h-14 pt-1">
        {data.bars.map((val, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
            <div
              className="w-full rounded-t-md bg-blue-500/85 transition-all duration-300"
              style={{ height: `${val}%` }}
            />
            <span className="text-[10px] text-[var(--msp-muted)]">{days[idx]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StoryStep {
  id: string;
  scene: SceneKey;
  eyebrow: string;
  heading: string;
  body: string;
  renderStage: () => React.ReactNode;
}

const STORY_STEPS: StoryStep[] = [
  {
    id: "sandbox",
    scene: "smarter",
    eyebrow: "Instant Cloud Sandbox",
    heading: "Zero local setup, ready in under a second",
    body: "Every project boots into an air-gapped cloud container with your runtime, packages, terminal, and live preview URL pre-wired. Share a running link with your team in one click.",
    renderStage: () => (
      <div className="flex flex-col gap-3 w-full">
        <div className="rounded-2xl overflow-hidden shadow-md bg-white [&>div]:!h-[330px]">
          <CreateProjectUI />
        </div>
        <SmarterMetricsCard />
      </div>
    ),
  },
  {
    id: "stack",
    scene: "voice",
    eyebrow: "Technology Freedom",
    heading: "Build in any stack without framework lock-in",
    body: "Describe features, UI changes, or API routes in plain language. Wyrefy AI reasons across your entire repository and writes clean multi-file code in Next.js, Python, Node, or Docker.",
    renderStage: () => (
      <div className="flex flex-col gap-3 w-full">
        <div className="rounded-2xl overflow-hidden shadow-md bg-white [&>div]:!h-[330px]">
          <TalkToAiUI />
        </div>
        <StackSwitchCard />
      </div>
    ),
  },
  {
    id: "verify",
    scene: "overnight",
    eyebrow: "Continuous Testing",
    heading: "Every change tested and verified automatically",
    body: "Unit, integration, and end-to-end suites run inside your sandbox on every edit. Failing checks are diagnosed and patched before your team even opens a pull request.",
    renderStage: () => (
      <div className="flex flex-col gap-3 w-full">
        <div className="rounded-2xl overflow-hidden shadow-md bg-white [&>div]:!h-[330px]">
          <TestProjectUI />
        </div>
        <OvernightTestsCard />
      </div>
    ),
  },
];

export function FeatureStorySection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveStep(idx);
          }
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const current = STORY_STEPS[activeStep];

  return (
    <section className="msp-section msp-wrap" aria-label="Feature walkthrough">
      <div className="grid grid-cols-1 min-[1081px]:grid-cols-[1.12fr_0.88fr] gap-12 items-start">
        {/* Left: Sticky Painted Stage (desktop ≥1081px) */}
        <div className="hidden min-[1081px]:block sticky top-[96px]">
          <div
            className="relative rounded-[24px] overflow-hidden border border-[var(--msp-rule)] p-6 flex flex-col justify-between min-h-[min(640px,calc(100svh-128px))]"
            style={{ boxShadow: "var(--msp-shadow-lg)" }}
          >
            <div className="absolute inset-0 transition-opacity duration-500">
              <PaintedCanvas scene={current.scene} />
            </div>

            <div className="relative z-10 flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-blue-100 text-[12px] font-medium text-[var(--msp-ink)]">
                {current.eyebrow}
              </span>
              <div className="flex items-center gap-1.5">
                {STORY_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Jump to ${s.eyebrow}`}
                    onClick={() => {
                      setActiveStep(idx);
                      stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeStep ? "w-6 bg-[var(--msp-button)]" : "w-2 bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10 my-auto">{current.renderStage()}</div>
          </div>
        </div>

        {/* Right: 3 Tall Scroll Steps */}
        <div className="flex flex-col gap-12 min-[1081px]:gap-0">
          {STORY_STEPS.map((step, idx) => (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="min-[1081px]:min-h-[min(78svh,720px)] flex flex-col justify-center py-4"
            >
              <div className="msp-eyebrow mb-3">
                <span className="msp-bud" />
                <span>{step.eyebrow}</span>
              </div>
              <h3 className="msp-step-heading text-[var(--msp-ink)]">{step.heading}</h3>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--msp-muted)] max-w-[440px]">
                {step.body}
              </p>

              {/* Inline media below 1080px */}
              <div className="min-[1081px]:hidden mt-6 relative rounded-[20px] overflow-hidden border border-[var(--msp-rule)] p-4">
                <div className="absolute inset-0">
                  <PaintedCanvas scene={step.scene} />
                </div>
                <div className="relative z-10">{step.renderStage()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
