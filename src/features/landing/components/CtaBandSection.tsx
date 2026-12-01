"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PaintedCanvas } from "./PaintedCanvas";
import { DeployProjectUI } from "./HowItWorksUIs";

export function CtaBandSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMsg("Please enter a valid work email address.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    window.setTimeout(() => {
      setStatus("done");
    }, 550);
  };

  return (
    <section className="msp-section msp-wrap">
      <div className="rounded-[26px] bg-[var(--msp-soft)] border border-[var(--msp-rule)] p-6 sm:p-10 grid grid-cols-1 min-[1081px]:grid-cols-[1fr_1.05fr] gap-10 items-center">
        {/* Left: Editorial CTA & Email Form */}
        <div>
          <div className="msp-eyebrow mb-3">
            <span className="msp-bud" />
            <span>Start in 30 seconds</span>
          </div>
          <h2 className="msp-title">
            <span className="msp-title-a">Open your first</span>
            <span className="msp-title-b">Wyrefy sandbox today.</span>
          </h2>
          <p className="mt-4 text-[15.5px] text-[var(--msp-muted)] leading-relaxed max-w-[440px]">
            Bring your Figma link, GitHub repo, or a plain-text brief. Your isolated workspace boots in under a second.
          </p>

          {status === "done" ? (
            <div className="mt-7 inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-white border border-blue-200 text-[14px] font-medium text-[var(--msp-ink)] shadow-sm">
              <span className="w-6 h-6 rounded-full bg-[var(--msp-button)] text-white flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <span>
                Invite link sent to <strong>{email}</strong>.{" "}
                <a
                  href={`https://app.wyrefy.io/signup?email=${encodeURIComponent(email)}`}
                  className="text-[var(--msp-button)] underline ml-1"
                >
                  Open workspace →
                </a>
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 max-w-[460px]" noValidate>
              <div className="flex flex-col min-[721px]:flex-row items-stretch min-[721px]:items-center gap-2 p-1.5 rounded-[24px] min-[721px]:rounded-full bg-white border border-[var(--msp-rule)] shadow-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="you@company.com"
                  aria-label="Work email address"
                  className="flex-1 bg-transparent px-4 py-2.5 text-[14.5px] text-[var(--msp-ink)] placeholder:text-[var(--msp-muted)] outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="msp-btn-primary shrink-0 disabled:opacity-70"
                >
                  <span>{status === "loading" ? "Creating..." : "Start free"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status === "error" && (
                <p className="mt-2.5 text-[12.5px] font-medium text-[var(--msp-urgent)] px-3">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Right: Painted Canvas + Morning Ship Report + Existing DeployProjectUI */}
        <div
          className="relative rounded-[22px] overflow-hidden border border-[var(--msp-rule)] p-5"
          style={{ boxShadow: "var(--msp-shadow-lg)" }}
        >
          <div className="absolute inset-0">
            <PaintedCanvas scene="cta" />
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-blue-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-button)]">
                    Morning Build Report
                  </span>
                  <h3 className="font-serif text-[20px] text-[var(--msp-ink)] leading-tight">
                    Ready for your review
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[var(--msp-button)] text-[11px] font-semibold">
                  All green
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--msp-rule)]">
                <div>
                  <div className="msp-num text-[22px] text-[var(--msp-ink)]">18</div>
                  <div className="text-[11px] text-[var(--msp-muted)]">PRs verified</div>
                </div>
                <div>
                  <div className="msp-num text-[22px] text-[var(--msp-ink)]">100%</div>
                  <div className="text-[11px] text-[var(--msp-muted)]">Tests passing</div>
                </div>
                <div>
                  <div className="msp-num text-[22px] text-[var(--msp-ink)]">2</div>
                  <div className="text-[11px] text-[var(--msp-muted)]">Awaiting sign-off</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md">
              <DeployProjectUI />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
