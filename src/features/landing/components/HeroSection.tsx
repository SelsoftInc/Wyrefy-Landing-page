"use client";

import { useEffect, useRef } from "react";

const HERO_VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

export function HeroSection({
  onAction,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (mediaQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Autoplay may be blocked by browser policy; keep silent.
        });
      }
    };

    syncPlayback();
    mediaQuery.addEventListener("change", syncPlayback);
    return () => mediaQuery.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <section
      aria-label="Wyrefy Hero"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#040b18] flex flex-col items-center justify-center"
      style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 pb-24 max-w-7xl mx-auto">
        <h1
          className="text-5xl/[0.95] sm:text-7xl/[0.95] md:text-8xl/[0.95] tracking-[-2.46px] max-w-6xl font-normal text-white animate-fade-rise"
          style={{
            fontFamily: "var(--font-display), 'Instrument Serif', serif",
          }}
        >
          Imagine{" "}
          <span className="text-sky-200/80">without limits.</span> Create{" "}
          <span className="text-sky-200/80">without boundaries.</span>
        </h1>

        <p className="text-sky-100/85 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          Turn simple thoughts into real applications with intelligent tools
          that help you plan, build, refine, and launch.
        </p>

        <button
          type="button"
          onClick={onAction}
          className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-white mt-12 cursor-pointer transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040b18] animate-fade-rise-delay-2"
        >
          Start building
        </button>
      </div>
    </section>
  );
}
