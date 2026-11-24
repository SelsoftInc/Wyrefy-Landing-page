export interface FeatureDetail {
  slug: string;
  title: string;
  headline: string;
  subtitle: string;
  badge: string;
  actionText: string;
  shortDescription: string;
  keyHighlight: string;
  simpleExplanation: string;
  benefits: {
    title: string;
    description: string;
  }[];
  workflowSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
  accentColor: string;
  iconName: string;
  uiConfig: {
    isCloudSandbox?: boolean;
    isTechFreedom?: boolean;
    isAiDev?: boolean;
    isBuildValidate?: boolean;
    isGithubGitlab?: boolean;
    isJiraAutomation?: boolean;
  };
}

export const FEATURES_DATA: FeatureDetail[] = [
  {
    slug: "cloud-sandbox",
    title: "Cloud Sandbox",
    headline: "Instant cloud workspaces built for engineers",
    subtitle: "Isolated cloud workspace",
    badge: "Cloud Sandbox",
    actionText: "Explore cloud sandbox",
    shortDescription:
      "Instant, isolated cloud workspaces with zero local setup or configuration required.",
    keyHighlight: "Run fullstack code in your browser in under a second with zero local install.",
    simpleExplanation:
      "A dedicated, disposable workspace in the cloud. You get a terminal, code editor, and live browser preview that works instantly without touching your computer's files.",
    benefits: [
      {
        title: "Zero Local Setup",
        description: "No conflicting Node versions, missing dependencies, or OS configuration discrepancies.",
      },
      {
        title: "100% Safe & Isolated",
        description: "Test experimental packages and run terminal scripts in an air-gapped container.",
      },
      {
        title: "Instant Team Sharing",
        description: "Send live preview URLs to your team so they can test running code immediately.",
      },
      {
        title: "Terminal & Port Access",
        description: "Full bash command execution, port forwarding, and automatic hot-reload.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Launch Sandbox",
        description: "Click to start; your cloud workspace boots up in under a second.",
      },
      {
        step: "02",
        title: "Build & Test",
        description: "Write code and install packages with built-in live preview.",
      },
      {
        step: "03",
        title: "Share Link",
        description: "Send a secure HTTPS link to your team for immediate review.",
      },
    ],
    stats: [
      { label: "Startup Time", value: "< 800ms" },
      { label: "Local Config", value: "0 MB" },
      { label: "Security", value: "100% Isolated" },
    ],
    accentColor: "from-blue-500 to-cyan-400",
    iconName: "Cloud",
    uiConfig: { isCloudSandbox: true },
  },
  {
    slug: "ai-development",
    title: "AI Application Development",
    headline: "Plan, develop, and test with any technology you want",
    subtitle: "Plan · Develop · Test · Deploy",
    badge: "AI Development",
    actionText: "See how agents work",
    shortDescription:
      "Autonomous agents manage the complete flow—Plan, Develop, and Test—with any technology you want.",
    keyHighlight: "Execute the full development flow—plan, develop, and test—using any technology stack you want.",
    simpleExplanation:
      "Autonomous agents handle your complete development lifecycle: from planning architecture to developing multi-file code and running tests. Build with complete freedom using any technology you want—React, Next.js, Vue, Node, Python, Postgres, and Docker—with zero framework lock-in.",
    benefits: [
      {
        title: "Complete Flow: Plan, Develop & Test",
        description: "Agents manage the full lifecycle—creating structured architecture plans, writing clean code, and running tests automatically.",
      },
      {
        title: "Any Technology You Want",
        description: "Zero stack restrictions. Work seamlessly with Next.js, React, Vue, Node, Python, Postgres, and Docker without lock-in.",
      },
      {
        title: "Whole-Project Awareness",
        description: "Agents understand your entire codebase context, directory structure, styles, and API contracts.",
      },
      {
        title: "Automated Test & Verification",
        description: "Runs unit tests, type checkers, and linters in real time, automatically self-healing errors before they reach production.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Plan Architecture",
        description: "Describe what you want to build; AI breaks down requirements and constructs a multi-file development plan.",
      },
      {
        step: "02",
        title: "Develop in Any Stack",
        description: "The agent writes and modifies code across components, routes, and services using any technology you choose.",
      },
      {
        step: "03",
        title: "Test & Validate",
        description: "Automated tests execute in real time with live preview validation to guarantee production readiness.",
      },
    ],
    stats: [
      { label: "Tech Stacks", value: "Any Stack" },
      { label: "Full Flow", value: "Plan · Dev · Test" },
      { label: "Verification", value: "100% Automated" },
    ],
    accentColor: "from-fuchsia-500 to-pink-500",
    iconName: "BrainCircuit",
    uiConfig: { isAiDev: true },
  },
  {
    slug: "build-validate",
    title: "Build & Validate",
    headline: "Continuous self-healing before production",
    subtitle: "Build · Test · Fix · Retest",
    badge: "Build & Validate",
    actionText: "Inspect build validation",
    shortDescription:
      "Continuous automated build validation, unit testing, and real-time self-healing.",
    keyHighlight: "Catch errors instantly and let AI fix broken code before it reaches production.",
    simpleExplanation:
      "Every code change is continuously tested in the background. If a type error or broken import occurs, the AI diagnoses the issue and repairs it automatically.",
    benefits: [
      {
        title: "Instant Error Detection",
        description: "Sub-second checks catch TypeScript errors and broken props immediately.",
      },
      {
        title: "Automatic Self-Healing",
        description: "AI reads the error trace and repairs the code bug automatically.",
      },
      {
        title: "Automated Test Runs",
        description: "Executes your test suite in the background on every keystroke and commit.",
      },
      {
        title: "Zero-Downtime Assurance",
        description: "Guarantees only passing, validated builds are promoted to production.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Edit Code",
        description: "Any code change automatically triggers background validation.",
      },
      {
        step: "02",
        title: "Instant Check",
        description: "Types, syntax, and test suites are verified in milliseconds.",
      },
      {
        step: "03",
        title: "Auto Repair",
        description: "If an error is found, AI applies the fix and re-tests the build.",
      },
    ],
    stats: [
      { label: "Check Speed", value: "< 50ms" },
      { label: "Test Coverage", value: "Real-time" },
      { label: "Self-Heal Rate", value: "98.4%" },
    ],
    accentColor: "from-emerald-400 to-teal-500",
    iconName: "CheckCircle2",
    uiConfig: { isBuildValidate: true },
  },
  {
    slug: "github-gitlab",
    title: "GitHub & GitLab Integration",
    headline: "Two-way Git sync with automated PR reviews",
    subtitle: "Repository · PR · Review · Merge",
    badge: "Version Control",
    actionText: "See Git & PR automation",
    shortDescription:
      "Seamless version control with automated PR creation, branch sync, and reviews.",
    keyHighlight: "Sync code with GitHub and GitLab with automated branches and pull requests.",
    simpleExplanation:
      "Keep your existing Git review process. Wyrefy branches off main, generates descriptive commit messages, and opens rich pull requests ready for team review.",
    benefits: [
      {
        title: "Seamless 2-Way Sync",
        description: "Pull updates from your repo or push AI commits directly to your remote branch.",
      },
      {
        title: "Automated PR Summaries",
        description: "Pull requests include clear Markdown summaries and interactive live preview links.",
      },
      {
        title: "Respects Team Rules",
        description: "Works with branch protection rules, required reviews, and merge approvals.",
      },
      {
        title: "Merge Conflict Help",
        description: "Assists in identifying and resolving merge conflicts before opening PRs.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Connect Repo",
        description: "Link your GitHub or GitLab repository with one click.",
      },
      {
        step: "02",
        title: "Auto Branch",
        description: "Wyrefy creates a clean branch and applies organized commits.",
      },
      {
        step: "03",
        title: "Submit PR",
        description: "A complete pull request is opened on your remote for review.",
      },
    ],
    stats: [
      { label: "Platforms", value: "GitHub & GitLab" },
      { label: "PR Creation", value: "Instant" },
      { label: "Overhead", value: "Zero" },
    ],
    accentColor: "from-orange-400 to-amber-500",
    iconName: "GitPullRequest",
    uiConfig: { isGithubGitlab: true },
  },
  {
    slug: "jira-ai-automation",
    title: "Jira AI Automation",
    headline: "Automate Jira fixes across any technology",
    subtitle: "Issue → AI → Fix → Test → PR",
    badge: "Jira Automation",
    actionText: "Explore Jira automation",
    shortDescription:
      "Turn Jira backlog tickets into tested code and pull requests across any technology stack.",
    keyHighlight: "Turn Jira bug reports directly into tested pull requests across any technology.",
    simpleExplanation:
      "Connect your Jira board to resolve routine tasks faster. The AI understands the issue, develops the fix across any technology, validates with tests, and submits the pull request.",
    benefits: [
      {
        title: "Develop with Any Tech",
        description: "Resolves tickets across any frontend, backend, or database stack seamlessly.",
      },
      {
        title: "Ticket-to-PR Pipeline",
        description: "Parses bug reproduction steps and acceptance criteria to construct the fix.",
      },
      {
        title: "Automatic Jira Updates",
        description: "Posts comments, commit links, and PR status directly on the Jira ticket.",
      },
      {
        title: "Developer Oversight",
        description: "Engineers review and approve every PR before anything is merged.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Pick Issue",
        description: "Assign or tag a Jira ticket for AI resolution.",
      },
      {
        step: "02",
        title: "AI Resolves",
        description: "The agent writes the code fix and runs test suites to verify.",
      },
      {
        step: "03",
        title: "PR & Update",
        description: "PR is opened and the Jira ticket moves to 'Ready for Review'.",
      },
    ],
    stats: [
      { label: "Resolution", value: "80% Faster" },
      { label: "Jira Support", value: "Cloud & Server" },
      { label: "PR Linking", value: "Automatic" },
    ],
    accentColor: "from-blue-600 to-indigo-600",
    iconName: "Workflow",
    uiConfig: { isJiraAutomation: true },
  },
  {
    slug: "deployment",
    title: "One-Click Deployment",
    headline: "One-click deployment to global edge network",
    subtitle: "Sandbox → Production",
    badge: "Deployment",
    actionText: "See deployment pipeline",
    shortDescription:
      "One-click deployment from sandbox to edge infrastructure with automated SSL.",
    keyHighlight: "Publish from sandbox prototype to global production with a single click.",
    simpleExplanation:
      "Deploy your web apps globally with zero DevOps setup. Automatic SSL certificates, custom domains, and edge distribution ensure top speed worldwide.",
    benefits: [
      {
        title: "Global Edge Network",
        description: "Fast page loads worldwide backed by 300+ global edge caching locations.",
      },
      {
        title: "Free Automated SSL",
        description: "Secure HTTPS certificates and custom domains configured automatically.",
      },
      {
        title: "Instant Rollbacks",
        description: "Atomic deployments let you revert to any prior build with zero downtime.",
      },
      {
        title: "Encrypted Secrets",
        description: "Secure environment variables isolated between preview and production.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Staging Preview",
        description: "Test and verify your application on a private preview link.",
      },
      {
        step: "02",
        title: "Click Deploy",
        description: "Hit publish to trigger instant worldwide edge deployment.",
      },
      {
        step: "03",
        title: "Live Worldwide",
        description: "Your site is live with HTTPS, auto-scaling, and global CDN.",
      },
    ],
    stats: [
      { label: "Edge Nodes", value: "300+" },
      { label: "Deploy Time", value: "< 15s" },
      { label: "Uptime SLA", value: "99.99%" },
    ],
    accentColor: "from-violet-500 to-purple-600",
    iconName: "Rocket",
    uiConfig: {},
  },
];

