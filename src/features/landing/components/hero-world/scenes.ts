export interface HeroSceneMeta {
  id: string;
  step: string;
  label: string;
  headline: string;
  description: string;
  start: number;
  end: number;
  align?: "center" | "center-top" | "left-bottom" | "left-center" | "right-center" | "center-bottom";
}

export const HERO_SCENES: HeroSceneMeta[] = [
  {
    id: "blank-canvas",
    step: "01",
    label: "The Blank Canvas",
    headline: "Your Vision. Your Canvas.",
    description: "Everything you imagine can become something people experience.",
    start: 0.0,
    end: 0.18,
  },
  {
    id: "first-idea",
    step: "02",
    label: "The First Idea",
    headline: "An Idea Takes Shape.",
    description:
      "Turn Figma designs and project context into structured, production-grade components.",
    start: 0.18,
    end: 0.38,
  },
  {
    id: "building-experience",
    step: "03",
    label: "Building the Experience",
    headline: "Plan · Develop · Test · Deploy",
    description:
      "Autonomous agents assemble layouts, navigation, and live previews into a complete web interface.",
    start: 0.38,
    end: 0.6,
  },
  {
    id: "beyond-canvas",
    step: "04",
    label: "Beyond the Canvas",
    headline: "Designed for Every Screen.",
    description:
      "One canvas expands seamlessly across desktop and mobile viewports with synchronized components.",
    start: 0.6,
    end: 0.82,
  },
  {
    id: "digital-ecosystem",
    step: "05",
    label: "The Complete Digital Ecosystem",
    headline: "From Vision to Reality.",
    description:
      "Wyrefy is an autonomous AI workspace that turns Figma designs and project context into live, production-grade applications.",
    start: 0.82,
    end: 1.0,
  },
];

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
}

export function rangeProgress(value: number, start: number, end: number): number {
  return clamp01((value - start) / (end - start || 1));
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
