import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { HeroSection } from "../../HeroSection";
import { SyntaxCodeBlock } from "../SyntaxCodeBlock";
import {
  CODE_MODULES,
  FINAL_REVEAL_COPY,
  INITIAL_HERO_COPY,
  SCENES,
  TOTAL_CODE_CHARS,
} from "../types";

// Mock window.matchMedia for motion/react useReducedMotion
beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

afterEach(() => {
  cleanup();
});

describe("Code Comes Alive Hero", () => {
  it("defines all five storytelling scenes with required headlines", () => {
    expect(SCENES).toHaveLength(5);
    expect(SCENES.map((s) => s.headline)).toEqual([
      "Everything Starts With a Line.",
      "Lines of Code. Endless Possibilities.",
      "Watch Your Ideas Take Shape.",
      "Built for Every Screen.",
      "From Code to Creation.",
    ]);
  });

  it("renders initial hero headline, supporting text, CTA, and scroll indicator", () => {
    const onAction = vi.fn();
    render(<HeroSection onAction={onAction} />);

    expect(screen.getByText(INITIAL_HERO_COPY.headline)).toBeInTheDocument();
    expect(screen.getByText(INITIAL_HERO_COPY.supporting)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: INITIAL_HERO_COPY.ctaLabel })
    ).toBeInTheDocument();
    expect(
      screen.getByText(INITIAL_HERO_COPY.scrollIndicator)
    ).toBeInTheDocument();
  });

  it("types code character-by-character and illuminates active line in SyntaxCodeBlock", () => {
    const firstModule = CODE_MODULES[0];
    const { container } = render(
      <SyntaxCodeBlock
        lines={firstModule.lines}
        charStartOffset={0}
        typedCharCount={10}
        syntaxHighlight={0.8}
        highlightedLine={1}
        showCursor={true}
      />
    );

    expect(container.textContent).toContain("import");
    expect(container.textContent).not.toContain("@wyrefy/ui");
  });

  it("renders full code when typedCharCount reaches TOTAL_CODE_CHARS", () => {
    const firstModule = CODE_MODULES[0];
    const { container } = render(
      <SyntaxCodeBlock
        lines={firstModule.lines}
        charStartOffset={0}
        typedCharCount={TOTAL_CODE_CHARS}
        syntaxHighlight={1}
      />
    );

    expect(container.textContent).toContain("@wyrefy/ui");
    expect(container.textContent).toContain("Navbar");
  });

  it("renders accessible reduced-motion fallback and triggers primary CTA", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    const onAction = vi.fn();
    render(<HeroSection onAction={onAction} />);

    const ctas = screen.getAllByRole("button", { name: FINAL_REVEAL_COPY.ctaLabel });
    fireEvent.click(ctas[0]);
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
