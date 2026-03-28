"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";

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
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Generator</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Describe the dashboard you need and AI will generate it using shadcn/ui components.
        </p>
      </div>

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "dashboard" })}
        isLoading={isStreaming}
        placeholder="Describe your dashboard..."
        suggestions={suggestions}
      />

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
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
            className="px-3 py-1.5 text-sm rounded-md border border-[var(--border)] hover:bg-[var(--accent)] transition-colors"
          >
            Clear
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
              alert("Spec copied to clipboard!");
            }}
            className="px-3 py-1.5 text-sm rounded-md border border-[var(--border)] hover:bg-[var(--accent)] transition-colors"
          >
            Copy JSON Spec
          </button>
        </div>
      )}
    </div>
  );
}
