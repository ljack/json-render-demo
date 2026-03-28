"use client";

import { useUIStream } from "@json-render/react";
import { PromptInput } from "@/components/prompt-input";
import { SpecRenderer, SpecCard } from "@/components/spec-renderer";
import { PageHeader } from "@/components/page-header";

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
    <div className="p-8 space-y-6 animate-fade-in">
      <PageHeader
        icon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#16a34a"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
          </svg>
        }
        title="Form Builder"
        description="Describe a form and the AI will create it with inputs, validation, and actions."
        accentColor="#16a34a"
      />

      <PromptInput
        onSend={(prompt) => send(prompt, { mode: "form" })}
        isLoading={isStreaming}
        placeholder="Describe the form you need..."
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
            <circle cx={12} cy={12} r={10} />
            <line x1={12} y1={8} x2={12} y2={12} />
            <line x1={12} y1={16} x2={12.01} y2={16} />
          </svg>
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
