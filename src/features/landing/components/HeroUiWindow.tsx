"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, type MotionValue } from "motion/react";
import { HeroGridWords } from "./HeroGridWords";

const GRID_SIZE = 16;

interface OutlineCell {
  col: number;
  row: number;
  alpha: number;
}

function PixelControlDot() {
  return (
    <div className="grid grid-cols-3 gap-[1px] w-[14px] h-[14px]">
      <span />
      <span className="bg-[#00A4FD]/65" />
      <span />
      <span className="bg-[#00A4FD]/65" />
      <span className="bg-[#00A4FD]/85" />
      <span className="bg-[#00A4FD]/65" />
      <span />
      <span className="bg-[#00A4FD]/65" />
      <span />
    </div>
  );
}

/**
 * Generates an Apple-inspired rounded-rectangle window outline plus a 3-row
 * pixel-grid header bar made from individual 4-connected square grid cells.
 */
function buildPixelWindowOutline(cols: number, rows: number): OutlineCell[] {
  const cells: OutlineCell[] = [];
  const seen = new Set<string>();

  const pushCell = (col: number, row: number, alpha: number) => {
    if (col < 0 || col >= cols || row < 0 || row >= rows) return;
    const key = `${col}:${row}`;
    if (seen.has(key)) return;
    seen.add(key);
    cells.push({ col, row, alpha });
  };

  // Straight horizontal edges (top & bottom)
  for (let col = 4; col <= cols - 5; col++) {
    const alpha = col % 2 === 0 ? 0.22 : 0.26;
    pushCell(col, 0, alpha);
    pushCell(col, rows - 1, alpha);
  }

  // Straight vertical edges (left & right)
  for (let row = 4; row <= rows - 5; row++) {
    const alpha = row % 2 === 0 ? 0.22 : 0.26;
    pushCell(0, row, alpha);
    pushCell(cols - 1, row, alpha);
  }

  // Symmetrical 4-cell staircase arc for each rounded corner
  const cornerArc: Array<[number, number, number]> = [
    [3, 0, 0.3],
    [2, 0, 0.45],
    [2, 1, 0.52],
    [1, 1, 0.58],
    [1, 2, 0.52],
    [0, 2, 0.45],
    [0, 3, 0.3],
  ];

  for (const [cx, cy, alpha] of cornerArc) {
    pushCell(cx, cy, alpha); // Top-Left
    pushCell(cols - 1 - cx, cy, alpha); // Top-Right
    pushCell(cx, rows - 1 - cy, alpha); // Bottom-Left
    pushCell(cols - 1 - cx, rows - 1 - cy, alpha); // Bottom-Right
  }

  // Pixel-grid header interior fill (rows 1 and 2 inside the top rounded corners)
  for (let col = 3; col <= cols - 4; col++) {
    pushCell(col, 1, 0.11);
  }
  for (let col = 2; col <= cols - 3; col++) {
    pushCell(col, 2, 0.13);
  }

  return cells;
}

export function HeroUiWindow({
  activeStep,
  opacity,
  scale,
  children,
}: {
  activeStep: number;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  children?: React.ReactNode;
}) {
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

  // Snap outer frame to exact 16px grid boundaries
  const cols =
    stageSize.width > 0
      ? Math.min(58, Math.max(18, Math.floor((stageSize.width - 32) / GRID_SIZE)))
      : 56;
  const rows =
    stageSize.height > 0
      ? Math.min(32, Math.max(16, Math.floor((stageSize.height - 32) / GRID_SIZE)))
      : 28;

  const boxWidth = cols * GRID_SIZE;
  const boxHeight = rows * GRID_SIZE;
  const left =
    stageSize.width > 0
      ? Math.max(0, Math.floor((stageSize.width - boxWidth) / 2 / GRID_SIZE) * GRID_SIZE)
      : 0;
  const top =
    stageSize.height > 0
      ? Math.max(0, Math.floor((stageSize.height - boxHeight) / 2 / GRID_SIZE) * GRID_SIZE)
      : 0;

  const outlineCells = useMemo(
    () => buildPixelWindowOutline(cols, rows),
    [cols, rows]
  );

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity, scale }}
      className="pointer-events-none absolute inset-0 z-10"
    >
      {stageSize.width > 0 && (
        <div
          className="absolute"
          style={{
            left: `${left}px`,
            top: `${top}px`,
            width: `${boxWidth}px`,
            height: `${boxHeight}px`,
          }}
        >
          {/* Individually rendered square grid cells forming the rounded window outline & header */}
          {outlineCells.map((cell) => (
            <div
              key={`${cell.row}-${cell.col}`}
              className="absolute box-border"
              style={{
                left: `calc(${cell.col} * var(--grid-cell-size, 16px))`,
                top: `calc(${cell.row} * var(--grid-cell-size, 16px))`,
                width: "var(--grid-cell-size, 16px)",
                height: "var(--grid-cell-size, 16px)",
                backgroundColor: `rgba(var(--logo-blue), ${cell.alpha})`,
                border: "1px solid rgba(var(--logo-blue), 0.22)",
              }}
            />
          ))}

          {/* Header Bar Controls aligned inside header grid cells (cols 3-5, row 1) */}
          <div
            className="absolute flex items-center z-10"
            style={{
              left: "calc(3 * var(--grid-cell-size, 16px))",
              top: "var(--grid-cell-size, 16px)",
              height: "var(--grid-cell-size, 16px)",
            }}
          >
            <div className="w-[16px] h-[16px] flex items-center justify-center">
              <PixelControlDot />
            </div>
            <div className="w-[16px] h-[16px] flex items-center justify-center">
              <PixelControlDot />
            </div>
            <div className="w-[16px] h-[16px] flex items-center justify-center">
              <PixelControlDot />
            </div>
          </div>

          {/* Transparent interior below the 3-row header so the canvas grid shows through */}
          <div
            className="absolute bg-transparent"
            style={{
              top: "calc(3 * var(--grid-cell-size, 16px))",
              left: "var(--grid-cell-size, 16px)",
              right: "var(--grid-cell-size, 16px)",
              bottom: "var(--grid-cell-size, 16px)",
              borderTop: "1px solid rgba(var(--logo-blue), 0.28)",
            }}
          >
            {children ?? <HeroGridWords activeStep={activeStep} />}
          </div>
        </div>
      )}
    </motion.div>
  );
}
