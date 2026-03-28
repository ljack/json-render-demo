"use client";

import { Renderer, JSONUIProvider } from "@json-render/react";
import { registry } from "@/lib/registry";
import type { ReactNode } from "react";

interface SpecRendererProps {
  spec: { root: string; elements: Record<string, unknown>; state?: Record<string, unknown> } | null;
  loading?: boolean;
  emptyMessage?: string;
}

export function SpecRenderer({ spec, loading, emptyMessage = "Generated UI will appear here" }: SpecRendererProps) {
  if (!spec || !spec.root) {
    return (
      <div className="flex items-center justify-center h-full min-h-[200px] text-[var(--muted-foreground)] text-sm">
        {loading ? (
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
            Generating UI...
          </div>
        ) : (
          emptyMessage
        )}
      </div>
    );
  }

  return (
    <JSONUIProvider
      registry={registry}
      initialState={spec.state}
      handlers={{
        submit_form: async (params) => {
          console.log("Form submitted:", params);
          alert("Form submitted! Check console.");
        },
        export_data: async (params) => {
          console.log("Export:", params);
          alert("Export requested!");
        },
        navigate: async (params) => {
          console.log("Navigate:", params);
        },
        show_details: async (params) => {
          console.log("Details:", params);
          alert(`Details: ${JSON.stringify(params, null, 2)}`);
        },
      }}
    >
      <Renderer
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        spec={spec as any}
        registry={registry}
        loading={loading}
      />
    </JSONUIProvider>
  );
}

export function SpecCard({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      {title && (
        <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--secondary)]">
          <h3 className="text-sm font-medium">{title}</h3>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}
