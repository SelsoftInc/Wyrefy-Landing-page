"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { EmptyApplicationUI } from "@/src/components/ui/empty-application-ui";

export function HeroSection({
  onAction,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  return (
    <section
      aria-label="Wyrefy Hero"
      className="relative w-full bg-white text-slate-950 pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-24"
      style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        {/* Centered Hero Copy */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-950">
            Build with <span className="text-blue-600">Wyrefy.</span>
          </h1>

          <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-500 max-w-2xl mx-auto">
            From idea to deployment, everything you need to create, test, and
            launch applications with Wyrefy.
          </p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_18px_rgba(14,165,233,0.28)] transition-all hover:from-sky-600 hover:to-blue-700 hover:shadow-[0_8px_24px_rgba(14,165,233,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
            >
              <span>Start building</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* UI Showcase Stage — Light Sky & Architectural Grid Backdrop */}
        <div
          className="relative mt-10 sm:mt-12 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 bg-[#eef5ff] p-2.5 sm:p-4 lg:p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)]"
        >
          {/* Light Atmospheric Studio Background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 14% 16%, rgba(147, 197, 253, 0.55), transparent 68%), radial-gradient(ellipse 58% 52% at 86% 18%, rgba(186, 230, 253, 0.6), transparent 66%), radial-gradient(ellipse 64% 54% at 52% 94%, rgba(199, 210, 254, 0.5), transparent 70%), linear-gradient(145deg, #f5f9ff 0%, #eaf2ff 50%, #f0f7ff 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse 85% 85% at 50% 50%, black 45%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 85% at 50% 50%, black 45%, transparent 100%)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

          {/* Existing Wyrefy UI Screen Element */}
          <div className="relative z-10 w-full min-h-[600px] sm:h-[680px] lg:h-[740px]">
            <EmptyApplicationUI
              title="Wyrefy AI Workspace"
              badge="AI Workspace"
              subtitle="From idea to deployment — plan, generate, test, and launch live applications."
              icon={Sparkles}
              isActive={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
