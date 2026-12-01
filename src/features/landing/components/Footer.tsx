"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { XIcon, LinkedinIcon } from "@/src/components/ui/brand-icons";
import { FEATURES_DATA } from "../data/featuresData";

export function Footer() {
  return (
    <footer
      id="footer"
      className="w-full bg-[var(--msp-soft)] border-t border-[var(--msp-rule)] mt-20 pt-16 pb-10 select-none"
    >
      <div className="msp-wrap">
        {/* 5-column top grid (1.6fr brand + 4 x 1fr link columns) */}
        <div className="grid grid-cols-2 min-[1081px]:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10 pb-12">
          {/* Brand column */}
          <div className="col-span-2 min-[1081px]:col-span-1 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[var(--msp-ink)] w-fit"
            >
              <span className="w-7 h-7 rounded-full bg-white border border-[var(--msp-rule)] flex items-center justify-center p-1">
                <Image
                  src="/black_wyrefy_logo.png"
                  alt="Wyrefy"
                  width={22}
                  height={22}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </span>
              <span className="font-serif text-[21px] tracking-[-0.02em] font-medium">
                Wyrefy
              </span>
            </Link>

            <p className="text-[13.5px] text-[var(--msp-muted)] leading-relaxed max-w-[280px]">
              The autonomous AI engineering workspace that turns designs and specs into tested, production-ready software.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://x.com/Selsoftx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-full bg-white border border-[var(--msp-rule)] flex items-center justify-center text-[var(--msp-muted)] hover:text-[var(--msp-button)] hover:border-blue-200 transition-colors"
              >
                <XIcon className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/selsoft-inc-/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white border border-[var(--msp-rule)] flex items-center justify-center text-[var(--msp-muted)] hover:text-[var(--msp-button)] hover:border-blue-200 transition-colors"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-ink)] mb-1">
              Product
            </h3>
            <Link
              href="/#ways"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              How it works
            </Link>
            <Link
              href="/#platform-tour"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Platform tour
            </Link>
            <Link
              href="/#pricing"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Pricing
            </Link>
            <Link
              href="/#customers"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Customers
            </Link>
          </div>

          {/* Capabilities */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-ink)] mb-1">
              Capabilities
            </h3>
            {FEATURES_DATA.slice(0, 4).map((feat) => (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
              >
                {feat.title}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-ink)] mb-1">
              Company
            </h3>
            <a
              href="https://selsoftinc.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              About Selsoft
            </a>
            <a
              href="https://selsoftinc.com/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Careers
            </a>
            <Link
              href="/contact"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Contact
            </Link>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-ink)] mb-1">
              Trust &amp; Legal
            </h3>
            <Link
              href="/security"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Security
            </Link>
            <Link
              href="/privacy"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[13.5px] text-[var(--msp-muted)] hover:text-[var(--msp-button)] transition-colors w-fit"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--msp-rule)] pt-7 flex flex-col min-[721px]:flex-row items-center justify-between gap-4 text-[12.5px] text-[var(--msp-muted)]">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span suppressHydrationWarning>© {new Date().getFullYear()} Selsoft Inc. All rights reserved.</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[var(--msp-rule)] text-[12px] text-[var(--msp-ink)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
              </span>
              All sandboxes operational
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.06em]">A product of</span>
            <Image
              src="/selsoftinc_black.png"
              alt="Selsoft Inc"
              width={96}
              height={32}
              className="h-6 w-auto object-contain opacity-75"
              unoptimized
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
