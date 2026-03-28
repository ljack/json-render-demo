"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";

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
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Landing Page Builder
        </h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Generate landing page sections from descriptions. Heroes, pricing, features, and more.
        </p>
      </div>

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "landing" })}
        isLoading={isStreaming}
        placeholder="Describe a landing page section..."
        suggestions={suggestions}
      />

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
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
