"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";

const suggestions = [
  "Contact form with name, email, phone, and message",
  "User registration with email validation and password strength",
  "Job application form with resume upload and experience fields",
  "Feedback survey with rating, category dropdown, and comments",
];

export default function FormBuilderPage() {
  const { spec, isStreaming, error, send, clear } = useUIStream({
    api: "/api/generate",
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Form Builder</h1>
        <p className="text-sm text-[var(--muted-foreground)] mt-1">
          Describe a form and the AI will create it with inputs, validation, and actions.
        </p>
      </div>

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "form" })}
        isLoading={isStreaming}
        placeholder="Describe the form you need..."
        suggestions={suggestions}
      />

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error.message}
        </div>
      )}

      <SpecCard title={spec?.root ? "Generated Form" : undefined}>
        <SpecRenderer
          spec={spec}
          loading={isStreaming}
          emptyMessage="Describe a form above to generate it"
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
