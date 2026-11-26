"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LogIn, CircleUserRound } from "lucide-react";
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
        } top-0 left-0 right-0 z-50 w-full select-none transition-all duration-300 ${
          showGlass
            ? "bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
            : "bg-transparent border-b border-transparent shadow-none"
        }`}
      >
        <nav className="max-w-[1360px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 h-[72px] flex items-center justify-between gap-6">
          {/* Left: Rounded-Square Brand Icon Badge */}
          <Link
            href="/"
            aria-label="Wyrefy Home"
            className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center shrink-0 shadow-sm transition-transform hover:scale-[1.04]"
          >
            <Image
              src="/white_wyrefy_logo.png"
              alt="Wyrefy"
              width={24}
              height={24}
              className="w-5 h-5 object-contain"
              priority
              unoptimized
            />
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center justify-center gap-7 lg:gap-9">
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
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 cursor-pointer ${
                      showGlass
                        ? "text-slate-700 hover:text-slate-950"
                        : "text-slate-900 hover:text-slate-950"
                    }`}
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
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-64 z-50"
                      >
                        <div className="rounded-xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 p-2 flex flex-col gap-0.5">
                          <Link
                            href="/#features"
                            onClick={() => setIsFeaturesOpen(false)}
                            className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-blue-600 hover:bg-blue-50/70 transition-colors"
                          >
                            All Features Overview →
                          </Link>
                          <div className="h-px bg-slate-100 my-1" />
                          {FEATURES_DATA.map((feat) => (
                            <Link
                              key={feat.slug}
                              href={`/features/${feat.slug}`}
                              onClick={() => setIsFeaturesOpen(false)}
                              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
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
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    showGlass
                      ? "text-slate-700 hover:text-slate-950"
                      : "text-slate-900 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Right: Compact Icon Action Buttons */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              href="https://app.wyrefy.io/login"
              aria-label="Sign in"
              title="Sign in"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                showGlass
                  ? "border-slate-300/80 bg-white/50 text-slate-800 hover:bg-white hover:border-slate-400"
                  : "border-slate-900/20 bg-white/25 text-slate-900 hover:bg-white/45"
              }`}
            >
              <LogIn className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </Link>
            <Link
              href="https://app.wyrefy.io/signup"
              aria-label="Get started"
              title="Get started"
              className="w-10 h-10 rounded-xl bg-white text-slate-900 border border-white/80 shadow-xs hover:bg-slate-50 flex items-center justify-center transition-all"
            >
              <CircleUserRound className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </Link>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
              className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-5 shadow-lg overflow-hidden"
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
