"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Cloud,
  BrainCircuit,
  CheckCircle2,
  Plug,
  Rocket,
} from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  m as motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { FEATURES_DATA, type FeatureDetail } from "../data/featuresData";

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  "cloud-sandbox": <Cloud className="w-5 h-5" strokeWidth={1.75} />,
  "ai-development": <BrainCircuit className="w-5 h-5" strokeWidth={1.75} />,
  "build-validate": <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />,
  "app-integration": <Plug className="w-5 h-5" strokeWidth={1.75} />,
  deployment: <Rocket className="w-5 h-5" strokeWidth={1.75} />,
};

function FeatureCardContent({ feat }: { feat: FeatureDetail }) {
  return (
    <Link
      href={`/features/${feat.slug}`}
      className="flex flex-col h-full space-y-3.5 group cursor-pointer p-3 -m-3 rounded-2xl hover:bg-blue-50/40 transition-all duration-200"
    >
      <div className="w-10 h-10 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-800 flex items-center justify-center transition-all duration-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 shadow-2xs">
        {FEATURE_ICONS[feat.slug] || <Cloud className="w-5 h-5" strokeWidth={1.75} />}
      </div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
        {feat.title}
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal flex-1">
        {feat.shortDescription}
      </p>

      {/* Text Button clearly indicating navigation to feature page */}
      <div className="pt-2 mt-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 group-hover:text-black transition-colors">
        <span>{feat.actionText}</span>
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [maxScrollX, setMaxScrollX] = useState(0);

  useEffect(() => {
    const updateBounds = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxScrollX(Math.max(0, overflow));
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 0.06, 0.94, 1],
    [0, 0, -maxScrollX, -maxScrollX]
  );

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="features"
        ref={sectionRef}
        className="relative w-full bg-white text-slate-900 overflow-x-clip py-20 md:py-0 md:h-[360vh]"
      >
        {/* Sticky pinned viewport on desktop/tablet; normal flow on mobile */}
        <div className="md:sticky md:top-0 md:h-screen md:flex md:items-center md:pt-16 w-full md:overflow-hidden">
          {/* Subtle atmospheric ambient glow matching project theme */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-r from-blue-100/30 via-purple-100/20 to-amber-100/30 blur-[130px] rounded-full pointer-events-none" />

          <div className="w-full pl-6 sm:pl-8 md:pl-12 lg:pl-[max(4rem,calc((100vw-1360px)/2+4rem))] pr-6 sm:pr-8 md:pr-0 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* ── Left Side: Fixed Feature Section Heading ── */}
              <div className="md:col-span-5 space-y-3 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
                  WYREFY FEATURES
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-serif text-slate-900 tracking-tight leading-[1.14]">
                  Everything you need to <br className="hidden sm:inline" />
                  create with <span className="text-blue-600">Wyrefy AI</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal pt-1 max-w-xl">
                  Explore autonomous workspace capabilities designed to plan, develop, test, and deploy applications at lightspeed.
                </p>
              </div>

              {/* ── Right Side: Horizontally Arranged & Scroll-Driven Cards (md+) ── */}
              <div className="hidden md:block md:col-span-7 min-w-0">
                <div
                  ref={viewportRef}
                  className="w-full overflow-hidden -my-4"
                >
                  <motion.div
                    ref={trackRef}
                    style={prefersReducedMotion ? undefined : { x }}
                    className={`flex flex-row items-stretch gap-8 lg:gap-12 py-4 pl-3 pr-12 lg:pr-16 w-max will-change-transform ${
                      prefersReducedMotion ? "overflow-x-auto max-w-full" : ""
                    }`}
                  >
                    {FEATURES_DATA.map((feat) => (
                      <div
                        key={feat.slug}
                        className="w-[300px] lg:w-[340px] shrink-0"
                      >
                        <FeatureCardContent feat={feat} />
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* ── Mobile: Horizontal Scroll Row (< md) ── */}
              <div className="flex flex-row gap-8 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory md:hidden">
                {FEATURES_DATA.map((feat) => (
                  <div
                    key={feat.slug}
                    className="w-[280px] sm:w-[310px] shrink-0 snap-start"
                  >
                    <FeatureCardContent feat={feat} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
