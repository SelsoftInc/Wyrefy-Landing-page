"use client";

import React from "react";
import Link from "next/link";
import {
  Cloud,
  BrainCircuit,
  CheckCircle2,
  Plug,
  Rocket,
} from "lucide-react";
import { FEATURES_DATA, type FeatureDetail } from "../data/featuresData";

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  "cloud-sandbox": <Cloud className="w-4 h-4" strokeWidth={1.75} />,
  "ai-development": <BrainCircuit className="w-4 h-4" strokeWidth={1.75} />,
  "build-validate": <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />,
  "app-integration": <Plug className="w-4 h-4" strokeWidth={1.75} />,
  deployment: <Rocket className="w-4 h-4" strokeWidth={1.75} />,
};

function FeatureGridCard({ feat }: { feat: FeatureDetail }) {
  return (
    <Link
      href={`/features/${feat.slug}`}
      className="group flex flex-col justify-between p-6 sm:p-8 lg:p-10 bg-white hover:bg-slate-50/70 transition-colors duration-200"
    >
      <div>
        {/* Small blue square icon badge */}
        <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center transition-colors duration-200 group-hover:bg-blue-700">
          {FEATURE_ICONS[feat.slug] || <Cloud className="w-4 h-4" strokeWidth={1.75} />}
        </div>

        {/* Title */}
        <h3 className="mt-5 mb-4 text-lg sm:text-xl font-semibold text-slate-900 tracking-tight">
          {feat.title}
        </h3>

        {/* Thin divider under title */}
        <div className="h-px w-full bg-slate-200 mb-5" />

        {/* Lead description */}
        <p className="text-sm font-medium text-slate-900 leading-relaxed mb-3">
          {feat.shortDescription}
        </p>

        {/* Secondary detail */}
        <p className="text-sm text-slate-600 leading-relaxed font-normal mb-8">
          {feat.simpleExplanation}
        </p>
      </div>

      {/* Outlined rectangular action button */}
      <div className="mt-auto">
        <span className="inline-flex items-center justify-between min-w-[200px] px-4 py-2.5 rounded-md border border-slate-200 bg-white text-xs sm:text-sm font-medium text-blue-600 group-hover:text-black group-hover:border-slate-300 transition-colors">
          <span>{feat.actionText}</span>
          <span className="ml-4 text-[11px] transition-transform duration-200 group-hover:translate-x-0.5">
            ▸
          </span>
        </span>
      </div>
    </Link>
  );
}

export function FeaturesSection() {
  const topRowFeatures = FEATURES_DATA.slice(0, 3);
  const bottomRowFeatures = FEATURES_DATA.slice(3, 5);

  return (
    <section
      id="features"
      className="relative w-full py-20 lg:py-28 bg-white text-slate-900 overflow-hidden"
    >
      {/* Subtle atmospheric ambient glow matching project theme */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-r from-blue-100/30 via-purple-100/20 to-amber-100/30 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10">
        {/* ── Top Header ── */}
        <div className="space-y-3 mb-12 lg:mb-14 max-w-2xl">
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

        {/* ── Hairline-Divided Feature Grid ── */}
        <div className="border-t border-b border-slate-200">
          {/* Row 1: 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {topRowFeatures.map((feat) => (
              <FeatureGridCard key={feat.slug} feat={feat} />
            ))}
          </div>

          {/* Row 2: 2 Columns */}
          {bottomRowFeatures.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-slate-200">
              {bottomRowFeatures.map((feat) => (
                <FeatureGridCard key={feat.slug} feat={feat} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
