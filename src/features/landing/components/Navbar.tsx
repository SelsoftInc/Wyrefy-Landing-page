"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m as motion } from "motion/react";
import { FEATURES_DATA } from "../data/featuresData";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features", hasDropdown: true },
  { label: "How it works", href: "/#use-cases" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFeaturesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showGlass = !isHome || isScrolled || isMobileMenuOpen;

  return (
    <LazyMotion features={domAnimation}>
      <header
        className={`${
          isHome ? "fixed" : "sticky"
        } top-0 left-0 right-0 z-50 w-full select-none pt-3.5 px-4 sm:px-6 lg:px-8 pointer-events-none`}
      >
        <nav
          className={`pointer-events-auto max-w-5xl mx-auto rounded-full pl-4 sm:pl-5 pr-2 py-2 flex items-center justify-between gap-4 transition-all duration-300 ${
            showGlass
              ? "bg-white/75 backdrop-blur-xl border border-white/70 shadow-[0_8px_32px_rgba(15,23,42,0.08)]"
              : "bg-white/30 backdrop-blur-md border border-white/45 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
          }`}
        >
          {/* Left: Logo + Brand Name */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 shrink-0 transition-transform hover:scale-[1.02]"
          >
            <div className="w-7 h-7 flex items-center justify-center">
              <Image
                src="/black_wyrefy_logo.png"
                alt="Wyrefy"
                width={28}
                height={28}
                className="w-full h-full object-contain"
                priority
                unoptimized
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Wyrefy
            </span>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center justify-center gap-6 lg:gap-7">
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsFeaturesOpen(true)}
                  onMouseLeave={() => setIsFeaturesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsFeaturesOpen((prev) => !prev)}
                    aria-expanded={isFeaturesOpen}
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-800 hover:text-slate-950 transition-colors py-1.5 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isFeaturesOpen ? "rotate-180 text-slate-950" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isFeaturesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-64 z-50"
                      >
                        <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-2 flex flex-col gap-0.5">
                          <Link
                            href="/#features"
                            onClick={() => setIsFeaturesOpen(false)}
                            className="px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-blue-600 hover:bg-blue-50/70 transition-colors"
                          >
                            All Features Overview →
                          </Link>
                          <div className="h-px bg-slate-100 my-1" />
                          {FEATURES_DATA.map((feat) => (
                            <Link
                              key={feat.slug}
                              href={`/features/${feat.slug}`}
                              onClick={() => setIsFeaturesOpen(false)}
                              className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                            >
                              {feat.title}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-slate-800 hover:text-slate-950 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Right: Sign in Link + Dark Pill CTA */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <Link
              href="https://app.wyrefy.io/login"
              className="text-sm font-medium text-slate-800 hover:text-slate-950 transition-colors whitespace-nowrap"
            >
              Sign in
            </Link>
            <Link
              href="https://app.wyrefy.io/signup"
              className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-600 hover:to-blue-700 transition-all shadow-[0_6px_18px_rgba(14,165,233,0.28)] hover:shadow-[0_8px_24px_rgba(14,165,233,0.42)] whitespace-nowrap"
            >
              Get demo
            </Link>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="flex md:hidden pr-1">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full text-slate-800 hover:text-slate-950 hover:bg-white/40 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 px-6 py-5 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col gap-3.5">
                {NAV_ITEMS.map((item) =>
                  item.hasDropdown ? (
                    <div key={item.label} className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => setIsMobileFeaturesOpen((prev) => !prev)}
                        className="flex items-center justify-between text-base font-medium text-slate-800 hover:text-slate-900"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isMobileFeaturesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isMobileFeaturesOpen && (
                        <div className="pl-3 flex flex-col gap-2 border-l border-slate-200">
                          <Link
                            href="/#features"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-sm font-semibold text-blue-600"
                          >
                            All Features
                          </Link>
                          {FEATURES_DATA.map((feat) => (
                            <Link
                              key={feat.slug}
                              href={`/features/${feat.slug}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="text-sm text-slate-600 hover:text-slate-900"
                            >
                              {feat.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base font-medium text-slate-800 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  )
                )}

                <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                  <Link
                    href="https://app.wyrefy.io/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-lg text-sm font-medium border border-slate-200 text-slate-800"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="https://app.wyrefy.io/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white"
                  >
                    Get demo
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
