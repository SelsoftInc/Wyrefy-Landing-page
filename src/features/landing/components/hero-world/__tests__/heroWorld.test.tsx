import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { HERO_SCENES, clamp01, smoothstep } from "../scenes";
import { InfiniteCanvasStage } from "../InfiniteCanvasStage";
import { HeroFallback } from "../HeroFallback";

afterEach(() => {
  cleanup();
});

describe("Infinite Canvas scenes & helpers", () => {
  it("defines 5 continuous scenes covering [0, 1]", () => {
    expect(HERO_SCENES).toHaveLength(5);
    expect(HERO_SCENES[0].start).toBe(0);
    expect(HERO_SCENES[4].end).toBe(1);
    for (let i = 1; i < HERO_SCENES.length; i++) {
      expect(HERO_SCENES[i].start).toBeCloseTo(HERO_SCENES[i - 1].end, 5);
    }
  });

  it("clamps and smoothsteps values accurately", () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(1.5)).toBe(1);
    expect(smoothstep(0, 1, 0)).toBe(0);
    expect(smoothstep(0, 1, 0.5)).toBe(0.5);
    expect(smoothstep(0, 1, 1)).toBe(1);
  });
});

describe("InfiniteCanvasStage", () => {
  it("renders initial empty canvas at progress 0, Stage 02 at 0.25, and Stage 05 CTA at 1", () => {
    const onAction = vi.fn();
    const { rerender } = render(
      <InfiniteCanvasStage progress={0} pointer={{ x: 0, y: 0 }} onAction={onAction} />
    );

    expect(
      screen.getByRole("heading", { level: 1, name: /Your Vision\.\s*Your Canvas\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Everything you imagine can become something people experience\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/SCROLL TO CREATE/i)).toBeInTheDocument();

    // Stage 02 — The First Idea (artboard & typing appear)
    rerender(
      <InfiniteCanvasStage progress={0.29} pointer={{ x: 0, y: 0 }} onAction={onAction} />
    );
    expect(screen.getByText(/Autonomous AI Workspace/i)).toBeInTheDocument();

    // Stage 05 — Final CTA
    rerender(
      <InfiniteCanvasStage progress={1} pointer={{ x: 0, y: 0 }} onAction={onAction} />
    );
    expect(screen.getByText("375px")).toBeInTheDocument();

    const cta = screen.getByRole("button", { name: /start building/i });
    fireEvent.click(cta);
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});

describe("HeroFallback", () => {
  it("renders accessible headline, all 5 stages, and Start Building CTA", () => {
    const onAction = vi.fn();
    render(<HeroFallback onAction={onAction} />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Your Vision\.\s*Your Canvas\./i })
    ).toBeInTheDocument();
    expect(screen.getByText("An Idea Takes Shape.")).toBeInTheDocument();
    expect(screen.getByText("Plan · Develop · Test · Deploy")).toBeInTheDocument();
    expect(screen.getByText("Designed for Every Screen.")).toBeInTheDocument();
    expect(screen.getByText("From Vision to Reality.")).toBeInTheDocument();

    const cta = screen.getByRole("button", { name: /start building/i });
    fireEvent.click(cta);
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
