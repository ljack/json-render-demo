import Link from "next/link";

const demos = [
  {
    href: "/dashboard",
    title: "Dashboard",
    description:
      "Generate analytics dashboards from natural language. Describe metrics, charts, and KPIs — the AI builds a complete dashboard.",
    tag: "AI",
  },
  {
    href: "/form-builder",
    title: "Form Builder",
    description:
      "Describe a form and the AI creates it with inputs, validation, and submit actions. Great for quick prototyping.",
    tag: "AI",
  },
  {
    href: "/landing-builder",
    title: "Landing Pages",
    description:
      "Build landing page sections from descriptions. Heroes, pricing tables, feature grids, testimonials — all generated.",
    tag: "AI",
  },
  {
    href: "/chat",
    title: "Chat UI",
    description:
      "Conversational interface where the AI responds with both text and rich UI components inline.",
    tag: "AI",
  },
  {
    href: "/no-ai",
    title: "No AI",
    description:
      "Static demos rendering pre-defined JSON specs. Shows how json-render works without any AI integration.",
    tag: "Static",
  },
];

export default function Home() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          json-render Demo
        </h1>
        <p className="text-[var(--muted-foreground)] text-lg">
          A generative UI framework that lets AI create user interfaces from
          natural language, constrained to a developer-defined component catalog.
        </p>
      </div>

      <div className="grid gap-4">
        {demos.map((demo) => (
          <Link
            key={demo.href}
            href={demo.href}
            className="block p-5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--ring)] transition-colors group"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold group-hover:text-[var(--primary)] transition-colors">
                  {demo.title}
                </h2>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">
                  {demo.description}
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] shrink-0 ml-4">
                {demo.tag}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 p-4 rounded-lg bg-[var(--secondary)] text-sm">
        <p className="font-medium mb-1">Setup</p>
        <p className="text-[var(--muted-foreground)]">
          For AI-powered demos, set your <code className="font-mono text-xs bg-[var(--muted)] px-1 py-0.5 rounded">OPENAI_API_KEY</code> in{" "}
          <code className="font-mono text-xs bg-[var(--muted)] px-1 py-0.5 rounded">.env.local</code>
        </p>
      </div>
    </div>
  );
}
