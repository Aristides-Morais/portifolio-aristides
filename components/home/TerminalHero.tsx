"use client";

import { useEffect, useState } from "react";

const lines = [
  { prompt: "$", text: "whoami", delay: 0 },
  { prompt: ">", text: "aristides-morais (Luanda, Angola)", delay: 350 },
  { prompt: "$", text: "cat especialidades.json", delay: 800 },
  {
    prompt: ">",
    text: '{ "web": ["Next.js", "React", "TypeScript", "Node.js"] }',
    delay: 1200,
  },
  {
    prompt: ">",
    text: '{ "sistemas": ["Python", "Flask", "PostgreSQL", "SQLite"] }',
    delay: 1600,
  },
  {
    prompt: ">",
    text: '{ "office": ["Excel Avançado", "Dashboards Kz", "Word"] }',
    delay: 2000,
  },
  {
    prompt: ">",
    text: '{ "suporte": ["Windows", "Instalação Software", "TI"] }',
    delay: 2400,
  },
  { prompt: "$", text: "status --work", delay: 2850 },
  {
    prompt: ">",
    text: "disponível para projetos, consultoria e emprego ✓",
    delay: 3250,
  },
];

export function TerminalHero() {
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduce) {
      const timer = setTimeout(() => setVisible(lines.length), 0);
      return () => clearTimeout(timer);
    }

    const timers = lines.map((l, i) =>
      setTimeout(() => setVisible(i + 1), l.delay + 250)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="rounded-xl border border-[#0C7A3F]/50 bg-[#1F1F1F] overflow-hidden shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-border bg-[#171717]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#DC143C]" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-[#0C7A3F]" />
          <span className="ml-3 text-xs md:text-sm font-mono text-[#B3B3B3]">
            aristides@luanda — perfil
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#0C7A3F] hidden sm:inline">
          bash
        </span>
      </div>

      <div className="p-5 md:p-6 font-mono text-sm md:text-[15px] leading-relaxed space-y-2.5 min-h-[360px] overflow-x-auto">
        {lines.slice(0, visible).map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-[#0C7A3F] font-bold select-none shrink-0">
              {l.prompt}
            </span>
            <span
              className={
                l.text.includes("disponível")
                  ? "text-[#DC143C] font-semibold"
                  : l.prompt === ">"
                  ? "text-[#B3B3B3]"
                  : "text-white font-medium"
              }
            >
              {l.text}
            </span>
          </div>
        ))}
        {visible < lines.length && (
          <span className="inline-block w-2.5 h-5 bg-[#DC143C] align-middle animate-pulse" />
        )}
      </div>
    </div>
  );
}
