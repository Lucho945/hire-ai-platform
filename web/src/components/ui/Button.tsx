import { ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary"|"outline"|"subtle"; size?: "sm"|"md" };
const base = "inline-flex items-center justify-center rounded-xl font-medium transition";
const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm" };
const variants = {
  primary: "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90",
  outline: "border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800",
  subtle:  "border border-slate-300 dark:border-slate-700"
};
export default function Button({ variant="primary", size="md", className="", ...p }: Props) {
  return <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...p} />;
}