export const ARCHIVED_FEATURES: FeatureDetail[] = [
  {
    slug: "technology-freedom",
    title: "Technology Freedom",
    headline: "Support for any stack with zero vendor lock-in",
    subtitle: "Frontend · Backend · Database · Tools",
    badge: "Tech Freedom",
    actionText: "View supported stacks",
    shortDescription:
      "Support for any stack: Next.js, React, Node, Python, Postgres, and Docker.",
    keyHighlight: "Build with the languages, frameworks, and databases you already love.",
    simpleExplanation:
      "Wyrefy supports your entire tech stack—Next.js, React, Node, Python, Postgres, Redis, and Tailwind—with 100% standard code and zero proprietary lock-in.",
    benefits: [
      {
        title: "Any Modern Framework",
        description: "First-class support for Next.js, Vite, React, Vue, Svelte, and Python.",
      },
      {
        title: "Standard Clean Code",
        description: "You own all code. Export standard TypeScript that runs on any infrastructure.",
      },
      {
        title: "Connect Any Database",
        description: "Direct connection to Postgres, Supabase, Redis, and custom API backends.",
      },
      {
        title: "Custom Toolchains",
        description: "Full compatibility with your custom linters, ESLint configs, and PostCSS plugins.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Choose Stack",
        description: "Select your preferred frontend, backend runtime, and database.",
      },
      {
        step: "02",
        title: "Auto Configured",
        description: "Compilers, bundlers, and packages are wired up automatically.",
      },
      {
        step: "03",
        title: "Code Freely",
        description: "Build normally with full access to standard npm and pip libraries.",
      },
    ],
    stats: [
      { label: "Frameworks", value: "30+" },
      { label: "Vendor Lock-in", value: "0%" },
      { label: "Runtimes", value: "Node, Python, Go" },
    ],
    accentColor: "from-purple-500 to-indigo-500",
    iconName: "Boxes",
    uiConfig: { isTechFreedom: true },
  },
  {
    slug: "figma-to-code",
    title: "Figma to Code",
    headline: "Turn Figma designs into production React code",
    subtitle: "Design → Production Components",
    badge: "Design to Code",
    actionText: "Preview Figma to code",
    shortDescription:
      "Turn Figma designs directly into live, production-ready React components.",
    keyHighlight: "Turn Figma designs directly into responsive, pixel-perfect React code.",
    simpleExplanation:
      "Paste a Figma link to generate clean, production-ready React and Tailwind components. No manual redlining, no style guesswork, and no hand-coding CSS.",
    benefits: [
      {
        title: "Pixel-Perfect Layouts",
        description: "Converts Figma Auto Layout into responsive Flexbox and Grid Tailwind code.",
      },
      {
        title: "Design Token Sync",
        description: "Extracts brand colors, typography, and spacing tokens automatically.",
      },
      {
        title: "Clean React Components",
        description: "Generates modular, readable TypeScript components with hover states.",
      },
      {
        title: "Responsive & Accessible",
        description: "Produces accessible markup that adapts seamlessly across all screen sizes.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Paste Figma Link",
        description: "Provide a Figma frame or component URL.",
      },
      {
        step: "02",
        title: "Auto Extract",
        description: "Wyrefy reads layout hierarchy, fonts, and design tokens.",
      },
      {
        step: "03",
        title: "Get React Code",
        description: "Export clean, responsive React components ready for your codebase.",
      },
    ],
    stats: [
      { label: "Visual Match", value: "100%" },
      { label: "Handoff Time", value: "Zero" },
      { label: "Styling", value: "Tailwind CSS" },
    ],
    accentColor: "from-amber-400 to-rose-500",
    iconName: "Sparkles",
    uiConfig: {},
  },
];

export function getFeatureBySlug(slug: string): FeatureDetail | undefined {
  return (
    FEATURES_DATA.find((f) => f.slug === slug) ||
    ARCHIVED_FEATURES.find((f) => f.slug === slug)
  );
}
