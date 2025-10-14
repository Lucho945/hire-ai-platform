import { ReactNode, useEffect } from "react";
import Button from "./Button";

export default function Modal({ open, onClose, title, children }:{
  open: boolean; onClose: ()=>void; title?: string; children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative w-[min(680px,92vw)] rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 shadow-lg">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/60 dark:border-slate-800/60">
          <h3 className="font-semibold">{title}</h3>
          <Button variant="subtle" size="sm" onClick={onClose}>Cerrar</Button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
