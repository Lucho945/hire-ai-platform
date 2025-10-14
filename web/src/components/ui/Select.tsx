import { SelectHTMLAttributes } from "react";
const cls = "px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 text-sm outline-none focus:ring-2 focus:ring-cyan-400/50";
export default function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cls + (props.className ? " " + props.className : "")} />;
}
