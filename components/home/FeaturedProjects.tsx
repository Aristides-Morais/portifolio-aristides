import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section className="py-20 md:py-28 border-t border-border bg-[#171717]">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Projetos"
              title="Trabalho em destaque"
              description="Exemplos concretos do que construo — sistemas SaaS, e-commerce integrado e dashboards automatizados em Excel."
            />
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0C7A3F] hover:text-[#DC143C] transition-colors shrink-0"
            >
              Ver todos os projetos
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex flex-col justify-between h-full rounded-xl border border-border bg-[#1F1F1F] hover:border-[#DC143C] transition-all p-6 md:p-7"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <Badge variant="accent">{p.category}</Badge>
                    <span className="text-xs font-mono text-[#DC143C]">
                      {p.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-[#0C7A3F] transition-colors">
                    {p.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#B3B3B3] text-pretty leading-relaxed">
                    {p.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-[#0C7A3F] bg-[#0C7A3F]/10 px-2 py-1 rounded border border-[#0C7A3F]/30"
                      >
                        {tech}
                      </span>
                    ))}
                    {p.stack.length > 4 && (
                      <span className="text-xs font-mono text-[#B3B3B3] px-2 py-1">
                        +{p.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border flex items-center gap-2 text-sm font-medium text-[#0C7A3F] group-hover:text-[#DC143C] transition-colors">
                  <span>Ver case study</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
