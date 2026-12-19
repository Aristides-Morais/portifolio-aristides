import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { experiences } from "@/data/experience";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Currículo (CV) — Aristides Morais",
  description:
    "Currículo profissional de Aristides Morais — Full-Stack Developer, Especialista em Excel Avançado e Suporte TI em Luanda.",
};

export default function ResumePage() {
  return (
    <section className="py-20 md:py-28 bg-[#171717]">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="CV"
              title="Currículo"
              description="Resumo objetivo das competências técnicas e experiência prática. Descarrega a versão PDF otimizada para impressão e triagem."
            />
            <a
              href={site.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#DC143C] hover:bg-[#B81032] text-white text-sm font-bold shadow-lg shadow-[#DC143C]/20 transition-all shrink-0"
            >
              <Download size={18} />
              Descarregar PDF
            </a>
          </div>
        </Reveal>

        <div className="max-w-3xl space-y-12 rounded-2xl border border-border bg-[#1F1F1F] p-6 md:p-10">
          <Reveal>
            <header className="pb-8 border-b border-border">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                {site.name}
              </h2>
              <p className="text-[#0C7A3F] font-semibold mt-1">{site.role}</p>
              <p className="text-sm text-[#B3B3B3] mt-1">{site.location}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-[#B3B3B3] hover:text-[#0C7A3F] transition-colors"
                >
                  {site.contact.email}
                </a>
                <a
                  href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B3B3B3] hover:text-[#DC143C] transition-colors"
                >
                  {site.contact.whatsappDisplay}
                </a>
                <a
                  href={site.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B3B3B3] hover:text-[#0C7A3F] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={site.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#B3B3B3] hover:text-[#0C7A3F] transition-colors"
                >
                  GitHub
                </a>
              </div>
            </header>
          </Reveal>

          <Reveal>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-4">
                Resumo Profissional
              </h3>
              <p className="text-[#B3B3B3] leading-relaxed text-pretty">
                Desenvolvedor Full-Stack e Especialista em Automação &amp; TI com
                experiência na criação de plataformas SaaS (React, Next.js,
                TypeScript, Node.js, PostgreSQL), sistemas locais offline
                (Python, Flask, SQLite), dashboards financeiros em Excel Avançado
                e suporte técnico empresarial em Luanda.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-5">
                Experiência
              </h3>
              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div key={i} className="border-l-2 border-[#0C7A3F] pl-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <p className="font-semibold text-white">{exp.role}</p>
                      <p className="text-xs font-mono text-[#DC143C]">
                        {exp.period}
                      </p>
                    </div>
                    <p className="text-sm text-[#8E8E8E] mt-1">
                      {exp.company} — {exp.location}
                    </p>
                    <p className="text-sm text-[#B3B3B3] mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-5">
                Competências Técnicas
              </h3>
              <div className="space-y-4">
                {skillCategories.map((cat) => (
                  <div key={cat.title}>
                    <p className="text-sm font-semibold text-white mb-1">
                      {cat.title}
                    </p>
                    <p className="text-sm text-[#B3B3B3]">
                      {cat.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-4">
                Idiomas
              </h3>
              <ul className="space-y-2 text-sm text-[#B3B3B3]">
                {site.languages.map((l) => (
                  <li key={l.name} className="flex gap-3">
                    <span className="text-white font-medium min-w-24">
                      {l.name}
                    </span>
                    <span>{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
