import Link from "next/link";

const demos = [
  {
    href: "/dashboard",
    title: "Dashboard",
    description:
      "Generate analytics dashboards from natural language. Describe metrics, charts, and KPIs.",
    tag: "AI",
    color: "from-blue-500/10 to-indigo-500/10",
    borderHover: "hover:border-blue-300 dark:hover:border-blue-700",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
    ),
  },
  {
    href: "/form-builder",
    title: "Form Builder",
    description:
      "Describe a form and the AI creates it with inputs, validation, and submit actions.",
    tag: "AI",
    color: "from-emerald-500/10 to-teal-500/10",
    borderHover: "hover:border-emerald-300 dark:hover:border-emerald-700",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
        <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
      </svg>
    ),
  },
  {
    href: "/landing-builder",
    title: "Landing Pages",
    description:
      "Build landing page sections from descriptions. Heroes, pricing tables, feature grids.",
    tag: "AI",
    color: "from-violet-500/10 to-purple-500/10",
    borderHover: "hover:border-violet-300 dark:hover:border-violet-700",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-violet-500">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
  {
    href: "/chat",
    title: "Chat UI",
    description:
      "Conversational interface where the AI responds with both text and rich UI components.",
    tag: "AI",
    color: "from-orange-500/10 to-amber-500/10",
    borderHover: "hover:border-orange-300 dark:hover:border-orange-700",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </svg>
    ),
  },
  {
    href: "/no-ai",
    title: "No AI",
    description:
      "Static demos rendering pre-defined JSON specs. Shows the rendering engine directly.",
    tag: "Static",
    color: "from-slate-500/10 to-gray-500/10",
    borderHover: "hover:border-slate-300 dark:hover:border-slate-600",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-fade-in">
      {/* Hero */}
      <div className="mb-10 relative">
        <div className="absolute -top-4 -left-4 w-32 h-32 bg-[var(--primary)] rounded-full opacity-[0.04] blur-3xl" />
        <div className="absolute top-8 right-0 w-48 h-48 bg-[var(--info)] rounded-full opacity-[0.04] blur-3xl" />
        <p className="text-xs font-medium text-[var(--primary)] tracking-widest uppercase mb-3">
          Generative UI Framework
        </p>
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          json-render Demo
        </h1>
        <p className="text-[var(--muted-foreground)] text-lg leading-relaxed max-w-2xl">
          AI creates user interfaces from natural language, constrained to a
          developer-defined component catalog with{" "}
          <span className="text-[var(--foreground)] font-medium">38 shadcn/ui components</span>.
        </p>
      </div>

      {/* Demo cards */}
      <div className="grid gap-3">
        {demos.map((demo, i) => (
          <Link
            key={demo.href}
            href={demo.href}
            className={`group block p-5 rounded-xl border border-[var(--border)] bg-[var(--card)] ${demo.borderHover} shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all duration-200 animate-fade-in`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2.5 rounded-lg bg-gradient-to-br ${demo.color} shrink-0`}>
                {demo.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-base font-semibold group-hover:text-[var(--primary)] transition-colors">
                    {demo.title}
                  </h2>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium tracking-wide uppercase ${
                    demo.tag === "AI"
                      ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                  }`}>
                    {demo.tag}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {demo.description}
                </p>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[var(--muted-foreground)] group-hover:text-[var(--primary)] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </div>
          </Link>
        ))}
      </div>

      {/* Setup note */}
      <div className="mt-8 p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-sm)]">
        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-md bg-[var(--warning)]/10 text-[var(--warning)] shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 16h.01M12 8v4M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0Z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium mb-0.5">Setup</p>
            <p className="text-sm text-[var(--muted-foreground)]">
              For AI-powered demos, set your{" "}
              <code className="font-mono text-xs bg-[var(--muted)] px-1.5 py-0.5 rounded">
                OPENROUTER_API_KEY
              </code>{" "}
              in{" "}
              <code className="font-mono text-xs bg-[var(--muted)] px-1.5 py-0.5 rounded">
                .env.local
              </code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
