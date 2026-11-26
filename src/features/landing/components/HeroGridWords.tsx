"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const GRID_SIZE = 16;

const GLYPHS: Record<string, string[]> = {
  P: ["1110", "1001", "1110", "1000", "1000"],
  L: ["1000", "1000", "1000", "1000", "1111"],
  A: ["0110", "1001", "1111", "1001", "1001"],
  N: ["1001", "1101", "1011", "1001", "1001"],
  D: ["1110", "1001", "1001", "1001", "1110"],
  E: ["1111", "1000", "1110", "1000", "1111"],
  V: ["1001", "1001", "1001", "1001", "0110"],
  O: ["0110", "1001", "1001", "1001", "0110"],
  B: ["1110", "1001", "1110", "1001", "1110"],
  U: ["1001", "1001", "1001", "1001", "0110"],
  I: ["111", "010", "010", "010", "111"],
  Y: ["1001", "1001", "0110", "0110", "0110"],
};

export const HERO_GRID_WORDS = ["PLAN", "DEVELOP", "BUILD", "DEPLOY"] as const;

interface WordCell {
  col: number;
  row: number;
  delay: number;
}

interface BuiltWord {
  word: string;
  cols: number;
  rows: number;
  cells: WordCell[];
}

function buildWordMatrix(word: string): BuiltWord {
  const cells: WordCell[] = [];
  let cursorCol = 0;
  const rows = 5;

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const glyph = GLYPHS[ch];
    if (!glyph) continue;
    const glyphWidth = glyph[0].length;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < glyphWidth; c++) {
        if (glyph[r][c] === "1") {
          const col = cursorCol + c;
          cells.push({
            col,
            row: r,
            delay: col * 0.014 + r * 0.012,
          });
        }
      }
    }

    cursorCol += glyphWidth + (i < word.length - 1 ? 1 : 0);
  }

  return {
    word,
    cols: cursorCol,
    rows,
    cells,
  };
}

export function HeroGridWords({ activeStep }: { activeStep: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      setStageSize({ width: el.clientWidth, height: el.clientHeight });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const builtWords = useMemo(
    () => HERO_GRID_WORDS.map((w) => buildWordMatrix(w)),
    []
  );

  const current =
    activeStep >= 0 && activeStep < builtWords.length
      ? builtWords[activeStep]
      : null;

  const scale = stageSize.width > 0 && stageSize.width < 600 ? 0.5 : 1;
  const snappedPos = current
    ? {
        left: Math.max(
          GRID_SIZE,
          Math.floor(
            (stageSize.width - current.cols * GRID_SIZE * scale) / 2 / GRID_SIZE
          ) * GRID_SIZE
        ),
        top: Math.max(
          GRID_SIZE,
          Math.floor(
            (stageSize.height - current.rows * GRID_SIZE * scale) / 2 / GRID_SIZE
          ) * GRID_SIZE
        ),
      }
    : { left: 0, top: 0 };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <AnimatePresence mode="wait">
        {current && stageSize.width > 0 && (
          <motion.div
            key={current.word}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22 } }}
            className="absolute origin-top-left"
            style={{
              left: `${snappedPos.left}px`,
              top: `${snappedPos.top}px`,
              width: `${current.cols * GRID_SIZE}px`,
              height: `${current.rows * GRID_SIZE}px`,
              transform: scale !== 1 ? `scale(${scale})` : undefined,
            }}
          >
            {current.cells.map((cell) => (
              <motion.div
                key={`${cell.row}-${cell.col}`}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.25,
                  delay: cell.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute"
                style={{
                  left: `${cell.col * GRID_SIZE}px`,
                  top: `${cell.row * GRID_SIZE}px`,
                  width: `${GRID_SIZE}px`,
                  height: `${GRID_SIZE}px`,
                  backgroundColor: "rgba(var(--logo-blue), 0.85)",
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
