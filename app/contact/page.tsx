import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contacto — Aristides Morais | Orçamentos & Oportunidades",
  description:
    "Fala diretamente com Aristides Morais em Luanda para criação de sites, sistemas de gestão, dashboards em Excel ou assistência técnica de informática.",
  keywords: [
    "Contacto Aristides Morais",
    "Orçamento Site Luanda",
    "Consultor Excel Angola",
    "Suporte Técnico Informática Luanda",
  ],
};

export default function ContactPage() {
  const waLink = `https://wa.me/${site.contact.whatsapp.replace(
    /\D/g,
    ""
  )}?text=${encodeURIComponent(
    "Olá Aristides! Vi o teu portfólio e gostaria de conversar sobre um projeto, planilha ou serviço."
  )}`;

  return (
    <section className="py-20 md:py-28 bg-[#171717]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Tens um projeto, planilha ou oportunidade em mente?"
            description="Disponível para criação de sites e sistemas, automação em Excel/Office e suporte técnico em Luanda. Resposta em menos de 24 horas."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
          <Reveal>
            <div className="rounded-xl border border-border bg-[#1F1F1F] p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>

          <aside className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-[#0C7A3F]/40 bg-[#1F1F1F] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-5">
                  Canais diretos
                </p>

                <ul className="space-y-5">
                  <li>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-3 text-sm"
                    >
                      <div className="flex items-start gap-3">
                        <MessageCircle
                          size={17}
                          className="text-[#DC143C] shrink-0 mt-0.5"
                        />
                        <div>
                          <p className="text-[#8E8E8E] text-xs mb-1">
                            WhatsApp (Mais rápido)
                          </p>
                          <p className="text-white font-medium group-hover:text-[#DC143C] transition-colors">
                            {site.contact.whatsappDisplay}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-[#8E8E8E] group-hover:text-[#DC143C] transition-colors shrink-0 mt-1"
                      />
                    </a>
                  </li>

                  <li>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="group flex items-start gap-3 text-sm"
                    >
                      <Mail
                        size={17}
                        className="text-[#0C7A3F] shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="text-[#8E8E8E] text-xs mb-1">Email</p>
                        <p className="text-white group-hover:text-[#0C7A3F] transition-colors break-all">
                          {site.contact.email}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={site.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 text-sm"
                    >
                      <LinkedInIcon
                        size={17}
                        className="text-[#0C7A3F] shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="text-[#8E8E8E] text-xs mb-1">LinkedIn</p>
                        <p className="text-white group-hover:text-[#0C7A3F] transition-colors">
                          /aristides-morais
                        </p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin
                        size={17}
                        className="text-[#0C7A3F] shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="text-[#8E8E8E] text-xs mb-1">
                          Localização
                        </p>
                        <p className="text-white">{site.location}</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-xl border border-border bg-[#1F1F1F] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] font-semibold mb-3">
                  Estado
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC143C] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#DC143C]" />
                  </span>
                  <p className="text-sm text-white font-medium">
                    {site.availability.label}
                  </p>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </Container>
    </section>
  );
}
