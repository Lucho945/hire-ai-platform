import { ReactNode } from "react";
export default function Card({ children, className="" }: {children: ReactNode; className?: string}) {
  return <div className={`rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/50 shadow-sm ${className}`}>{children}</div>;
}
