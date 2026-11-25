"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { FeatureDetail, FEATURES_DATA } from "../data/featuresData";
import { EmptyApplicationUI } from "@/src/components/ui/empty-application-ui";
import { LazyMotion, domAnimation, m as motion, Variants } from "motion/react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -12, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const previewVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const capabilityVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.28 + i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const otherFeatureCardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: 0.42 + i * 0.09,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function FeatureDetailView({ feature }: { feature: FeatureDetail }) {
  const otherFeatures = FEATURES_DATA.filter((f) => f.slug !== feature.slug).slice(
    0,
    3
  );

  const capabilityIcons = [
    <ShieldCheck key="1" className="w-5 h-5 text-slate-700" />,
    <CheckCircle2 key="2" className="w-5 h-5 text-slate-700" />,
    <Sparkles key="3" className="w-5 h-5 text-slate-700" />,
    <Lock key="4" className="w-5 h-5 text-slate-700" />,
  ];

  return (
    <LazyMotion features={domAnimation}>
      <motion.div
        key={feature.slug}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full bg-white overflow-hidden"
      >
        {/* ── Outer Container with Balanced Spacing from All Sides ── */}
        <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-8 lg:py-12 bg-white">
          {/* ── Two-Column Layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
            {/* ══════════════════════════════════════════════════════
                LEFT COLUMN: Headline + Description + Actions
               ══════════════════════════════════════════════════════ */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:min-h-[540px]">
              {/* Top Section: Badge & Display Headline */}
              <div className="space-y-3">
                <motion.div variants={badgeVariants}>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100/80">
                    {feature.badge}
                  </span>
                </motion.div>
                <motion.h1
                  variants={fadeUpVariants}
                  className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-serif text-slate-900 tracking-tight leading-[1.14]"
                >
                  {feature.headline || feature.title}
                </motion.h1>
              </div>

              {/* Bottom Section: Description & Outline Action Buttons */}
              <div className="space-y-5 pt-4 lg:pt-0">
                <motion.p
                  variants={fadeUpVariants}
                  className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-lg"
                >
                  {feature.simpleExplanation}
                </motion.p>

                {/* Outline Action Buttons */}
                <motion.div
                  variants={fadeUpVariants}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  <motion.a
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="https://app.wyrefy.io/signup"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors inline-flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <span>Launch in Wyrefy</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </motion.a>

                  <motion.div
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="/contact"
                      className="px-4 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors inline-flex items-center gap-2 shadow-2xs cursor-pointer"
                    >
                      <span>Talk to Engineering</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* ══════════════════════════════════════════════════════
                RIGHT COLUMN: UI Element + 2x2 Capabilities Grid
               ══════════════════════════════════════════════════════ */}
            <div className="lg:col-span-7 flex flex-col space-y-8">
              {/* Top: UI Element placed in the upper right with entrance transition */}
              <motion.div
                variants={previewVariants}
                className="w-full h-[320px] sm:h-[360px] lg:h-[380px] rounded-xl overflow-hidden shadow-lg shadow-slate-900/[0.04] border border-slate-100"
              >
                <EmptyApplicationUI
                  title={feature.title}
                  badge={feature.badge}
                  subtitle={feature.subtitle}
                  isActive={true}
                  isCloudSandbox={feature.uiConfig.isCloudSandbox}
                  isTechFreedom={feature.uiConfig.isTechFreedom}
                  isAiDev={feature.uiConfig.isAiDev}
                  isBuildValidate={feature.uiConfig.isBuildValidate}
                  isGithubGitlab={feature.uiConfig.isGithubGitlab}
                  isJiraAutomation={feature.uiConfig.isJiraAutomation}
                />
              </motion.div>

              {/* Bottom: 2x2 Capabilities Grid with Staggered Entrance Transitions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-1">
                {feature.benefits.slice(0, 4).map((b, idx) => (
                  <motion.div
                    key={b.title}
                    custom={idx}
                    variants={capabilityVariants}
                    className="border-t border-slate-200/90 pt-4 flex flex-col space-y-1.5 group"
                  >
                    <div className="mb-1 transition-transform duration-200 group-hover:scale-110 group-hover:text-blue-600 origin-left">
                      {capabilityIcons[idx % capabilityIcons.length]}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-blue-900 transition-colors">
                      {b.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {b.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Bottom Section: Explore Other Features with Staggered Transitions ── */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-16 pt-10 border-t border-slate-100 space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Next-Gen Features
                </span>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  Explore Other Capabilities
                </h3>
              </div>
              <Link
                href="/#features"
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 group"
              >
                <span>View all features</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherFeatures.map((f, idx) => (
                <motion.div
                  key={f.slug}
                  custom={idx}
                  variants={otherFeatureCardVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="h-full"
                >
                  <Link
                    href={`/features/${f.slug}`}
                    className="p-5 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between group cursor-pointer h-full"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                        {f.badge}
                      </span>
                      <h4 className="text-base font-semibold text-slate-900 mt-1 group-hover:text-blue-600 transition-colors">
                        {f.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed font-normal">
                        {f.shortDescription}
                      </p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                      <span>{f.actionText}</span>
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </LazyMotion>
  );
}
