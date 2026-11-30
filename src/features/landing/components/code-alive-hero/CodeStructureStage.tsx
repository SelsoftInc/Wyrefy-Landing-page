"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { CODE_MODULES, SCENES } from "./types";
import { SyntaxCodeBlock } from "./SyntaxCodeBlock";

interface CodeStructureStageProps {
  /** Overall opacity of Scene 01 & 02 container */
  opacity: MotionValue<number>;
  /** Camera zoom / scale during Scene 01 -> 02 */
  scale: MotionValue<number>;
  /** Vertical camera drift */
  y: MotionValue<number>;
  /** 0 -> 1: separates unified code into 3D structured modules */
  structureSpread: MotionValue<number>;
  /** 0 -> 1: reveals SVG connection paths and UI wireframe outlines */
  geometryOpacity: MotionValue<number>;
  /** Opacity for Scene 01 headline ("Everything Starts With a Line.") */
  scene1HeadlineOpacity: MotionValue<number>;
  /** Opacity for Scene 02 headline & supporting text */
  scene2HeadlineOpacity: MotionValue<number>;
  /** Current typed character count */
  typedCharCount: number;
  /** 0..1 syntax color illumination */
  syntaxHighlight: number;
  /** Currently illuminated line number */
  highlightedLine: number | null;
}

export function CodeStructureStage({
  opacity,
  scale,
  y,
  structureSpread,
  geometryOpacity,
  scene1HeadlineOpacity,
  scene2HeadlineOpacity,
  typedCharCount,
  syntaxHighlight,
  highlightedLine,
}: CodeStructureStageProps) {
  // Compute character offsets for each of the 3 modules
  const moduleOffsets = React.useMemo(() => {
    const offsets: number[] = [];
    let acc = 0;
    for (const mod of CODE_MODULES) {
      offsets.push(acc);
      acc += mod.lines.reduce(
        (s, l) => s + l.tokens.reduce((ts, t) => ts + t.text.length, 0),
        0
      );
    }
    return offsets;
  }, []);

  // 3D separation transforms for the 3 code modules in Scene 02
  const navX = useTransform(structureSpread, [0, 1], [0, -18]);
  const navY = useTransform(structureSpread, [0, 1], [0, -12]);
  const navRotateY = useTransform(structureSpread, [0, 1], [0, 6]);

  const heroZ = useTransform(structureSpread, [0, 1], [0, 18]);

  const featX = useTransform(structureSpread, [0, 1], [0, 18]);
  const featY = useTransform(structureSpread, [0, 1], [0, 12]);
  const featRotateY = useTransform(structureSpread, [0, 1], [0, -6]);

  const moduleGap = useTransform(structureSpread, [0, 1], [0, 14]);
  const moduleBorderAlpha = useTransform(structureSpread, [0, 1], [0.14, 0.38]);

  const scene1 = SCENES[0];
  const scene2 = SCENES[1];

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-8 pt-10"
    >
      {/* Scene 01 & 02 Dynamic Headline Area */}
      <div className="relative w-full max-w-3xl h-20 sm:h-24 mb-4 sm:mb-6 flex items-center justify-center text-center">
        {/* Scene 01 Headline */}
        <motion.div
          style={{ opacity: scene1HeadlineOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#111827] leading-[1.14]">
            {scene1.headline}
          </h2>
        </motion.div>

        {/* Scene 02 Headline & Supporting Text */}
        <motion.div
          style={{ opacity: scene2HeadlineOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#111827] leading-[1.14]">
            {scene2.headline}
          </h2>
          {scene2.supporting && (
            <p className="mt-2 max-w-xl text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
              {scene2.supporting}
            </p>
          )}
        </motion.div>
      </div>

      {/* Interactive 3D Code Architecture Stage */}
      <div
        className="relative w-full max-w-4xl"
        style={{ perspective: "1200px" }}
      >
        {/* Geometric Connection Paths & Abstract UI Outlines (Scene 02) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: geometryOpacity }}
          className="pointer-events-none absolute -inset-4 sm:-inset-8 z-0"
        >
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 800 380"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Architectural connection lines between code modules */}
            <path
              d="M140 72 C240 72, 260 155, 340 155"
              stroke="#00A4FD"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M460 190 C540 190, 560 275, 650 275"
              stroke="#0284c7"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <circle cx="140" cy="72" r="3.5" fill="#00A4FD" />
            <circle cx="340" cy="155" r="3.5" fill="#00A4FD" />
            <circle cx="460" cy="190" r="3.5" fill="#0284c7" />
            <circle cx="650" cy="275" r="3.5" fill="#0284c7" />

            {/* Abstract geometric UI wireframe silhouette behind code */}
            <rect
              x="60"
              y="20"
              width="680"
              height="340"
              rx="18"
              stroke="#00A4FD"
              strokeOpacity="0.2"
              strokeWidth="1.25"
              strokeDasharray="6 6"
            />
            <rect
              x="88"
              y="38"
              width="624"
              height="32"
              rx="8"
              stroke="#00A4FD"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <rect
              x="88"
              y="246"
              width="196"
              height="92"
              rx="10"
              stroke="#00A4FD"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <rect
              x="302"
              y="246"
              width="196"
              height="92"
              rx="10"
              stroke="#00A4FD"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <rect
              x="516"
              y="246"
              width="196"
              height="92"
              rx="10"
              stroke="#00A4FD"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Three Structured Code Modules */}
        <motion.div
          style={{ gap: moduleGap }}
          className="relative z-10 flex flex-col max-w-2xl mx-auto"
        >
          {CODE_MODULES.map((mod, idx) => {
            const isNav = mod.id === "nav";
            const isFeat = mod.id === "features";
            const motionStyle = isNav
              ? { x: navX, y: navY, rotateY: navRotateY }
              : isFeat
              ? { x: featX, y: featY, rotateY: featRotateY }
              : { z: heroZ };

            return (
              <motion.div
                key={mod.id}
                style={{
                  ...motionStyle,
                  borderColor: `rgba(0, 164, 253, ${moduleBorderAlpha.get()})`,
                }}
                className="relative rounded-xl border border-[#00A4FD]/20 bg-white/88 backdrop-blur-md px-3.5 py-2.5 sm:px-5 sm:py-3 shadow-[0_12px_36px_rgba(14,165,233,0.09)]"
              >
                {/* Subtle module header tag (illuminates in Scene 02) */}
                <motion.div
                  style={{ opacity: geometryOpacity }}
                  className="mb-1.5 flex items-center justify-between border-b border-slate-100 pb-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00A4FD]" />
                    <span className="font-mono text-[10px] font-semibold text-slate-600">
                      {mod.filename}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#e6f3ff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#0284c7]">
                    {mod.roleLabel}
                  </span>
                </motion.div>

                <SyntaxCodeBlock
                  lines={mod.lines}
                  charStartOffset={moduleOffsets[idx]}
                  typedCharCount={typedCharCount}
                  syntaxHighlight={syntaxHighlight}
                  highlightedLine={highlightedLine}
                  showCursor={true}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
