"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m as motion } from "motion/react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Feature", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <LazyMotion features={domAnimation}>
      <header className="sticky top-0 left-0 right-0 z-50 w-full select-none bg-white/80 backdrop-blur-md border-b border-slate-100/80 transition-all shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
        <nav className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-between">
          {/* Left Brand: Wyrefy logo + Brand Name */}
          <div className="flex items-center gap-3">
            <Link 
              href="/"
              className="inline-flex items-center gap-2.5 transition-transform hover:scale-[1.02]"
            >
              <div className="w-7 h-7 flex items-center justify-center">
                <Image 
                  src="/black_wyrefy_logo.png" 
                  alt="Wyrefy" 
                  width={32} 
                  height={32} 
                  className="w-full h-full object-contain" 
                  priority
                  unoptimized
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Wyrefy
              </span>
            </Link>
          </div>

          {/* Middle Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="https://app.wyrefy.io/login"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="https://app.wyrefy.io/signup"
              className="px-4 py-2 rounded-xl text-sm font-medium border border-slate-300/80 text-slate-800 hover:bg-slate-50 transition-all shadow-sm"
            >
              Get demo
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
              <div className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-slate-800 hover:text-slate-900"
                  >
                    {item.label}
                  </Link>
                ))}
                
                <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
                  <Link
                    href="https://app.wyrefy.io/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-slate-700"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="https://app.wyrefy.io/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white"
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
