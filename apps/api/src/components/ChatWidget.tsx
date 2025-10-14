import { useEffect, useRef, useState } from "react";
import { btn, card, input } from "../lib/ui";

type Msg = { role: "user" | "assistant"; text: string; ts: number };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", text: "¡Hola! Soy el asistente de Hire-AI. ¿En qué te ayudo hoy?", ts: Date.now() }
  ]);
  const [text, setText] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [open, msgs]);

  async function send() {
    const value = text.trim();
    if (!value) return;
    setText("");
    const userMsg: Msg = { role: "user", text: value, ts: Date.now() };
    setMsgs((m) => [...m, userMsg]);

    // Placeholder de IA (aquí luego llamaremos a nuestra API AI)
    setTimeout(() => {
      const reply = fakeAIReply(value);
      setMsgs((m) => [...m, { role: "assistant", text: reply, ts: Date.now() }]);
    }, 350);
  }

  function fakeAIReply(input: string) {
    const lower = input.toLowerCase();
    if (lower.includes("aplicar") || lower.includes("apply")) {
      return "Para aplicar, abre la tarjeta del empleo y pulsa “Aplicar”. Si necesitas ayuda con tu CV, puedo guiarte.";
    }
    if (lower.includes("salario") || lower.includes("pago")) {
      return "Los rangos de salario están en cada oferta. Puedes filtrar por salario en el buscador.";
    }
    if (lower.includes("entrevista")) {
      return "Luego de postular, recursos humanos agenda entrevistas automáticamente. Te avisamos por email, SMS y en la plataforma.";
    }
    return "Entiendo. ¿Buscas una posición específica, ubicación o rango salarial? Puedo ayudarte a filtrar.";
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir asistente"
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-500 shadow-lg hover:opacity-90 focus:outline-none"
        style={{ display: open ? "none" : "inline-flex" }}
      />

      {/* Ventana de chat */}
      {open && (
        <div className={`fixed bottom-6 right-6 w-[360px] max-w-[92vw] ${card}`}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/60 dark:border-slate-800/60 backdrop-blur">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500" />
              <div className="text-sm font-semibold">Asistente Hire-AI</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className={btn.subtle}
              aria-label="Cerrar"
            >
              Cerrar
            </button>
          </div>

          <div ref={bodyRef} className="px-4 py-3 h-72 overflow-y-auto space-y-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] text-sm leading-relaxed px-3 py-2 rounded-2xl ${
                  m.role === "user"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 p-3 border-t border-slate-200/60 dark:border-slate-800/60">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e)=>{ if(e.key==="Enter") send(); }}
              placeholder="Escribe tu mensaje…"
              className={`${input} flex-1`}
            />
            <button onClick={send} className={btn.primary}>Enviar</button>
          </div>
        </div>
      )}
    </>
  );
}
