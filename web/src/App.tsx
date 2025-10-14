import { useEffect, useMemo, useState } from "react";
import ChatWidget from "./components/ChatWidget";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import Select from "./components/ui/Select";
import Card from "./components/ui/Card";
import Modal from "./components/ui/Modal";
import ToastProvider, { useToast } from "./components/toast/ToastProvider";

type Job = { id:number; title:string; location:string; shift:string; salary:number; };

function TopBar() {
  const [dark, setDark] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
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
        <Button variant="outline" size="sm" onClick={() => setDark(v=>!v)}>{dark ? "Light" : "Dark"}</Button>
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
            <Button>Crear cuenta</Button>
            <Button variant="outline">Ver demo</Button>
          </div>
        </div>
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4">
              <div className="text-xs text-slate-500">AI Match</div>
              <div className="mt-2 text-2xl font-semibold">87%</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Candidate fit</div>
            </Card>
            <Card className="p-4">
              <div className="text-xs text-slate-500">Time & Attendance</div>
              <div className="mt-2 text-2xl font-semibold">On</div>
              <div className="text-xs text-cyan-600 dark:text-cyan-400 mt-1">Punch-in ready</div>
            </Card>
            <Card className="p-4">
              <div className="text-xs text-slate-500">Onboarding</div>
              <div className="mt-2 text-2xl font-semibold">Docs</div>
              <div className="text-xs text-amber-600 dark:text-amber-400 mt-1">I-9 / W-4</div>
            </Card>
            <Card className="p-4">
              <div className="text-xs text-slate-500">Payroll</div>
              <div className="mt-2 text-2xl font-semibold">$</div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">ACH / Paystubs</div>
            </Card>
          </div>
        </Card>
      </div>
    </section>
  );
}

function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  useEffect(() => {
    fetch("http://localhost:4000/api/jobs")
      .then(r => r.json())
      .then(setJobs)
      .catch(() => setJobs([]));
  }, []);
  return jobs;
}

function Filters({ onChange }:{ onChange: (q: Record<string, string|number>)=>void }) {
  const [salary, setSalary] = useState(22);
  const [shift, setShift] = useState<string>("");
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");

  useEffect(()=>{ onChange({ salaryMin: salary }); },[salary]);
  useEffect(()=>{ onChange({ shift }); },[shift]);
  useEffect(()=>{ onChange({ q }); },[q]);
  useEffect(()=>{ onChange({ location: loc }); },[loc]);

  const chips = ["Día", "Noche", "Fines de semana"];

  return (
    <section className="max-w-6xl mx-auto px-4 pb-10">
      <div className="grid md:grid-cols-5 gap-3">
        <Input placeholder="Palabra clave" value={q} onChange={e=>setQ(e.target.value)}/>
        <Input placeholder="Ubicación" value={loc} onChange={e=>setLoc(e.target.value)}/>
        <Select value={shift} onChange={e=>setShift(e.target.value)}>
          <option value="">Turno</option>
          {chips.map(c => <option key={c} value={c}>{c}</option>)}
        </Select>
        <div className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 text-sm">
          <div className="flex items-center justify-between">
            <span>Salario ≥</span><span>${salary}/h</span>
          </div>
          <input type="range" min={12} max={40} step={1} value={salary} onChange={e=>setSalary(parseInt(e.target.value))} className="w-full mt-2 accent-cyan-500"/>
        </div>
        <Button variant="outline" onClick={()=>{ setQ(""); setLoc(""); setShift(""); setSalary(22); onChange({ q:"", location:"", shift:"", salaryMin:22 }); }}>
          Limpiar
        </Button>
      </div>

      {/* Chips de turno */}
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map(c => (
          <button
            key={c}
            onClick={()=> setShift(s => s===c ? "" : c)}
            className={`px-3 py-1.5 rounded-lg border text-xs ${shift===c ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
          >
            {c}
          </button>
        ))}
      </div>
    </section>
  );
}

function JobList({ items, onOpen }:{ items: Job[]; onOpen:(j:Job)=>void }) {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(j => (
        <Card key={j.id} className="p-4">
          <div className="text-sm text-slate-500">{j.location} • {j.shift}</div>
          <h3 className="mt-1 font-semibold">{j.title}</h3>
          <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">USD ${j.salary}/h</div>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" size="sm" onClick={()=>onOpen(j)}>Detalles</Button>
            <Button size="sm" onClick={()=>onOpen(j)}>Aplicar</Button>
          </div>
        </Card>
      ))}
    </section>
  );
}

function Footer() {
  return (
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
  );
}

function AppInner(){
  const jobs = useJobs();
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [selected, setSelected] = useState<Job | null>(null);
  const { toast } = useToast();

  const filtered = useMemo(()=> {
    return jobs.filter(j => {
      const q = (filters.q||"").toLowerCase().trim();
      const loc = (filters.location||"").toLowerCase().trim();
      const shift = (filters.shift||"").toLowerCase();
      const salaryMin = Number(filters.salaryMin||0);
      const okQ = !q || j.title.toLowerCase().includes(q);
      const okLoc = !loc || j.location.toLowerCase().includes(loc);
      const okShift = !shift || j.shift.toLowerCase().includes(shift);
      const okSal = !salaryMin || j.salary >= salaryMin;
      return okQ && okLoc && okShift && okSal;
    });
  }, [jobs, filters]);

  function applyTo(job: Job){
    toast("Tu aplicación fue enviada.", job.title);
    setSelected(null);
  }

  return (
    <>
      <TopBar/>
      <Hero/>
      <Filters onChange={(q)=>setFilters((p)=>({ ...p, ...q }))}/>
      <JobList items={filtered} onOpen={setSelected}/>
      <Footer/>

      {/* Modal detalles */}
      <Modal open={!!selected} onClose={()=>setSelected(null)} title={selected?.title}>
        <div className="text-sm text-slate-500">{selected?.location} • {selected?.shift}</div>
        <div className="mt-2">Salario: <b>USD ${selected?.salary}/h</b></div>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          Descripción breve del rol. Requisitos, horario, beneficios y proceso de selección.
        </p>
        <div className="mt-6 flex gap-2">
          <Button onClick={()=>applyTo(selected!)}>Aplicar</Button>
          <Button variant="outline" onClick={()=>setSelected(null)}>Cerrar</Button>
        </div>
      </Modal>

      {/* Chat */}
      <ChatWidget/>
    </>
  );
}

export default function App(){
  return (
    <ToastProvider>
      <div className="min-h-dvh flex flex-col">
        <AppInner/>
      </div>
    </ToastProvider>
  );
}
