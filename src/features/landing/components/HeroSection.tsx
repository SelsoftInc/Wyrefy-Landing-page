"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Mic, Plus } from "lucide-react";

interface HeroSectionProps {
  onAction: () => void;
  startTyping?: boolean;
}

type CategoryKey = "App" | "Dashboard" | "Website" | "Mobile App";

const CATEGORIES: CategoryKey[] = [
  "App",
  "Dashboard",
  "Website",
  "Mobile App",
];

const CATEGORY_PROMPTS: Record<CategoryKey, string[]> = {
  App: [
    "Turn our Figma product spec into a full-stack web app with auth, database, and live preview...",
    "Build a customer portal with role-based access, Stripe billing, and automated tests...",
  ],
  Dashboard: [
    "Create an analytics dashboard with real-time charts, team workspaces, and custom reports...",
    "Build an admin dashboard connected to our API with filtering, exports, and dark mode...",
  ],
  Website: [
    "Convert our Figma landing page into a fast, SEO-ready Next.js website...",
    "Build a marketing website with interactive product sections, pricing, and CMS support...",
  ],
  "Mobile App": [
    "Create a cross-platform mobile app with biometric login, instant sync, and push alerts...",
    "Turn our Figma mobile screens into a responsive React Native app ready for testing...",
  ],
};

const CATEGORY_CARDS: Record<CategoryKey, { src: string; alt: string }[]> = {
  App: [
    { src: "/hero-cards/app-1.jpg", alt: "Product roadmap web application UI" },
    { src: "/hero-cards/app-2.jpg", alt: "CRM customer workspace web application UI" },
  ],
  Dashboard: [
    { src: "/hero-cards/dashboard-1.jpg", alt: "SaaS revenue analytics dashboard UI" },
    { src: "/hero-cards/dashboard-2.jpg", alt: "Operations monitoring dashboard UI" },
    { src: "/hero-cards/dashboard-3.jpg", alt: "Financial and engagement admin dashboard UI" },
  ],
  Website: [
    { src: "/hero-cards/website-1.jpg", alt: "Tech startup landing page website UI" },
    { src: "/hero-cards/website-2.jpg", alt: "Editorial e-commerce website UI" },
    { src: "/hero-cards/website-3.jpg", alt: "SaaS pricing and portfolio website UI" },
  ],
  "Mobile App": [
    { src: "/hero-cards/mobile-1.jpg", alt: "Fintech mobile banking app UI" },
    { src: "/hero-cards/mobile-2.jpg", alt: "Fitness tracking mobile app UI" },
    { src: "/hero-cards/mobile-3.jpg", alt: "Team messaging and productivity mobile app UI" },
  ],
};

const BUILD_MODES = ["Build", "Plan", "Validate", "Deploy"] as const;
type BuildMode = (typeof BUILD_MODES)[number];

