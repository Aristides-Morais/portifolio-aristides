import Image from "next/image";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { TerminalHero } from "@/components/home/TerminalHero";
import { site } from "@/data/site";

export function Hero() {
  const waLink = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Olá Aristides! Vi o teu portfólio e gostaria de pedir um orçamento."
  )}`;

  return (
    <section className="relative pt-16 md:pt-24 pb-20 md:pb-28 overflow-hidden bg-[#171717]">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#0C7A3F]/[0.14] blur-[130px] rounded-full pointer-events-none"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#0C7A3F] shrink-0 shadow-lg shadow-[#0C7A3F]/20">
                <Image
                  src="/images/aristides-morais-800.webp"
                  alt="Aristides Morais"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <Badge variant="dot">{site.availability.label}</Badge>
            </div>

            <p className="font-mono text-sm font-medium text-[#0C7A3F] mb-2">
              <span className="text-white border-b-2 border-[#DC143C] pb-0.5">
                {site.name}
              </span>{" "}
              — Full-Stack Developer & Consultor TI
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-[1.08] text-white mt-3">
              Construo sites, sistemas e{" "}
              <span className="underline decoration-[#DC143C] decoration-4 underline-offset-8">
                soluções digitais
              </span>{" "}
              para negócios.
            </h1>

            <p className="mt-6 text-base md:text-lg text-[#B3B3B3] max-w-xl text-pretty leading-relaxed">
              Especialista em Desenvolvimento Web, Automação em Excel/Office e
              Suporte Técnico em Luanda. Crio aplicações sob medida, organizo
              controlos financeiros e mantenho a informática da tua empresa a
              funcionar.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                href={waLink}
                external
                size="lg"
                className="!bg-[#DC143C] hover:!bg-[#B81032] !text-white !border-[#DC143C]"
              >
                <MessageCircle size={18} />
                Pedir orçamento
              </Button>
              <Button
                href="/projects"
                variant="secondary"
                size="lg"
                className="!border-[#0C7A3F] !text-white hover:!bg-[#0C7A3F]/15"
              >
                Ver projetos
                <ArrowRight size={18} className="text-[#0C7A3F]" />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2 text-sm text-[#B3B3B3]">
                <MapPin size={16} className="text-[#0C7A3F]" />
                {site.location}
              </div>
              <SocialLinks />
            </div>
          </div>

          <div className="relative">
            <TerminalHero />
          </div>
        </div>
      </Container>
    </section>
  );
}
