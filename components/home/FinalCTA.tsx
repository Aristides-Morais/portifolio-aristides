import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function FinalCTA() {
  const waLink = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Olá Aristides! Vi o teu portfólio e gostaria de conversar sobre um projeto ou serviço."
  )}`;

  return (
    <section className="py-20 md:py-32 border-t border-border bg-[#171717]">
      <Container>
        <Reveal>
          <div className="relative rounded-2xl border border-[#0C7A3F]/50 bg-[#1F1F1F] overflow-hidden p-10 md:p-16 text-center">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#0C7A3F]/[0.15] blur-[120px] rounded-full pointer-events-none"
            />

            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-widest text-[#0C7A3F] mb-4">
                Vamos construir algo útil
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance max-w-3xl mx-auto text-white">
                Tens um projeto, planilha ou oportunidade em mente?
              </h2>
              <p className="mt-5 text-[#B3B3B3] max-w-xl mx-auto text-pretty">
                Disponível para desenvolvimento web, dashboards em Excel e
                suporte técnico em Luanda. Resposta em menos de 24 horas.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  href={waLink}
                  external
                  size="lg"
                  className="!bg-[#DC143C] hover:!bg-[#B81032] !text-white !border-[#DC143C]"
                >
                  <MessageCircle size={18} />
                  WhatsApp direto
                </Button>
                <Button
                  href="/contact"
                  variant="secondary"
                  size="lg"
                  className="!border-[#0C7A3F] !text-white hover:!bg-[#0C7A3F]/15"
                >
                  Iniciar conversa
                  <ArrowRight size={18} className="text-[#0C7A3F]" />
                </Button>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-3 text-sm text-[#B3B3B3]">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail size={14} className="text-[#0C7A3F]" />
                  {site.contact.email}
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle size={14} className="text-[#0C7A3F]" />
                  {site.contact.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
