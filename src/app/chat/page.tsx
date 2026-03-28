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
      <div className="p-4 border-b border-[var(--border)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Chat UI</h1>
            <p className="text-xs text-[var(--muted-foreground)]">
              AI responds with both text and rich UI components
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clear}
              className="px-3 py-1.5 text-xs rounded-md border border-[var(--border)] hover:bg-[var(--accent)] transition-colors"
            >
              Clear chat
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <p className="text-[var(--muted-foreground)] text-sm mb-4">
              Ask the AI to build UI components or have a conversation.
            </p>
            <div className="flex flex-wrap gap-2 justify-center max-w-lg">
              {[
                "Build a user profile card",
                "Create a todo list app",
                "Show me a pricing table",
                "Make a settings form with toggles",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => send(suggestion)}
                  disabled={isStreaming}
                  className="px-3 py-1.5 text-xs rounded-full border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] transition-colors disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg ${
                message.role === "user"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] px-4 py-2.5"
                  : "bg-[var(--card)] border border-[var(--border)] px-4 py-3"
              }`}
            >
              {message.text && (
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
              )}
              {message.spec && message.spec.root && (
                <div className={message.text ? "mt-3" : ""}>
                  <SpecRenderer spec={message.spec} />
                </div>
              )}
              {message.role === "assistant" &&
                !message.text &&
                !message.spec?.root &&
                isStreaming && (
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce [animation-delay:0ms]" />
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce [animation-delay:150ms]" />
                    <div className="h-2 w-2 rounded-full bg-[var(--muted-foreground)] animate-bounce [animation-delay:300ms]" />
                  </div>
                )}
            </div>
          </div>
        ))}

        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
            {error.message}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-[var(--border)]">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the AI to build something..."
            disabled={isStreaming}
            className="flex-1 px-4 py-2.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)] disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            className="px-5 py-2.5 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
