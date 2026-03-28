"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { useChatUI } from "@json-render/react";
import { SpecRenderer } from "@/components/spec-renderer";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, isStreaming, error, send, clear } = useChatUI({
    api: "/api/chat",
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    send(input.trim());
    setInput("");
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-sm)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-orange-500/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">Chat UI</h1>
              <p className="text-[11px] text-[var(--muted-foreground)]">
                AI responds with text and rich UI components
              </p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clear}
              className="px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] hover:bg-[var(--accent)] transition-colors shadow-[var(--shadow-sm)]"
            >
              Clear chat
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-6 space-y-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
            <div className="p-3 rounded-xl bg-[var(--muted)] mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--muted-foreground)]">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                <path d="M8 12h.01M12 12h.01M16 12h.01" />
              </svg>
            </div>
            <p className="text-[var(--muted-foreground)] text-sm mb-1 font-medium">
              Start a conversation
            </p>
            <p className="text-[var(--muted-foreground)] text-xs mb-5 max-w-sm">
              Ask the AI to build UI components or have a chat. It can respond with rich, interactive interfaces.
            </p>
            <div className="flex flex-wrap gap-2 justify-center max-w-lg">
              {[
                "Build a user profile card",
                "Create a todo list app",
                "Show me a pricing table",
                "Make a settings form",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => send(suggestion)}
                  disabled={isStreaming}
                  className="px-3 py-1.5 text-xs rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] hover:border-[var(--ring)]/30 transition-all duration-150 disabled:opacity-50 shadow-[var(--shadow-sm)]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, i) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} ${
              message.role === "user" ? "animate-slide-in-right" : "animate-slide-in-left"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl ${
                message.role === "user"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] px-4 py-2.5 shadow-[var(--shadow)]"
                  : "bg-[var(--card)] border border-[var(--border)] px-4 py-3 shadow-[var(--shadow-sm)]"
              }`}
            >
              {message.text && (
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.text}</p>
              )}
              {message.spec && message.spec.root && (
                <div className={message.text ? "mt-3 pt-3 border-t border-[var(--border)]/20" : ""}>
                  <SpecRenderer spec={message.spec} />
                </div>
              )}
              {message.role === "assistant" &&
                !message.text &&
                !message.spec?.root &&
                isStreaming && (
                  <div className="flex items-center gap-1.5 py-1">
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce-dot" />
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce-dot delay-150" />
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce-dot delay-300" />
                  </div>
                )}
            </div>
          </div>
        ))}

        {error && (
          <div className="p-3 rounded-xl bg-[var(--destructive)]/5 border border-[var(--destructive)]/20 text-sm flex items-start gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--destructive)] shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span className="text-[var(--destructive)]">{error.message}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--card)]">
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-3xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the AI to build something..."
            disabled={isStreaming}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--input)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent disabled:opacity-50 shadow-[var(--shadow-sm)] transition-shadow"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            className="px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-medium shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow)] disabled:opacity-50 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
