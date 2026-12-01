export type DemoStageId =
  | "plan"
  | "develop"
  | "preview"
  | "test"
  | "review"
  | "deploy";

export interface StageMeta {
  id: DemoStageId;
  number: string;
  label: string;
  title: string;
  inspectorSubtitle: string;
  aiActivity: string;
  inspectorSections: Array<{
    heading: string;
    items: Array<{
      label: string;
      value: string;
      tone?: "blue" | "emerald" | "amber" | "slate";
    }>;
  }>;
  outputs: string[];
}

export const DEMO_STAGES: StageMeta[] = [
  {
    id: "plan",
    number: "01",
    label: "Plan",
    title: "Plan Your Application",
    inspectorSubtitle: "Requirements, tech stack & AI roadmap",
    aiActivity: "Wyrefy AI is analyzing product requirements and generating your roadmap.",
    inspectorSections: [
      {
        heading: "Stack Selected",
        items: [
          { label: "Frontend", value: "Next.js 16", tone: "blue" },
          { label: "Styling", value: "Tailwind v4", tone: "blue" },
          { label: "Database", value: "PostgreSQL", tone: "slate" },
        ],
      },
      {
        heading: "Roadmap",
        items: [
          { label: "Core Auth & Roles", value: "Phase 1", tone: "emerald" },
          { label: "Analytics & Billing", value: "Phase 2", tone: "blue" },
          { label: "Testing & Launch", value: "Phase 3", tone: "slate" },
        ],
      },
    ],
    outputs: ["docs/requirements.md", "wyrefy.roadmap.json"],
  },
  {
    id: "develop",
    number: "02",
    label: "Develop",
    title: "Develop Your Application",
    inspectorSubtitle: "Files, APIs & database configuration",
    aiActivity: "Wyrefy AI is generating frontend components, APIs, and database models.",
    inspectorSections: [
      {
        heading: "Code Modules",
        items: [
          { label: "Dashboard UI", value: "Generated", tone: "emerald" },
          { label: "Billing API", value: "Generated", tone: "emerald" },
          { label: "Prisma Schema", value: "Synced", tone: "blue" },
        ],
      },
      {
        heading: "Active Files",
        items: [
          { label: "page.tsx", value: "+142 lines", tone: "blue" },
          { label: "route.ts", value: "+68 lines", tone: "blue" },
        ],
      },
    ],
    outputs: [
      "src/app/dashboard/page.tsx",
      "src/api/billing/route.ts",
      "prisma/schema.prisma",
    ],
  },
  {
    id: "preview",
    number: "03",
    label: "Preview",
    title: "Preview Your Application",
    inspectorSubtitle: "Live sandbox & responsive viewport",
    aiActivity: "Wyrefy AI is rendering the live PulseBoard application preview.",
    inspectorSections: [
      {
        heading: "Runtime",
        items: [
          { label: "Sandbox", value: "Running", tone: "emerald" },
          { label: "Latency", value: "24 ms", tone: "blue" },
          { label: "Hot Reload", value: "Enabled", tone: "emerald" },
        ],
      },
      {
        heading: "Viewport",
        items: [
          { label: "Desktop", value: "1440px", tone: "slate" },
          { label: "Tablet", value: "768px", tone: "slate" },
          { label: "Mobile", value: "390px", tone: "slate" },
        ],
      },
    ],
    outputs: ["https://preview.wyrefy.app/pulseboard"],
  },
  {
    id: "test",
    number: "04",
    label: "Test",
    title: "Test Your Application",
    inspectorSubtitle: "Automated test suite & error diagnostics",
    aiActivity: "Wyrefy AI is executing unit, API, and end-to-end test suites.",
    inspectorSections: [
      {
        heading: "Execution Summary",
        items: [
          { label: "Passed", value: "28 cases", tone: "emerald" },
          { label: "Failed", value: "1 case", tone: "amber" },
          { label: "Duration", value: "4.2s", tone: "slate" },
        ],
      },
      {
        heading: "Failed Assertion",
        items: [
          { label: "Suite", value: "Billing API", tone: "amber" },
          { label: "File", value: "route.ts:24", tone: "amber" },
        ],
      },
    ],
    outputs: ["tests/billing.spec.ts", "coverage/report.json"],
  },
  {
    id: "review",
    number: "05",
    label: "Review & Fix",
    title: "AI Review and Fix",
    inspectorSubtitle: "Issue explanation & verified patch",
    aiActivity: "Wyrefy AI is reviewing the failed test and applying a verified fix.",
    inspectorSections: [
      {
        heading: "Code Review",
        items: [
          { label: "Issue", value: "Seat limit check", tone: "amber" },
          { label: "Target", value: "billing/route.ts", tone: "blue" },
          { label: "Validation", value: "Re-test Ready", tone: "emerald" },
        ],
      },
    ],
    outputs: ["src/api/billing/route.ts (Patched)"],
  },
  {
    id: "deploy",
    number: "06",
    label: "Deploy",
    title: "Deploy Your Application",
    inspectorSubtitle: "Production checks & live launch",
    aiActivity: "Wyrefy AI is validating production checks and launching PulseBoard.",
    inspectorSections: [
      {
        heading: "Deployment",
        items: [
          { label: "Environment", value: "Production", tone: "blue" },
          { label: "Build Check", value: "Passed", tone: "emerald" },
          { label: "SSL & CDN", value: "Active", tone: "emerald" },
        ],
      },
    ],
    outputs: ["https://pulseboard.wyrefy.app"],
  },
];

export const SAMPLE_APP_IDEA =
  "Build PulseBoard, a SaaS analytics & billing portal with team roles and live revenue metrics.";

export const SAMPLE_FILES = [
  {
    id: "page",
    name: "src/app/dashboard/page.tsx",
    badge: "Frontend",
    code: `export default function DashboardPage() {
  const { metrics, plan } = usePulseBoard();
  return (
    <AppShell title="PulseBoard">
      <KpiGrid revenue={metrics.mrr} growth="+18.4%" />
      <RevenueChart data={metrics.series} />
    </AppShell>
  );
}`,
  },
  {
    id: "api",
    name: "src/api/billing/route.ts",
    badge: "Backend API",
    code: `export async function POST(req: Request) {
  const { seats, planId } = await req.json();
  if (seats < 1 || seats > 250) {
    return Response.json({ error: "Invalid seats" }, { status: 400 });
  }
  const sub = await billing.upgrade({ seats, planId });
  return Response.json({ ok: true, subscription: sub });
}`,
  },
  {
    id: "db",
    name: "prisma/schema.prisma",
    badge: "Database",
    code: `model Workspace {
  id        String   @id @default(cuid())
  name      String
  plan      String   @default("pro")
  seats     Int      @default(5)
  createdAt DateTime @default(now())
}`,
  },
];
