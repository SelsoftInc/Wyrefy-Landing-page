"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, AlertTriangle } from "lucide-react";
import { PaintedCanvas } from "./PaintedCanvas";

const VOLUMES = [100, 250, 500, 1000, 2500, 5000, 10000, 20000] as const;

function TweenNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);

  useEffect(() => {
    const start = performance.now();
    const from = fromRef.current;
    const diff = value - from;
    if (diff === 0) return;

    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 450);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + diff * eased));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        fromRef.current = value;
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

const TRUST_LOGOS = ["Vercel", "Linear", "Figma", "GitHub", "Cloudflare"];

export function PricingSection({
  onSelectPlan,
}: {
  onSelectPlan: (slug: string) => void;
}) {
  const [yearly, setYearly] = useState(true);
  const [volIdx, setVolIdx] = useState(2); // 500 builds/mo default
  const volume = VOLUMES[volIdx];

  const discount = yearly ? 0.8 : 1;
  const starterPrice = Math.round(49 * discount);
  const growthPrice = Math.round((149 + Math.max(0, volIdx - 2) * 60) * discount);

  const starterExceeded = volume > 500;
  const growthExceeded = volume > 10000;

  return (
    <section id="pricing" className="msp-section msp-wrap">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="msp-eyebrow justify-center mb-3">
          <span className="msp-bud" />
          <span>Transparent pricing</span>
        </div>
        <h2 className="msp-title">
          <span className="msp-title-a">Simple plans that scale</span>
          <span className="msp-title-b">with your build volume.</span>
        </h2>
      </div>

      {/* Interactive Controls */}
      <div className="max-w-xl mx-auto mb-12 rounded-[20px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] p-5 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full bg-white p-1 border border-[var(--msp-rule)]">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                !yearly
                  ? "bg-[var(--msp-button)] text-white"
                  : "text-[var(--msp-muted)] hover:text-[var(--msp-ink)]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                yearly
                  ? "bg-[var(--msp-button)] text-white"
                  : "text-[var(--msp-muted)] hover:text-[var(--msp-ink)]"
              }`}
            >
              <span>Yearly</span>
              <span
                className={`text-[10.5px] px-1.5 py-0.5 rounded-full ${
                  yearly ? "bg-white/20 text-white" : "bg-blue-50 text-[var(--msp-button)]"
                }`}
              >
                -20%
              </span>
            </button>
          </div>

          <div className="text-right">
            <span className="text-[11px] uppercase tracking-[0.06em] text-[var(--msp-muted)] font-semibold block">
              Builds a month
            </span>
            <span className="msp-num text-[24px] text-[var(--msp-ink)]">
              {volume.toLocaleString()}
            </span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={VOLUMES.length - 1}
          step={1}
          value={volIdx}
          onChange={(e) => setVolIdx(Number(e.target.value))}
          aria-label="Monthly builds volume"
          className="msp-range w-full"
        />
      </div>

      {/* 3-Column Tier Grid */}
      <div className="grid grid-cols-1 min-[1081px]:grid-cols-3 gap-6 max-w-[520px] min-[1081px]:max-w-none mx-auto items-stretch">
        {/* Starter */}
        <div
          className={`rounded-[22px] bg-[var(--msp-card)] border border-[var(--msp-rule)] p-7 flex flex-col justify-between transition-opacity duration-300 ${
            starterExceeded ? "opacity-55" : "opacity-100"
          }`}
          style={{ boxShadow: "var(--msp-shadow)" }}
        >
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-button)]">
              Starter
            </span>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="msp-num text-[44px] leading-none text-[var(--msp-ink)]">
                $<TweenNumber value={starterPrice} />
              </span>
              <span className="text-[13.5px] text-[var(--msp-muted)]">/month</span>
            </div>
            <p className="mt-3 text-[14px] text-[var(--msp-muted)]">
              For solo builders and small product teams shipping fast.
            </p>

            {starterExceeded && (
              <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[12px] font-medium text-[var(--msp-warn)]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Includes up to 500 builds/mo</span>
              </div>
            )}

            <div className="h-px bg-[var(--msp-rule)] my-6" />

            <ul className="space-y-3 text-[14px] text-[var(--msp-ink)]">
              {[
                "Up to 500 monthly AI builds",
                "Instant isolated cloud sandboxes",
                "GitHub & Figma context sync",
                "Automated test runner",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--msp-button)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlan("starter")}
            className="msp-btn-ghost w-full mt-8"
          >
            Start with Starter
          </button>
        </div>

        {/* Growth (Featured with masked painted canvas on right) */}
        <div
          className={`relative rounded-[22px] bg-[var(--msp-soft)] border-2 border-blue-500/40 p-7 flex flex-col justify-between overflow-hidden transition-opacity duration-300 ${
            growthExceeded ? "opacity-55" : "opacity-100"
          }`}
          style={{ boxShadow: "var(--msp-shadow-lg)" }}
        >
          <div
            className="absolute inset-y-0 right-0 w-1/2 pointer-events-none opacity-45"
            style={{
              maskImage: "linear-gradient(90deg, transparent, #000 75%)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 75%)",
            }}
          >
            <PaintedCanvas scene="pricing" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-button)]">
                Growth
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--msp-button)] text-white text-[11px] font-medium">
                Most popular
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="msp-num text-[44px] leading-none text-[var(--msp-ink)]">
                $<TweenNumber value={growthPrice} />
              </span>
              <span className="text-[13.5px] text-[var(--msp-muted)]">/month</span>
            </div>
            <p className="mt-3 text-[14px] text-[var(--msp-muted)]">
              For engineering squads running fullstack AI workflows at scale.
            </p>

            {growthExceeded && (
              <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[12px] font-medium text-[var(--msp-warn)]">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Includes up to 10,000 builds/mo</span>
              </div>
            )}

            <div className="h-px bg-[var(--msp-rule)] my-6" />

            <ul className="space-y-3 text-[14px] text-[var(--msp-ink)]">
              {[
                "Up to 10,000 monthly AI builds",
                "Unlimited parallel cloud sandboxes",
                "Jira, GitLab & CI/CD auto-healing",
                "Live viewport preview & team sharing",
                "Priority build queue",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--msp-button)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlan("growth")}
            className="msp-btn-primary w-full mt-8 relative z-10"
          >
            Start Growth trial
          </button>
        </div>

        {/* Enterprise */}
        <div
          className="rounded-[22px] bg-[var(--msp-card)] border border-[var(--msp-rule)] p-7 flex flex-col justify-between"
          style={{ boxShadow: "var(--msp-shadow)" }}
        >
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-button)]">
              Enterprise
            </span>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="msp-num text-[44px] leading-none text-[var(--msp-ink)]">
                Custom
              </span>
            </div>
            <p className="mt-3 text-[14px] text-[var(--msp-muted)]">
              For organizations needing custom limits, VPC isolation, and SLAs.
            </p>

            <div className="h-px bg-[var(--msp-rule)] my-6" />

            <ul className="space-y-3 text-[14px] text-[var(--msp-ink)]">
              {[
                "Unlimited projects & credit allocation",
                "Dedicated VPC & SSO / SAML",
                "Zero-retention enterprise AI guarantees",
                "Custom support & billing terms",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[var(--msp-button)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onSelectPlan("enterprise")}
            className="msp-btn-ghost w-full mt-8"
          >
            Contact sales
          </button>
        </div>
      </div>

      {/* 5-logo trust row */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-[var(--msp-muted)]">
        <span>Trusted by teams shipping with</span>
        {TRUST_LOGOS.map((name) => (
          <span
            key={name}
            className="px-3 py-1 rounded-full bg-[var(--msp-soft)] border border-[var(--msp-rule)] text-[var(--msp-ink)]"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
