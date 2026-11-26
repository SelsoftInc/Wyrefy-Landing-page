"use client";

import React from "react";

const GRID_SIZE = 16;

export interface HoverGridCell {
  id: number;
  col: number;
  row: number;
}

export function HeroGridHover({
  activeCell,
  trail,
}: {
  activeCell: { col: number; row: number } | null;
  trail: HoverGridCell[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Fading trail of previously hovered 16px grid cells */}
      {trail.map((cell) => (
        <div
          key={cell.id}
          className="hero-grid-hover-trail absolute"
          style={{
            left: `${cell.col * GRID_SIZE}px`,
            top: `${cell.row * GRID_SIZE}px`,
            width: `${GRID_SIZE}px`,
            height: `${GRID_SIZE}px`,
            backgroundColor: "rgba(var(--logo-blue), 1)",
          }}
        />
      ))}

      {/* Currently hovered 16px grid cell */}
      {activeCell && (
        <div
          className="absolute transition-opacity duration-150"
          style={{
            left: `${activeCell.col * GRID_SIZE}px`,
            top: `${activeCell.row * GRID_SIZE}px`,
            width: `${GRID_SIZE}px`,
            height: `${GRID_SIZE}px`,
            backgroundColor: "rgba(var(--logo-blue), 0.35)",
          }}
        />
      )}
    </div>
  );
}
