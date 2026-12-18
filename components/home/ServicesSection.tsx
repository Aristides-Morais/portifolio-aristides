import {
  Code2,
  FileSpreadsheet,
  Wrench,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const services = [
  {
    icon: Code2,
    tag: "Web & Software",
    title: "Desenvolvimento Web & Sistemas",
    description:
      "Criação de sites institucionais rápidos, lojas virtuais e sistemas de gestão de vendas e stock (como o Zenda, Kanda e MinhaLojaPOS).",
    idealFor:
      "Empresas que precisam de presença profissional online e controlo digital da operação.",
    highlights: [
      "Sites modernos e responsivos",
      "Sistemas web ou 100% offline",
      "Integração direta com WhatsApp",
    ],
    waMessage:
      "Olá Aristides! Vi o teu portfólio e preciso de orçamento para um Site ou Sistema.",
  },
  {
    icon: FileSpreadsheet,
    tag: "Excel & Word",
    title: "Automação & Gestão em Office",
    description:
      "Criação de dashboards automáticos de vendas em Kwanzas, controlo de caixa, gestão de stock no Excel e modelos profissionais no Word.",
    idealFor:
      "Negócios que perdem tempo com folhas de cálculo manuais ou erros nas contas diárias.",
    highlights: [
      "Dashboards com KPIs e gráficos",
      "Controlo de stock com alertas",
      "Documentos e relatórios no Word",
    ],
    waMessage:
      "Olá Aristides! Vi o teu portfólio e preciso de ajuda com Planilhas Excel ou Documentos Office.",
  },
  {
    icon: Wrench,
    tag: "Suporte TI",
    title: "Assistência Técnica & Software",
    description:
      "Instalação e configuração de sistemas e programas (Windows, Office), otimização de computadores lentos e suporte técnico contínuo.",
    idealFor:
      "Escritórios, lojas e clínicas em Luanda que precisam de apoio técnico rápido sem equipa fixa.",
    highlights: [
      "Instalação de Windows e Office",
      "Otimização e limpeza de software",
      "Suporte remoto ou presencial",
    ],
    waMessage:
      "Olá Aristides! Vi o teu portfólio e preciso de Assistência Técnica de Informática.",
  },
];

const hiringModels = [
  {
    number: "01",
    title: "Projeto Fechado",
    description:
      "Criação de um site, landing page ou dashboard Excel personalizado com entrega única e formação prática de uso.",
  },
  {
    number: "02",
    title: "Suporte & Manutenção Mensal",
    description:
      "Acompanhamento mensal para atualizar o site, ajustar relatórios em Excel e dar assistência técnica aos computadores da empresa.",
  },
  {
    number: "03",
    title: "Diagnóstico & Ajuste Rápido",
    description:
      "Resolução pontual de fórmulas ou erros em planilhas, instalação de software ou melhorias num site existente.",
  },
];

export function ServicesSection() {
  const baseWa = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`;

  return (
    <section id="servicos" className="py-20 md:py-28 border-t border-border bg-[#171717]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Soluções & Serviços"
            title="Como posso ajudar o teu negócio"
            description="Uno programação, automação em Excel e suporte técnico para resolver problemas operacionais reais em empresas de Luanda."
          />
        </Reveal>

        {/* 3 Pilares de Serviço */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            const waUrl = `${baseWa}?text=${encodeURIComponent(service.waMessage)}`;

            return (
              <Reveal key={service.title} delay={i * 0.1}>
                <div className="group flex flex-col justify-between h-full rounded-xl border border-border bg-[#1F1F1F] hover:border-[#DC143C] transition-all p-6 md:p-8">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-lg bg-[#0C7A3F]/15 border border-[#0C7A3F]/40 flex items-center justify-center text-[#0C7A3F]">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#0C7A3F]/15 text-[#0C7A3F] border border-[#0C7A3F]/30">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#B3B3B3] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-border pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#B3B3B3]"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-[#0C7A3F] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-border">
                    <p className="text-xs text-[#8E8E8E] mb-4">
                      <strong className="text-white">Ideal para:</strong>{" "}
                      {service.idealFor}
                    </p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#0C7A3F] group-hover:text-[#DC143C] transition-colors"
                    >
                      <span>Pedir orçamento no WhatsApp</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Formatos de Contratação */}
        <Reveal delay={0.15}>
          <div className="mt-14 rounded-xl border border-border bg-[#1F1F1F] p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F]">
                  Formatos de Contratação
                </p>
                <h3 className="text-lg md:text-xl font-semibold text-white mt-1">
                  Flexível conforme o tamanho da tua operação
                </h3>
              </div>
              <span className="text-xs font-mono text-[#DC143C]">
                Atendimento em Luanda e Remoto
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3 pt-4 border-t border-border">
              {hiringModels.map((model) => (
                <div key={model.number}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-bold text-[#DC143C]">
                      {model.number}
                    </span>
                    <h4 className="font-semibold text-white">{model.title}</h4>
                  </div>
                  <p className="mt-2 text-sm text-[#B3B3B3] leading-relaxed">
                    {model.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}