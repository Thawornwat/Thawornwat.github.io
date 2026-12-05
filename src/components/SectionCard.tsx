import type { ReactNode } from "react";

interface SectionCardProps {
  id: string;
  title: string;
  subtitle?: string;
  icon: ReactNode;
  children: ReactNode;
}

export function SectionCard({ id, title, subtitle, icon, children }: SectionCardProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 rounded-2xl border border-emerald-500/20 bg-zinc-900/80 p-6 shadow-lg shadow-black/40 transition-colors hover:border-emerald-500/35 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
          {icon}
        </div>
        <div>
          <h2 className="text-xl font-bold text-zinc-50">{title}</h2>
          {subtitle && <p className="text-xs font-medium text-emerald-400/80">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}
