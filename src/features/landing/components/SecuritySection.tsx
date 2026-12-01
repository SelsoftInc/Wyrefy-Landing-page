"use client";

import React from "react";
import Link from "next/link";
import { Shield, Lock, KeyRound, Eye } from "lucide-react";

const SECURITY_CARDS = [
  {
    icon: Shield,
    title: "Air-gapped sandboxes",
    description:
      "Every workspace runs in an isolated single-tenant container with ephemeral credentials and strict network egress.",
  },
  {
    icon: Lock,
    title: "SOC 2 & TLS 1.3",
    description:
      "End-to-end encryption in transit and AES-256 at rest across source snapshots, environment secrets, and logs.",
  },
  {
    icon: KeyRound,
    title: "Zero-retention AI",
    description:
      "Your repositories, Figma specs, and prompts are never used to train foundation models or shared across tenants.",
  },
  {
    icon: Eye,
    title: "Human-in-the-loop",
    description:
      "Review diffs, test assertions, and deployment previews with role-based approvals before anything reaches production.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="w-full bg-[var(--msp-soft)] border-y border-[var(--msp-rule)] mt-[clamp(80px,11vw,150px)] py-20 lg:py-24"
    >
      <div className="msp-wrap">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="msp-eyebrow justify-center mb-3">
            <span className="msp-bud" />
            <span>Enterprise security</span>
          </div>
          <h2 className="msp-title">
            <span className="msp-title-a">Private by design,</span>
            <span className="msp-title-b">isolated on every run.</span>
          </h2>
          <p className="mt-4 text-[15.5px] text-[var(--msp-muted)]">
            Built for engineering teams that require strict codebase boundaries, auditability, and predictable governance.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[721px]:grid-cols-2 min-[1081px]:grid-cols-4 gap-5">
          {SECURITY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[18px] bg-[var(--msp-card)] border border-[var(--msp-rule)] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-[var(--msp-button)] flex items-center justify-center mb-5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[var(--msp-ink)] tracking-[-0.01em]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[var(--msp-muted)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/security"
            className="text-[13.5px] font-medium text-[var(--msp-button)] hover:underline"
          >
            Read our full security &amp; compliance posture →
          </Link>
        </div>
      </div>
    </section>
  );
}
