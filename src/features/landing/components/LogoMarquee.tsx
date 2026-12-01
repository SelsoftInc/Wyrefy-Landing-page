"use client";

import React from "react";

const ECOSYSTEM = [
  { name: "Next.js", shape: "triangle" },
  { name: "GitHub", shape: "ring" },
  { name: "Figma", shape: "grid" },
  { name: "Jira", shape: "diamond" },
  { name: "GitLab", shape: "hex" },
  { name: "Docker", shape: "stack" },
  { name: "PostgreSQL", shape: "arc" },
  { name: "TypeScript", shape: "square" },
] as const;

function BrandGlyph({ shape }: { shape: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="text-[var(--msp-button)] shrink-0"
    >
      {shape === "triangle" && (
        <path d="M9 2.5L15.5 14.5H2.5L9 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {shape === "ring" && (
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      )}
      {shape === "grid" && (
        <path d="M3 3h5v5H3V3zm7 0h5v5h-5V3zM3 10h5v5H3v-5zm7 0h5v5h-5v-5z" stroke="currentColor" strokeWidth="1.4" />
      )}
      {shape === "diamond" && (
        <path d="M9 2L16 9L9 16L2 9L9 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {shape === "hex" && (
        <path d="M9 2L15 5.5V12.5L9 16L3 12.5V5.5L9 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {shape === "stack" && (
        <path d="M3 5.5h12M3 9h12M3 12.5h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
      {shape === "arc" && (
        <path d="M4 13a5 5 0 1 1 10 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
      {shape === "square" && (
        <rect x="3" y="3" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
      )}
    </svg>
  );
}

export function LogoMarquee() {
  const items = [...ECOSYSTEM, ...ECOSYSTEM];

  return (
    <section
      className="msp-logos msp-wrap pt-12 pb-4 overflow-hidden"
      aria-label="Supported tools and frameworks"
    >
      <p className="text-center text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--msp-muted)] mb-6">
        Built for the tools your engineering team already ships with
      </p>

      <div className="msp-logos-mask overflow-hidden">
        <div className="msp-marquee-track items-center gap-10">
          {items.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--msp-soft)] border border-[var(--msp-rule)] shrink-0"
            >
              <BrandGlyph shape={item.shape} />
              <span className="text-[14px] font-medium text-[var(--msp-ink)] tracking-[-0.01em]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
