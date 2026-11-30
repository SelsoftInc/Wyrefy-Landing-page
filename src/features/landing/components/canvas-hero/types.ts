import { FEATURES_DATA } from "../../data/featuresData";

export interface CanvasStageMeta {
  id: number;
  code: string;
  label: string;
  story: string;
  range: [number, number];
}

export const CANVAS_STAGES: readonly CanvasStageMeta[] = [
  {
    id: 1,
    code: "01",
    label: "The Blank Canvas",
    story: "Every digital experience starts with a blank space.",
    range: [0.08, 0.22],
  },
  {
    id: 2,
    code: "02",
    label: "The First Idea",
    story: "The first elements begin appearing on the canvas.",
    range: [0.22, 0.42],
  },
  {
    id: 3,
    code: "03",
    label: "Building the Experience",
    story: "Individual components become a complete interface.",
    range: [0.42, 0.64],
  },
  {
    id: 4,
    code: "04",
    label: "Beyond the Canvas",
    story: "One canvas expands into multiple digital experiences.",
    range: [0.64, 0.84],
  },
  {
    id: 5,
    code: "05",
    label: "The Complete Digital Ecosystem",
    story: "A single idea becomes a complete digital experience.",
    range: [0.84, 1.0],
  },
] as const;

export const INITIAL_HERO_COPY = {
  headline: "Your Vision. Your Canvas.",
  supporting: "Everything you imagine can become something people experience.",
  scrollIndicator: "SCROLL TO CREATE",
} as const;

export const STAGE_TWO_COPY = {
  headline: "An Idea Takes Shape.",
  supporting:
    "From your first idea to final deployment, everything you need to build smarter applications in one place.",
  ctaLabel: "Get demo",
} as const;

export const FINAL_REVEAL_COPY = {
  headline: "From Vision to Reality.",
  supporting:
    "Everything you need to create with Wyrefy AI — plan, develop, test, and deploy applications at lightspeed.",
  ctaLabel: "Get demo",
  secondaryLabel: "Explore features",
} as const;

export const WYREFY_NAV_LINKS = ["Home", "Feature", "Pricing", "Contact"] as const;

export const WYREFY_WORKFLOW_PILLS = [
  "Plan Your Project",
  "Create Your Project",
  "Connect Your Apps",
  "Preview Your Project",
  "Deploy Your Project",
] as const;

export const WYREFY_INTEGRATIONS = ["GitHub", "GitLab", "Jira", "Figma"] as const;

export const WYREFY_FEATURE_PREVIEWS = FEATURES_DATA.slice(0, 3);
export const WYREFY_ECOSYSTEM_FEATURES = FEATURES_DATA.slice(3, 5);
