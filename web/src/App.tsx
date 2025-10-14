import { useEffect, useState } from "react";

function TopBar() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-20 w-full border-b border-slate-200/60 dark:border-slate-800/60 backdrop-blur bg-white/70 dark:bg-slate-900/60">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 shadow" />
          <span className="font-semibold tracking-tight">Hire-AI</span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Jobs</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Candidates</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">HR Suite</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white">Reports</a>
        </nav>
        <button
          onClick={() => setDark((v) => !v)}
          className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
            Contrata con <span className="bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">Inteligencia</span>
          </h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Reclutamiento, onboarding, asistencia y nómina—todo en un solo lugar, con IA propietaria.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90" href="#">
              Crear cuenta
            </a>
            <a className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800" href="#">
              Ver demo
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-6 bg-white/60 dark:bg-slate-900/40 shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-xs text-slate-500">AI Match</div>
              <div className="mt-2 text-2xl font-semibold">87%</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Candidate fit</div>
            </div>
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-xs text-slate-500">Time & Attendance</div>
              <div className="mt-2 text-2xl font-semibold">On</div>
              <div className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">Punch-in ready</div>
            </div>
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-xs text-slate-500">Onboarding</div>
              <div className="mt-2 text-2xl font-semibold">Docs</div>
              <div className="text-xs text-amber-600 dark:text-amber-400 mt-1">I-9 / W-4</div>
            </div>
            <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-xs text-slate-500">Payroll</div>
              <div className="mt-2 text-2xl font-semibold">$</div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">ACH / Paystubs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JobFilters({ onChange }: { onChange: (q: Record<string,string>) => void }) {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-10">
      <div className="grid md:grid-cols-5 gap-3">
        <input onChange={(e)=>onChange({ q: e.target.value })} placeholder="Palabra clave" className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50" />
        <input onChange={(e)=>onChange({ location: e.target.value })} placeholder="Ubicación" className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50" />
        <select onChange={(e)=>onChange({ shift: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50">
          <option value="">Turno</option>
          <option>Día</option>
          <option>Noche</option>
          <option>Fines de semana</option>
        </select>
        <select onChange={(e)=>onChange({ salary: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50">
          <option value="">Salario</option>
          <option>15–18</option>
          <option>18–22</option>
          <option>22–28</option>
          <option>28+</option>
        </select>
        <button className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">Buscar</button>
      </div>
    </section>
  );
}

type Job = { id:number; title:string; location:string; shift:string; salary:string; };

function JobList({ items }: { items: Job[] }) {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(j => (
        <article key={j.id} className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-4 bg-white/70 dark:bg-slate-900/50">
          <div className="text-sm text-slate-500">{j.location} • {j.shift}</div>
          <h3 className="mt-1 font-semibold">{j.title}</h3>
          <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">USD ${j.salary}/h</div>
          <div className="mt-4 flex gap-2">
            <button className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">Detalles</button>
            <button className="px-3 py-1.5 text-xs rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">Aplicar</button>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function App() {
  const [filters, setFilters] = useState<Record<string,string>>({});
  const [jobs] = useState<Job[]>([
    { id:1, title:"Reach Truck Operator", location:"Miami, FL", shift:"Noche", salary:"22" },
    { id:2, title:"Forklift Operator",    location:"Orlando, FL", shift:"Día",   salary:"20" },
    { id:3, title:"Warehouse Associate",  location:"Tampa, FL",   shift:"Día",   salary:"18" },
  ]);

  const filtered = jobs.filter(j => {
    const q = (filters.q||"").toLowerCase();
    const loc = (filters.location||"").toLowerCase();
    const shift = (filters.shift||"").toLowerCase();
    const sal = filters.salary || "";
    const okQ = !q || j.title.toLowerCase().includes(q);
    const okLoc = !loc || j.location.toLowerCase().includes(loc);
    const okShift = !shift || j.shift.toLowerCase().includes(shift);
    const okSal = !sal || (
      (sal==="15–18" && Number(j.salary) >= 15 && Number(j.salary) <= 18) ||
      (sal==="18–22" && Number(j.salary) > 18 && Number(j.salary) <= 22) ||
      (sal==="22–28" && Number(j.salary) > 22 && Number(j.salary) <= 28) ||
      (sal==="28+"   && Number(j.salary) >= 28)
    );
    return okQ && okLoc && okShift && okSal;
  });

  return (
    <div className="min-h-dvh flex flex-col">
      <TopBar />
      <Hero />
      <JobFilters onChange={(q)=>setFilters(prev=>({...prev, ...q}))}/>
      <JobList items={filtered}/>
      <footer className="mt-auto border-t border-slate-200/60 dark:border-slate-800/60 py-10">
        <div className="max-w-6xl mx-auto px-4 text-xs text-slate-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} Hire-AI</span>
          <nav className="flex gap-4">
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-200">Privacidad</a>
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-200">Términos</a>
            <a href="#" className="hover:text-slate-700 dark:hover:text-slate-200">Contacto</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
