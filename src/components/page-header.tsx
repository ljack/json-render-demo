import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  icon: ReactNode;
  accentColor?: string;
}

export function PageHeader({ title, description, icon, accentColor = "var(--primary)" }: PageHeaderProps) {
  return (
    <div className="relative mb-6">
      <div
        className="absolute -top-4 -left-4 w-24 h-24 rounded-full opacity-[0.06] blur-2xl"
        style={{ background: accentColor }}
      />
      <div className="flex items-start gap-3">
        <div
          className="p-2 rounded-lg shrink-0"
          style={{ background: `color-mix(in oklch, ${accentColor}, transparent 90%)` }}
        >
          {icon}
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
