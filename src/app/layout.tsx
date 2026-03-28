import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "json-render Demo",
  description: "Demo app showcasing json-render generative UI framework",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 overflow-auto custom-scrollbar">{children}</main>
      </body>
    </html>
  );
}
