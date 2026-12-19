import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { projects, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projeto não encontrado" };
  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.name} | ${site.name}`,
      description: project.summary,
      images:
        project.screenshots.length > 0
          ? [project.screenshots[0]]
          : ["/images/aristides-morais-800.webp"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const next =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const waUrl = `https://wa.me/${site.contact.whatsapp.replace(
    /\D/g,
    ""
  )}?text=${encodeURIComponent(
    `Olá Aristides! Vi o projeto "${project.name}" no teu portfólio e gostaria de saber como implementar uma solução assim no meu negócio.`
  )}`;

  return (
    <article className="py-16 md:py-24 bg-[#171717]">
      <Container>
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-[#0C7A3F] transition-colors mb-10"
          >
            <ArrowLeft size={14} />
            Voltar aos projetos
          </Link>
        </Reveal>

        <Reveal>
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="accent">{project.category}</Badge>
              <span className="text-xs font-mono text-[#DC143C] font-semibold">
                {project.year}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance leading-tight text-white">
              {project.name}
            </h1>

            <p className="mt-6 text-lg md:text-xl text-[#B3B3B3] text-pretty leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#DC143C] hover:bg-[#B81032] text-white text-sm font-bold shadow-lg shadow-[#DC143C]/20 transition-all"
              >
                <MessageCircle size={17} />
                Quero uma solução assim
              </a>

              {project.liveDemo && (
                <Button
                  href={project.liveDemo}
                  external
                  variant="secondary"
                  size="md"
                  className="!border-[#0C7A3F] !bg-[#0C7A3F]/15 !text-white hover:!bg-[#0C7A3F]"
                >
                  Testar Demo Online
                  <ExternalLink size={16} />
                </Button>
              )}

              {project.github && (
                <Button
                  href={project.github}
                  external
                  variant="secondary"
                  size="md"
                  className="!border-border !text-[#B3B3B3] hover:!text-white"
                >
                  <Code2 size={16} />
                  Código
                </Button>
              )}
            </div>

            {project.slug === "zenda" && (
              <div className="mt-6 rounded-lg border border-[#0C7A3F]/40 bg-[#1F1F1F] p-4 inline-block text-sm">
                <p className="font-semibold text-white mb-2">
                  Credenciais da Demo:
                </p>
                <p className="text-[#B3B3B3] font-mono">
                  Email: <span className="text-white">dono@zenda.app</span>
                </p>
                <p className="text-[#B3B3B3] font-mono">
                  Password: <span className="text-white">password123</span>
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {project.screenshots.length > 0 && (
          <Reveal>
            <div className="mt-14 space-y-6">
              <div className="rounded-xl border border-border bg-[#1F1F1F] overflow-hidden">
                <img
                  src={project.screenshots[0]}
                  alt={`Screenshot principal de ${project.name}`}
                  className="w-full h-auto"
                />
              </div>

              {project.screenshots.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.screenshots.slice(1).map((src, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-border bg-[#1F1F1F] overflow-hidden"
                    >
                      <img
                        src={src}
                        alt={`Screenshot ${i + 2} de ${project.name}`}
                        className="w-full h-auto"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        )}

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_280px]">
          <div className="space-y-12">
            <Reveal>
              <Section title="O problema" body={project.problem} />
            </Reveal>

            <Reveal>
              <Section title="O objetivo" body={project.goal} />
            </Reveal>

            <Reveal>
              <Section title="A minha abordagem" body={project.solution} />
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
                  Principais funcionalidades
                </h2>
                <ul className="space-y-3">
                  {project.features.map((f, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[#B3B3B3] leading-relaxed"
                    >
                      <span className="text-[#0C7A3F] font-mono font-bold text-sm shrink-0 pt-0.5">
                        →
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
                  Desafios técnicos
                </h2>
                <ul className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[#B3B3B3] leading-relaxed"
                    >
                      <span className="text-[#0C7A3F] font-mono font-bold text-sm shrink-0 pt-0.5">
                        →
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
                  Decisões técnicas
                </h2>
                <ul className="space-y-3">
                  {project.decisions.map((d, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[#B3B3B3] leading-relaxed"
                    >
                      <span className="text-[#0C7A3F] font-mono font-bold text-sm shrink-0 pt-0.5">
                        →
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <Section title="Resultado" body={project.result} />
            </Reveal>

            <Reveal>
              <div className="rounded-xl border border-[#0C7A3F]/40 bg-[#1F1F1F] p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-3">
                  O que aprendi
                </p>
                <p className="text-white text-pretty leading-relaxed">
                  {project.lessons}
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit space-y-8">
            <Reveal>
              <div className="rounded-xl border border-border bg-[#1F1F1F] p-5 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-3">
                    Stack &amp; Ferramentas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-[#0C7A3F] bg-[#0C7A3F]/10 px-2.5 py-1.5 rounded border border-[#0C7A3F]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-2">
                    Categoria
                  </p>
                  <p className="text-sm text-white">{project.category}</p>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-2">
                    Ano
                  </p>
                  <p className="text-sm text-white">{project.year}</p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 h-11 rounded-lg bg-[#DC143C] hover:bg-[#B81032] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle size={16} />
                  Pedir orçamento
                </a>
              </div>
            </Reveal>
          </aside>
        </div>

        {(prev || next) && (
          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group rounded-xl border border-border bg-[#1F1F1F] p-5 hover:border-[#0C7A3F]/50 transition-colors"
              >
                <span className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B3B3B3]">
                  <ArrowLeft size={14} /> Projeto anterior
                </span>
                <p className="mt-2 text-white group-hover:text-[#0C7A3F] transition-colors">
                  {prev.name}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group rounded-xl border border-border bg-[#1F1F1F] p-5 text-right hover:border-[#0C7A3F]/50 transition-colors"
              >
                <span className="flex items-center justify-end gap-2 text-xs font-mono uppercase tracking-widest text-[#B3B3B3]">
                  Próximo projeto <ArrowRight size={14} />
                </span>
                <p className="mt-2 text-white group-hover:text-[#0C7A3F] transition-colors">
                  {next.name}
                </p>
              </Link>
            )}
          </div>
        )}
      </Container>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
        {title}
      </h2>
      <p className="text-[#B3B3B3] leading-relaxed">{body}</p>
    </div>
  );
}