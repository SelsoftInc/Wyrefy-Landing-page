"use client";

import React from "react";
import Link from "next/link";
import {
  Cloud,
  BrainCircuit,
  CheckCircle2,
  GitPullRequest,
  Workflow,
  Rocket,
} from "lucide-react";
import { FEATURES_DATA } from "../data/featuresData";

export function FeaturesSection() {
  const featureIcons: Record<string, React.ReactNode> = {
    "cloud-sandbox": <Cloud className="w-5 h-5" strokeWidth={1.75} />,
    "ai-development": <BrainCircuit className="w-5 h-5" strokeWidth={1.75} />,
    "build-validate": <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />,
    "github-gitlab": <GitPullRequest className="w-5 h-5" strokeWidth={1.75} />,
    "jira-ai-automation": <Workflow className="w-5 h-5" strokeWidth={1.75} />,
    deployment: <Rocket className="w-5 h-5" strokeWidth={1.75} />,
  };

  const topRowFeatures = FEATURES_DATA.slice(0, 3);
  const bottomRowFeatures = FEATURES_DATA.slice(3, 6);

  return (
    <section
      id="features"
      className="relative w-full py-20 lg:py-28 bg-white text-slate-900 overflow-hidden"
    >
      {/* Subtle atmospheric ambient glow matching project theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-r from-blue-100/30 via-purple-100/20 to-amber-100/30 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10">
        {/* ── Top Header matching Feature Details typography ── */}
        <div className="space-y-3 mb-14 lg:mb-18 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            WYREFY FEATURES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-serif text-slate-900 tracking-tight leading-[1.14]">
            Everything you need to <br className="hidden sm:inline" />
            create with Wyrefy AI
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal pt-1 max-w-xl">
            Explore autonomous workspace capabilities designed to plan, develop, test, and deploy applications at lightspeed.
          </p>
        </div>

        {/* ── 6 Features Layout: 3 Columns x 2 Rows with Middle Divider ── */}
        <div className="w-full">
          {/* Row 1 (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {topRowFeatures.map((feat) => (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                className="flex flex-col space-y-3.5 group cursor-pointer p-3 -m-3 rounded-2xl hover:bg-slate-50/80 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-800 flex items-center justify-center transition-all duration-200 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 shadow-2xs">
                  {featureIcons[feat.slug] || <Cloud className="w-5 h-5" strokeWidth={1.75} />}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal flex-1">
                  {feat.shortDescription}
                </p>

                {/* Text Button clearly indicating navigation to feature page */}
                <div className="pt-2 mt-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-700 group-hover:text-teal-900 transition-colors">
                  <span>{feat.actionText}</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* ── Center Divider Line with Diamond Intersections ── */}
          <div className="relative my-10 lg:my-14 hidden md:block">
            <div className="w-full h-[1px] bg-slate-200/90" />
            {/* Diamond node at 1/3 grid boundary */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border border-slate-300 bg-white" />
            {/* Diamond node at 2/3 grid boundary */}
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border border-slate-300 bg-white" />
          </div>
          <div className="w-full h-[1px] bg-slate-200/90 my-8 md:hidden" />

          {/* Row 2 (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {bottomRowFeatures.map((feat) => (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                className="flex flex-col space-y-3.5 group cursor-pointer p-3 -m-3 rounded-2xl hover:bg-slate-50/80 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-800 flex items-center justify-center transition-all duration-200 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 shadow-2xs">
                  {featureIcons[feat.slug] || <Cloud className="w-5 h-5" strokeWidth={1.75} />}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal flex-1">
                  {feat.shortDescription}
                </p>

                {/* Text Button clearly indicating navigation to feature page */}
                <div className="pt-2 mt-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-700 group-hover:text-teal-900 transition-colors">
                  <span>{feat.actionText}</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
