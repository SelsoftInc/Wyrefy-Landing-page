"use client";

import React, { useEffect, useRef } from "react";
import { useMotionValue } from "framer-motion";
import PerspectiveTunnelHero from "@/src/components/ui/perspective-tunnel-hero";

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function HeroSection({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onAction,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const stageHeight = Math.max(1, window.innerHeight);
      const maxScroll = Math.max(1, rect.height - stageHeight);
      const scrolled = Math.max(0, -rect.top);

      progress.set(clamp01(scrolled / maxScroll));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [progress]);

  return (
    <section ref={sectionRef} className="relative w-full h-[300vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <PerspectiveTunnelHero
          progress={progress}
          eyebrow="Wyrefy"
          titleLine1="Turn Ideas Into"
          titleLine2="Production-Ready Software."
          subtitle="Bring your ideas to life with everything you need to plan, build, test, and deploy."
          className="h-full"
        />
      </div>
    </section>
  );
}
