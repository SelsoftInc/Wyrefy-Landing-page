import { FEATURES_DATA } from "../../data/featuresData";

export interface SceneMeta {
  id: number;
  code: string;
  label: string;
  headline: string;
  supporting?: string;
  range: [number, number];
}

export const SCENES: readonly SceneMeta[] = [
  {
    id: 1,
    code: "01",
    label: "The First Line",
    headline: "Everything Starts With a Line.",
    range: [0.08, 0.28],
  },
  {
    id: 2,
    code: "02",
    label: "The Code Takes Shape",
    headline: "Lines of Code. Endless Possibilities.",
    supporting: "Every component starts with logic, structure and creativity.",
    range: [0.28, 0.48],
  },
  {
    id: 3,
    code: "03",
    label: "Code Becomes Interface",
    headline: "Watch Your Ideas Take Shape.",
    supporting: "From structured code to beautifully crafted digital experiences.",
    range: [0.48, 0.68],
  },
  {
    id: 4,
    code: "04",
    label: "One Codebase, Multiple Experiences",
    headline: "Built for Every Screen.",
    supporting: "Transform digital ideas into experiences that adapt across devices.",
    range: [0.68, 0.85],
  },
  {
    id: 5,
    code: "05",
    label: "The Digital Experience Comes Alive",
    headline: "From Code to Creation.",
    supporting: "Turning technology and imagination into meaningful digital experiences.",
    range: [0.85, 1.0],
  },
] as const;

export const INITIAL_HERO_COPY = {
  headline: "Every Digital Experience Begins With a Line of Code.",
  supporting:
    "Watch ideas transform into powerful websites, mobile applications and digital experiences.",
  ctaLabel: "Explore the Process",
  scrollIndicator: "SCROLL TO EXPLORE",
} as const;

export const FINAL_REVEAL_COPY = {
  headline: "From Code to Creation.",
  supporting:
    "Turning technology and imagination into meaningful digital experiences.",
  ctaLabel: "Get demo",
  secondaryLabel: "Explore features",
} as const;

export type TokenKind =
  | "keyword"
  | "component"
  | "prop"
  | "string"
  | "punctuation"
  | "identifier"
  | "comment";

export interface CodeToken {
  text: string;
  kind: TokenKind;
}

export interface CodeLine {
  lineNumber: number;
  tokens: CodeToken[];
}

export interface CodeModule {
  id: "nav" | "hero" | "features";
  filename: string;
  roleLabel: string;
  lines: CodeLine[];
}

/**
 * Authentic Wyrefy TypeScript/React code modules that type out in Scene 01,
 * separate into 3D architectural blocks in Scene 02, and morph into the
 * live Wyrefy UI in Scene 03.
 */
export const CODE_MODULES: readonly CodeModule[] = [
  {
    id: "nav",
    filename: "Navbar.tsx",
    roleLabel: "Navigation",
    lines: [
      {
        lineNumber: 1,
        tokens: [
          { text: "import ", kind: "keyword" },
          { text: "{ ", kind: "punctuation" },
          { text: "WyrefyLogo", kind: "component" },
          { text: " } ", kind: "punctuation" },
          { text: "from ", kind: "keyword" },
          { text: '"@wyrefy/ui"', kind: "string" },
          { text: ";", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 2,
        tokens: [
          { text: "export const ", kind: "keyword" },
          { text: "Navbar", kind: "component" },
          { text: " = () => (", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 3,
        tokens: [
          { text: "  <", kind: "punctuation" },
          { text: "Header", kind: "component" },
          { text: " links", kind: "prop" },
          { text: "={[", kind: "punctuation" },
          { text: '"Home"', kind: "string" },
          { text: ", ", kind: "punctuation" },
          { text: '"Feature"', kind: "string" },
          { text: ", ", kind: "punctuation" },
          { text: '"Pricing"', kind: "string" },
          { text: "]} />", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 4,
        tokens: [{ text: ");", kind: "punctuation" }],
      },
    ],
  },
  {
    id: "hero",
    filename: "WorkspaceHero.tsx",
    roleLabel: "Hero Architecture",
    lines: [
      {
        lineNumber: 5,
        tokens: [
          { text: "export function ", kind: "keyword" },
          { text: "WorkspaceHero", kind: "component" },
          { text: "() {", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 6,
        tokens: [
          { text: "  const ", kind: "keyword" },
          { text: "sandbox ", kind: "identifier" },
          { text: "= ", kind: "punctuation" },
          { text: "useCloudSandbox", kind: "component" },
          { text: "({ boot: ", kind: "punctuation" },
          { text: '"< 800ms"', kind: "string" },
          { text: " });", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 7,
        tokens: [
          { text: "  return ", kind: "keyword" },
          { text: "<", kind: "punctuation" },
          { text: "Banner", kind: "component" },
          { text: " cta", kind: "prop" },
          { text: "=", kind: "punctuation" },
          { text: '"Get demo"', kind: "string" },
          { text: " ready", kind: "prop" },
          { text: "={sandbox.ready} />;", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 8,
        tokens: [{ text: "}", kind: "punctuation" }],
      },
    ],
  },
  {
    id: "features",
    filename: "FeatureGrid.tsx",
    roleLabel: "Capabilities",
    lines: [
      {
        lineNumber: 9,
        tokens: [
          { text: "// Autonomous AI Frontend Workspace", kind: "comment" },
        ],
      },
      {
        lineNumber: 10,
        tokens: [
          { text: "export const ", kind: "keyword" },
          { text: "FeatureGrid", kind: "component" },
          { text: " = () => (", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 11,
        tokens: [
          { text: "  <", kind: "punctuation" },
          { text: "Grid", kind: "component" },
          { text: " cols", kind: "prop" },
          { text: "={{ desktop: 3, tablet: 2, mobile: 1 }}>", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 12,
        tokens: [
          { text: "    {features.map((", kind: "punctuation" },
          { text: "f", kind: "identifier" },
          { text: ") => <", kind: "punctuation" },
          { text: "FeatureCard", kind: "component" },
          { text: " key={f.slug} />)}", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 13,
        tokens: [
          { text: "  </", kind: "punctuation" },
          { text: "Grid", kind: "component" },
          { text: ">", kind: "punctuation" },
        ],
      },
      {
        lineNumber: 14,
        tokens: [{ text: ");", kind: "punctuation" }],
      },
    ],
  },
] as const;

export const TOTAL_CODE_CHARS = CODE_MODULES.reduce(
  (sum, mod) =>
    sum +
    mod.lines.reduce(
      (lineSum, line) =>
        lineSum +
        line.tokens.reduce((tokSum, tok) => tokSum + tok.text.length, 0),
      0
    ),
  0
);

export const AMBIENT_BG_SNIPPETS = [
  'const sandbox = await wyrefy.boot({ region: "global-edge" });',
  '<FeatureCard slug="cloud-sandbox" latency="< 800ms" />',
  'syncIntegrations(["GitHub", "GitLab", "Jira", "Figma"]);',
  'deployToEdge({ nodes: "300+", uptime: "99.99%" });',
] as const;

export const WYREFY_NAV_LINKS = ["Home", "Feature", "Pricing", "Contact"] as const;
export const WYREFY_INTEGRATIONS = ["GitHub", "GitLab", "Jira", "Figma"] as const;
export const WYREFY_FEATURE_PREVIEWS = FEATURES_DATA.slice(0, 3);
export const WYREFY_ECOSYSTEM_FEATURES = FEATURES_DATA.slice(3, 5);
