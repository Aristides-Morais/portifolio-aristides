import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Sobre Mim — Aristides Morais | Software, Excel & TI em Luanda",
  description:
    "Conhece a trajetória de Aristides Morais: criação de sistemas SaaS e offline para o comércio angolano, automação em Excel e suporte TI.",
  keywords: [
    "Sobre Aristides Morais",
    "Programador Luanda Angola",
    "Sistemas de Gestão Angola",
    "Consultor Excel Luanda",
  ],
};

export default function AboutPage() {
  return (
    <section className="py-20 md:py-28 bg-[#171717]">
      <Container>
        <Reveal>
          <Badge variant="dot">{site.availability.label}</Badge>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div>
            <Reveal>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance leading-tight text-white">
                Sobre{" "}
                <span className="underline decoration-[#DC143C] decoration-4 underline-offset-8">
                  mim
                </span>
              </h1>
            </Reveal>

            <div className="mt-10 space-y-6 text-[#B3B3B3] text-pretty leading-relaxed text-base md:text-lg max-w-2xl">
              <Reveal>
                <p>
                  Sou <strong className="text-white">Aristides Morais</strong>,
                  Full-Stack Developer e Especialista em Automação &amp; TI em
                  Luanda, Angola. O meu foco é construir ferramentas práticas
                  que tiram pequenos e médios negócios do papel e da desorganização.
                </p>
              </Reveal>

              <Reveal>
                <p>
                  A minha abordagem começa sempre fora do código:{" "}
                  <em className="text-white">
                    qual é o problema real, quem vai usar e que restrições
                    existem no local?
                  </em>{" "}
                  Em Angola, fatores como custo de infraestrutura e internet
                  instável definem se um software vai ser usado ou abandonado.
                </p>
              </Reveal>

              <Reveal>
                <p>
                  Por isso domino <strong className="text-white">duas arquiteturas complementares</strong>:
                  para produtos na nuvem e multi-empresa, trabalho com{" "}
                  <strong className="text-white">
                    TypeScript, React, Next.js, Node.js e PostgreSQL
                  </strong>{" "}
                  (base do SaaS <strong className="text-white">Zenda</strong> e
                  da loja online <strong className="text-white">Kanda</strong>).
                  Para comércios que precisam operar sem depender de internet,
                  desenvolvo em{" "}
                  <strong className="text-white">Python, Flask e SQLite</strong>{" "}
                  (base do <strong className="text-white">MinhaLojaPOS</strong>,
                  empacotado num executável Windows com licenciamento próprio).
                </p>
              </Reveal>

              <Reveal>
                <p>
                  Quando o cliente precisa de controlo imediato sem investir num
                  sistema personalizado, entrego{" "}
                  <strong className="text-white">
                    dashboards automatizados em Excel
                  </strong>{" "}
                  (controlo de vendas, caixa e stock em Kwanzas), documentos
                  profissionais no Word e{" "}
                  <strong className="text-white">
                    assistência técnica de software
                  </strong>{" "}
                  para manter os computadores da empresa operacionais.
                </p>
              </Reveal>

              <Reveal>
                <p>
                  Procuro integrar equipas de produto ou colaborar com empresas
                  em Luanda e remotamente onde o meu perfil híbrido — capaz de
                  entender o negócio, estruturar dados e entregar software em
                  produção — faça diferença direta nos resultados.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div className="mt-12 pt-10 border-t border-border">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-4">
                  Contacto direto
                </p>
                <div className="space-y-2 text-sm text-[#B3B3B3]">
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-white hover:text-[#0C7A3F] transition-colors"
                    >
                      {site.contact.email}
                    </a>
                  </p>
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={`https://wa.me{site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                        "Olá Aristides! Li a página Sobre no teu portfólio e gostaria de conversar."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#0C7A3F] transition-colors"
                    >
                      {site.contact.whatsappDisplay}
                    </a>
                  </p>
                </div>
                <SocialLinks className="mt-5" />
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit">
            <Reveal>
              <div className="rounded-xl border border-border overflow-hidden bg-[#1F1F1F]">
                <div className="aspect-square relative bg-[#262626]">
                  <Image
                    src="/images/aristides-morais-800.webp"
                    alt="Aristides Morais"
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-5">
                  <p className="font-semibold text-white">{site.name}</p>
                  <p className="text-sm text-[#0C7A3F] font-medium mt-0.5">
                    {site.role}
                  </p>
                  <p className="text-sm text-[#B3B3B3] mt-1">
                    {site.location}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 rounded-xl border border-border bg-[#1F1F1F] p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-3">
                  Idiomas
                </p>
                <ul className="space-y-2 text-sm">
                  {site.languages.map((l) => (
                    <li
                      key={l.name}
                      className="flex justify-between text-white"
                    >
                      <span>{l.name}</span>
                      <span className="text-[#DC143C] font-mono text-xs">
                        {l.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </Container>
    </section>
  );
}
