"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";
import { PageHeader } from "@/components/page-header";

const suggestions = [
  "Sales dashboard with revenue, orders, and conversion rate",
  "User analytics with signups, active users, and retention",
  "Server monitoring with CPU, memory, and request latency",
  "E-commerce overview with top products and daily revenue chart",
];

export default function DashboardPage() {
  const { spec, isStreaming, error, send, clear } = useUIStream({
    api: "/api/generate",
  });

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      <PageHeader
        icon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="oklch(0.55 0.2 250)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="9" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="12" width="7" height="9" rx="1" />
            <rect x="3" y="16" width="7" height="5" rx="1" />
          </svg>
        }
        title="Dashboard Generator"
        description="Describe the dashboard you need and AI will generate it using shadcn/ui components."
        accentColor="oklch(0.55 0.2 250)"
      />

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "dashboard" })}
        isLoading={isStreaming}
        placeholder="Describe your dashboard..."
        suggestions={suggestions}
      />

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900/50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={16}
            height={16}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error.message}
        </div>
      )}

      <SpecCard title={spec?.root ? "Generated Dashboard" : undefined}>
        <SpecRenderer
          spec={spec}
          loading={isStreaming}
          emptyMessage="Describe a dashboard above to generate it"
        />
      </SpecCard>

      {spec?.root && (
        <div className="flex gap-2">
          <button
            onClick={clear}
            className="px-4 py-2 text-sm font-medium rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] shadow-sm transition-colors"
          >
            Clear
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
              alert("Spec copied to clipboard!");
            }}
            className="px-4 py-2 text-sm font-medium rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] shadow-sm transition-colors"
          >
            Copy JSON Spec
          </button>
        </div>
      )}
    </div>
  );
}
