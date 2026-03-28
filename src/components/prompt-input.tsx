"use client";

import { useState, type FormEvent } from "react";

interface PromptInputProps {
  onSend: (prompt: string) => void;
  isLoading: boolean;
  placeholder?: string;
  suggestions?: string[];
}

export function PromptInput({
  onSend,
  isLoading,
  placeholder = "Describe the UI you want to generate...",
  suggestions = [],
}: PromptInputProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim() || isLoading) return;
    onSend(value.trim());
    setValue("");
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 relative group">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            disabled={isLoading}
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--input)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent disabled:opacity-50 shadow-[var(--shadow-sm)] transition-shadow duration-200 focus:shadow-[var(--shadow)]"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !value.trim()}
          className="px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-medium shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow)] disabled:opacity-50 disabled:shadow-none transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating
            </span>
          ) : (
            "Generate"
          )}
        </button>
      </form>
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => onSend(s)}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-full text-xs border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] hover:border-[var(--ring)]/30 transition-all duration-150 disabled:opacity-50 shadow-[var(--shadow-sm)]"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
