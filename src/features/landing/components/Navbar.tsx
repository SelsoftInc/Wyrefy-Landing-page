"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { FEATURES_DATA } from "../data/featuresData";
import { PaintedCanvas } from "./PaintedCanvas";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleDropdownTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setDropdownOpen(true);
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  };

  return (
    <header
      className="msp-nav select-none"
      data-scrolled={scrolled || mobileOpen ? "true" : "false"}
    >
      <div className="msp-wrap h-full flex items-center justify-between gap-6">
        {/* Left: Brand mark + wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 text-[var(--msp-ink)] hover:opacity-85 transition-opacity"
        >
          <span className="w-7 h-7 rounded-full bg-[var(--msp-soft)] border border-[var(--msp-rule)] flex items-center justify-center p-1">
            <Image
              src="/black_wyrefy_logo.png"
              alt="Wyrefy"
              width={22}
              height={22}
              className="w-full h-full object-contain"
              priority
              unoptimized
            />
          </span>
          <span className="font-serif text-[21px] tracking-[-0.02em] font-medium text-[var(--msp-ink)]">
            Wyrefy
          </span>
        </Link>

        {/* Center: Desktop links (hidden below 1080px) */}
        <nav className="hidden min-[1081px]:flex items-center gap-7" aria-label="Primary">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              onKeyDown={handleDropdownTriggerKey}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--msp-ink)] hover:text-[var(--msp-button)] transition-colors py-2 cursor-pointer"
            >
              <span>Product</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-[var(--msp-button)]" : "text-[var(--msp-muted)]"
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50">
                <div
                  className="rounded-[20px] bg-[var(--msp-card)] border border-[var(--msp-rule)] p-3 grid grid-cols-[1.25fr_0.95fr] gap-3"
                  style={{ boxShadow: "var(--msp-shadow-lg)" }}
                >
                  <div className="flex flex-col gap-0.5">
                    {FEATURES_DATA.slice(0, 4).map((feat) => (
                      <Link
                        key={feat.slug}
                        href={`/features/${feat.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="px-3.5 py-2.5 rounded-xl hover:bg-[var(--msp-soft)] transition-colors group"
                      >
                        <div className="text-[13.5px] font-medium text-[var(--msp-ink)] group-hover:text-[var(--msp-button)] flex items-center justify-between">
                          <span>{feat.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </div>
                        <p className="text-[12px] text-[var(--msp-muted)] line-clamp-1 mt-0.5">
                          {feat.shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>

                  {/* Live Painted Preview Card */}
                  <div className="relative rounded-2xl overflow-hidden border border-[var(--msp-rule)] min-h-[190px] flex flex-col justify-end p-4">
                    <div className="absolute inset-0">
                      <PaintedCanvas scene="nav" />
                    </div>
                    <div className="relative z-10 rounded-xl bg-white/92 backdrop-blur-md border border-blue-100 p-3 shadow-sm">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--msp-button)] mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--msp-button)]" />
                        Autonomous Workspace
                      </div>
                      <p className="text-[12.5px] font-medium text-[var(--msp-ink)] leading-snug">
                        Plan, build, test, and deploy in one cloud flow.
                      </p>
                      <Link
                        href="/#platform-tour"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--msp-button)] mt-2 hover:underline"
                      >
                        Take the tour <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#security"
            className="text-[14px] font-medium text-[var(--msp-muted)] hover:text-[var(--msp-ink)] transition-colors"
          >
            Security
          </Link>
          <Link
            href="/#customers"
            className="text-[14px] font-medium text-[var(--msp-muted)] hover:text-[var(--msp-ink)] transition-colors"
          >
            Customers
          </Link>
          <Link
            href="/#pricing"
            className="text-[14px] font-medium text-[var(--msp-muted)] hover:text-[var(--msp-ink)] transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="text-[14px] font-medium text-[var(--msp-muted)] hover:text-[var(--msp-ink)] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right: Actions + Mobile toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://app.wyrefy.io/login"
            className="hidden min-[1081px]:inline-flex msp-btn-ghost !py-2 !px-4 text-[13.5px]"
          >
            Log in
          </a>
          <a
            href="https://app.wyrefy.io/signup"
            className="hidden min-[721px]:inline-flex msp-btn-primary !py-2 !px-4 text-[13.5px]"
          >
            Start free
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="min-[1081px]:hidden w-10 h-10 rounded-full border border-[var(--msp-rule)] bg-[var(--msp-card)] flex items-center justify-center text-[var(--msp-ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down sheet (≤1080px) */}
      {mobileOpen && (
        <div className="min-[1081px]:hidden bg-[var(--msp-paper)] border-b border-[var(--msp-rule)] px-5 py-5 shadow-lg">
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--msp-muted)] px-2 pt-1">
              Product
            </div>
            {FEATURES_DATA.slice(0, 4).map((feat) => (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-[14.5px] font-medium text-[var(--msp-ink)] hover:bg-[var(--msp-soft)]"
              >
                {feat.title}
              </Link>
            ))}
            <div className="h-px bg-[var(--msp-rule)] my-2" />
            <Link
              href="/#security"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-[14.5px] font-medium text-[var(--msp-ink)] hover:bg-[var(--msp-soft)]"
            >
              Security
            </Link>
            <Link
              href="/#customers"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-[14.5px] font-medium text-[var(--msp-ink)] hover:bg-[var(--msp-soft)]"
            >
              Customers
            </Link>
            <Link
              href="/#pricing"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-[14.5px] font-medium text-[var(--msp-ink)] hover:bg-[var(--msp-soft)]"
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-[14.5px] font-medium text-[var(--msp-ink)] hover:bg-[var(--msp-soft)]"
            >
              Contact
            </Link>
            <div className="flex items-center gap-2.5 pt-3">
              <a
                href="https://app.wyrefy.io/login"
                className="flex-1 msp-btn-ghost text-center"
              >
                Log in
              </a>
              <a
                href="https://app.wyrefy.io/signup"
                className="flex-1 msp-btn-primary text-center"
              >
                Start free
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
