"use client";

import { useEffect, useState } from "react";

const lines = [
  { prompt: "$", text: "quem sou eu", delay: 0 },
  { prompt: ">", text: "aristides-morais", delay: 400 },
  { prompt: "$", text: "ler perfil.json", delay: 900 },
  { prompt: ">", text: '{ "função": "Full-Stack Developer & TI" }', delay: 1300 },
  { prompt: ">", text: '{ "localização": "Luanda, Angola" }', delay: 1700 },
  { prompt: ">", text: '{ "dev": ["Next.js", "TypeScript", "Python"] }', delay: 2100 },
  { prompt: ">", text: '{ "office": ["Excel Avançado", "Dashboards", "Suporte TI"] }', delay: 2500 },
  { prompt: "$", text: "estado", delay: 2900 },
  { prompt: ">", text: "disponível para projetos e oportunidades ✓", delay: 3300 },
];

export function TerminalHero() {
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timers = reduce
      ? [setTimeout(() => setVisible(lines.length), 0)]
      : lines.map((l, i) =>
          setTimeout(() => setVisible(i + 1), l.delay + 300)
        );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="rounded-xl border border-[#0C7A3F]/40 bg-[#1F1F1F] overflow-hidden shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-[#171717]">
        <span className="w-3 h-3 rounded-full bg-[#DC143C]" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-[#0C7A3F]" />
        <span className="ml-3 text-xs font-mono text-[#B3B3B3]">
          aristides@dev — terminal
        </span>
      </div>
      <div className="p-4 md:p-5 font-mono text-xs md:text-sm leading-relaxed min-h-85 overflow-x-auto">
        {lines.slice(0, visible).map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-[#0C7A3F] font-bold select-none shrink-0">
              {l.prompt}
            </span>
            <span
              className={
                l.text.includes("disponível")
                  ? "text-[#DC143C] font-medium"
                  : l.prompt === ">"
                  ? "text-[#B3B3B3]"
                  : "text-white"
              }
            >
              {l.text}
            </span>
          </div>
        ))}
        {visible < lines.length && (
          <span className="inline-block w-2 h-4 bg-[#DC143C] align-middle animate-pulse" />
        )}
      </div>
    </div>
  );
}
