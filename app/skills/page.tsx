import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills & Competências — Aristides Morais",
  description:
    "Competências técnicas em Desenvolvimento Full-Stack (Next.js, Node.js, Python), Excel Avançado, Dashboards e Suporte TI em Luanda.",
  keywords: [
    "Skills Full-Stack Angola",
    "Excel Avançado Luanda",
    "Desenvolvedor React Python",
    "Suporte Técnico Informática Luanda",
  ],
};

export default function SkillsPage() {
  return (
    <section className="py-20 md:py-28 bg-[#171717]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Competências"
            title="Skills & Ferramentas"
            description="Tecnologias de programação, automação em Excel e suporte técnico que utilizo para resolver problemas reais — escolhidas pela adequação ao negócio."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.05}>
              <div className="rounded-xl border border-border bg-[#1F1F1F] hover:border-[#0C7A3F] transition-colors p-6 md:p-7 h-full">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold">
                    {cat.title}
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#0C7A3F]/15 text-[#0C7A3F] border border-[#0C7A3F]/30">
                    {cat.tag}
                  </span>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#B3B3B3] flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC143C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
