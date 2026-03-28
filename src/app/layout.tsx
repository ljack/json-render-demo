import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "json-render Demo",
  description: "Demo app showcasing json-render generative UI framework",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/form-builder", label: "Form Builder" },
  { href: "/landing-builder", label: "Landing Pages" },
  { href: "/chat", label: "Chat UI" },
  { href: "/no-ai", label: "No AI" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex">
        <aside className="w-56 shrink-0 border-r border-[var(--border)] bg-[var(--card)] flex flex-col">
          <div className="p-4 border-b border-[var(--border)]">
            <h1 className="text-lg font-bold tracking-tight">json-render</h1>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
              Generative UI demos
            </p>
          </div>
          <nav className="flex-1 p-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 rounded-md text-sm hover:bg-[var(--accent)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-[var(--border)] text-xs text-[var(--muted-foreground)]">
            Powered by{" "}
            <a
              href="https://github.com/vercel-labs/json-render"
              className="underline"
              target="_blank"
              rel="noopener"
            >
              @json-render
            </a>
          </div>
        </aside>
        <main className="flex-1 overflow-auto">{children}</main>
      </body>
    </html>
  );
}
