"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";
import { PageHeader } from "@/components/page-header";

const suggestions = [
  "Hero section with headline, subtitle, and CTA buttons",
  "Pricing table with 3 tiers: free, pro, and enterprise",
  "Feature grid with 6 features, each with icon and description",
  "Testimonials section with 3 customer quotes and ratings",
];

export default function LandingBuilderPage() {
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
            stroke="rgb(168, 85, 247)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M10 4v4" />
            <path d="M2 8h20" />
            <path d="M6 4v4" />
          </svg>
        }
        title="Landing Page Builder"
        description="Generate landing page sections from descriptions. Heroes, pricing, features, and more."
        accentColor="rgb(168, 85, 247)"
      />

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "landing" })}
        isLoading={isStreaming}
        placeholder="Describe a landing page section..."
        suggestions={suggestions}
      />

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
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

      <SpecCard title={spec?.root ? "Generated Section" : undefined}>
        <SpecRenderer
          spec={spec}
          loading={isStreaming}
          emptyMessage="Describe a landing page section above to generate it"
        />
      </SpecCard>

      {spec?.root && (
        <div className="flex gap-2">
          <button
            onClick={clear}
            className="px-4 py-2 text-sm rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] shadow-sm transition-colors"
          >
            Clear
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(spec, null, 2));
              alert("Spec copied to clipboard!");
            }}
            className="px-4 py-2 text-sm rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] shadow-sm transition-colors"
          >
            Copy JSON Spec
          </button>
        </div>
      )}
    </div>
  );
}
