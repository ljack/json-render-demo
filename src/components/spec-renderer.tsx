"use client";

import { Renderer, JSONUIProvider, type ReactSpec } from "@json-render/react";
import { registry } from "@/lib/registry";
import { actionHandlers } from "@/lib/actions";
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
          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[var(--primary)] animate-bounce-dot" />
              <div className="h-2 w-2 rounded-full bg-[var(--primary)] animate-bounce-dot delay-150" />
              <div className="h-2 w-2 rounded-full bg-[var(--primary)] animate-bounce-dot delay-300" />
            </div>
            <span className="text-xs text-[var(--muted-foreground)]">Generating UI...</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 opacity-60">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
            <span>{emptyMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-in-fast">
      <JSONUIProvider
        registry={registry}
        initialState={spec.state}
        handlers={actionHandlers}
      >
        <Renderer
          spec={spec as ReactSpec<typeof import("@/lib/catalog").catalog>}
          registry={registry}
          loading={loading}
        />
      </JSONUIProvider>
    </div>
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
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-[var(--shadow-sm)]">
      {title && (
        <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--secondary)]/50">
          <h3 className="text-sm font-medium">{title}</h3>
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
