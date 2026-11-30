"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { InfiniteCanvasStage } from "./hero-world/InfiniteCanvasStage";
import { HeroFallback } from "./hero-world/HeroFallback";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({
  onAction,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const triggerRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const progressRef = useRef(0);
  const hasResetScrollRef = useRef(false);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [useFallback, setUseFallback] = useState(false);

  // Keep GSAP ScrollTrigger synchronized with Lenis smooth scroll
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (hasResetScrollRef.current || window.location.hash) return;
    hasResetScrollRef.current = true;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
    progressRef.current = 0;
  }, [lenis]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const id = window.requestAnimationFrame(() => setUseFallback(true));
      return () => window.cancelAnimationFrame(id);
    }

    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const onPointerMove = (e: PointerEvent) => {
      pointerTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize, { passive: true });

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: () =>
          `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 3.2 : 4.2))}`,
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setProgress(self.progress);
        },
      });
      scrollTriggerRef.current = st;
    }, triggerEl);

    let rafId = 0;
    const dampPointer = () => {
      const dx = pointerTargetRef.current.x - pointerCurrentRef.current.x;
      const dy = pointerTargetRef.current.y - pointerCurrentRef.current.y;
      if (Math.abs(dx) > 0.003 || Math.abs(dy) > 0.003) {
        pointerCurrentRef.current.x += dx * 0.08;
        pointerCurrentRef.current.y += dy * 0.08;
        setPointer({
          x: pointerCurrentRef.current.x,
          y: pointerCurrentRef.current.y,
        });
      }
      rafId = window.requestAnimationFrame(dampPointer);
    };
    rafId = window.requestAnimationFrame(dampPointer);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  if (useFallback) {
    return <HeroFallback onAction={onAction} />;
  }

  return (
    <section
      ref={triggerRef}
      aria-label="Wyrefy Infinite Canvas"
      style={{
        background:
          "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.82) 0%, rgba(236, 244, 255, 0.5) 36%, rgba(255, 255, 255, 0) 68%), linear-gradient(180deg, #86b0ff 0%, #abc8ff 26%, #d5e5ff 56%, #f4f8ff 82%, #ffffff 100%)",
      }}
      className="relative w-full h-[100svh] overflow-hidden bg-white"
    >
      <InfiniteCanvasStage
        progress={progress}
        pointer={pointer}
        onAction={onAction}
      />
    </section>
  );
}