export function HeroSection({
  onAction,
  startTyping = true,
}: HeroSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("App");
  const [promptIndex, setPromptIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [selectedMode, setSelectedMode] = useState<BuildMode>("Build");
  const [isModeOpen, setIsModeOpen] = useState(false);
  const [isAttachOpen, setIsAttachOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const modeRef = useRef<HTMLDivElement>(null);
  const attachRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modeRef.current && !modeRef.current.contains(event.target as Node)) {
        setIsModeOpen(false);
      }
      if (
        attachRef.current &&
        !attachRef.current.contains(event.target as Node)
      ) {
        setIsAttachOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-typing animation across category prompts
  useEffect(() => {
    if (!startTyping || isUserTyping) return;

    const prompts = CATEGORY_PROMPTS[activeCategory];
    const currentPrompt = prompts[promptIndex % prompts.length];

    if (!isDeleting && displayText.length === currentPrompt.length) {
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && displayText.length === 0) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setPromptIndex((prev) => (prev + 1) % prompts.length);
      }, 280);
      return () => clearTimeout(nextTimer);
    }

    const delay = isDeleting ? 14 : displayText.length === 0 ? 320 : 28;

    const timer = setTimeout(() => {
      const nextLen = displayText.length + (isDeleting ? -1 : 1);
      setDisplayText(currentPrompt.slice(0, nextLen));
    }, delay);

    return () => clearTimeout(timer);
  }, [
    activeCategory,
    displayText,
    isDeleting,
    isUserTyping,
    promptIndex,
    startTyping,
  ]);

  const handleCategorySelect = (category: CategoryKey) => {
    setActiveCategory(category);
    setPromptIndex(0);
    setIsDeleting(false);
    setIsUserTyping(false);
    setDisplayText("");
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onAction();
    }, 150);
  };

  return (
    <section className="relative w-full min-h-[100svh] flex flex-col items-center justify-center pt-28 pb-10 overflow-hidden bg-gradient-to-b from-[#DCEAFF] via-[#EAF2FF] to-[#F7FAFF] text-[#111216]">
      {/* Soft radial blue atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,rgba(59,130,246,0.14),transparent_70%)]"
      />

      {/* Subtle paper-grain texture matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Main Hero Headline */}
        <h1 className="text-[clamp(2.15rem,5vw,4.1rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#111216] max-w-4xl">
          From Idea to Application.
        </h1>

        {/* Subheadline */}
        <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.55] text-[#3F4046] font-normal max-w-[560px]">
          Bring your vision to life with Wyrefy to design, develop, test, and
          launch web and mobile applications.
        </p>

        {/* Central Prompt Input Card */}
        <form
          onSubmit={handleSubmit}
          className="mt-9 sm:mt-10 w-full max-w-[580px] bg-white rounded-[16px] sm:rounded-[18px] border border-black/[0.06] shadow-[0_6px_30px_rgba(17,18,22,0.045)] px-4 sm:px-5 pt-3.5 pb-2.5 text-left transition-shadow focus-within:shadow-[0_10px_36px_rgba(17,18,22,0.08)]"
        >
          {/* Typing / Prompt Area */}
          <div className="relative min-h-[50px] sm:min-h-[56px]">
            <textarea
              ref={textareaRef}
              rows={2}
              value={displayText}
              onChange={(e) => {
                setIsUserTyping(true);
                setDisplayText(e.target.value);
              }}
              onFocus={() => setIsUserTyping(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Describe what you want to build..."
              aria-label="Describe what you want to build with Wyrefy"
              className="w-full resize-none bg-transparent text-[14px] sm:text-[15px] leading-[1.55] text-[#1D1E22] placeholder:text-[#8E9099] outline-none border-none select-text"
            />
          </div>

          {/* Bottom Action Toolbar */}
          <div className="mt-1.5 flex items-center justify-between gap-2">
            {/* Left: + Attach Context */}
            <div ref={attachRef} className="relative">
              <button
                type="button"
                onClick={() => setIsAttachOpen((prev) => !prev)}
                aria-label="Attach design or repository context"
                aria-expanded={isAttachOpen}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1D1E22] hover:bg-black/[0.045] transition-colors cursor-pointer"
              >
                <Plus className="w-[18px] h-[18px] stroke-[1.8]" />
              </button>

              {isAttachOpen && (
                <div className="absolute left-0 bottom-full mb-2 w-48 rounded-xl bg-white border border-black/[0.08] shadow-[0_12px_32px_rgba(17,18,22,0.1)] p-1.5 z-20">
                  {["Import Figma frame", "Link GitHub repo", "Sync Jira issue"].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setIsAttachOpen(false);
                          setIsUserTyping(true);
                          setDisplayText((prev) =>
                            prev ? `${prev} (${item})` : `${item}: `
                          );
                          textareaRef.current?.focus();
                        }}
                        className="w-full text-left px-3 py-1.5 rounded-lg text-[13px] text-[#27282E] hover:bg-[#F5F4F2] transition-colors cursor-pointer"
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Right: Mode Selector + Mic + Blue Submit Button */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Mode Dropdown */}
              <div ref={modeRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsModeOpen((prev) => !prev)}
                  aria-expanded={isModeOpen}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-[#1D1E22] hover:bg-black/[0.045] transition-colors cursor-pointer"
                >
                  <span>{selectedMode}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#4B4C54]" />
                </button>

                {isModeOpen && (
                  <div className="absolute right-0 bottom-full mb-2 w-32 rounded-xl bg-white border border-black/[0.08] shadow-[0_12px_32px_rgba(17,18,22,0.1)] p-1 z-20">
                    {BUILD_MODES.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setSelectedMode(mode);
                          setIsModeOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                          selectedMode === mode
                            ? "bg-[#F5F4F2] font-medium text-[#111216]"
                            : "text-[#4B4C54] hover:bg-[#F5F4F2]"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mic Button */}
              <button
                type="button"
                onClick={() => textareaRef.current?.focus()}
                aria-label="Voice prompt"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#1D1E22] hover:bg-black/[0.045] transition-colors cursor-pointer"
              >
                <Mic className="w-[17px] h-[17px] stroke-[1.8]" />
              </button>

              {/* Blue Square Submit Button */}
              <button
                type="submit"
                aria-label="Launch in Wyrefy"
                className={`w-9 h-9 rounded-[10px] bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all cursor-pointer shadow-[0_2px_10px_rgba(37,99,235,0.32)] ${
                  isSubmitting ? "scale-90" : "scale-100"
                }`}
              >
                <ArrowUpRight className="w-[18px] h-[18px] stroke-[2]" />
              </button>
            </div>
          </div>
        </form>

        {/* Bottom Category Selector */}
        <nav
          aria-label="Workspace categories"
          className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-[12.5px] sm:text-[13px]"
        >
          {CATEGORIES.map((category, idx) => {
            const isActive = category === activeCategory;
            return (
              <React.Fragment key={category}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[4px] h-[4px] rounded-[1px] bg-[#7C7E87]"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`transition-colors cursor-pointer ${
                    isActive
                      ? "font-medium text-[#111216]"
                      : "font-normal text-[#6C6E77] hover:text-[#111216]"
                  }`}
                >
                  {isActive ? `[${category}]` : category}
                </button>
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Moving Category Card Marquee */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-10 sm:mt-12 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <style>{`
          @keyframes hero-card-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .hero-marquee-track {
            display: flex;
            width: max-content;
            animation: hero-card-marquee 32s linear infinite;
          }
          .hero-marquee-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="hero-marquee-track gap-4 sm:gap-5 py-2">
          {[...Array(2)].map((_, trackIdx) => {
            const cards = CATEGORY_CARDS[activeCategory];
            return (
              <div
                key={trackIdx}
                className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5"
              >
                {Array.from({ length: 6 }).map((__, cardIdx) => {
                  const card = cards[cardIdx % cards.length];
                  return (
                    <div
                      key={`${activeCategory}-${trackIdx}-${cardIdx}`}
                      className="relative overflow-hidden w-[220px] sm:w-[260px] h-[132px] sm:h-[152px] rounded-2xl bg-white border border-blue-900/[0.08] shadow-[0_6px_24px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-1"
                    >
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 220px, 260px"
                        className="object-cover object-top"
                        unoptimized
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
