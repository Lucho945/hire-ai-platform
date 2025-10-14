import { createContext, useCallback, useContext, useMemo, useState } from "react";

type Toast = { id: number; title?: string; message: string };
type Ctx = { toast: (message: string, title?: string)=>void };
const ToastCtx = createContext<Ctx>({ toast: () => {} });

export function useToast(){ return useContext(ToastCtx); }

export default function ToastProvider({ children }:{ children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const toast = useCallback((message: string, title?: string) => {
    const id = Date.now() + Math.random();
    setItems(s => [...s, { id, title, message }]);
    setTimeout(() => setItems(s => s.filter(t => t.id !== id)), 3000);
  }, []);
  const value = useMemo(()=>({ toast }),[toast]);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 space-y-2 z-50">
        {items.map(t=>(
          <div key={t.id} className="rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white/90 dark:bg-slate-900/90 shadow px-4 py-3 min-w-[260px] text-sm">
            {t.title && <div className="font-semibold mb-0.5">{t.title}</div>}
            <div className="text-slate-700 dark:text-slate-200">{t.message}</div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
