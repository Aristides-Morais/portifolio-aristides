import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/contact/SocialLinks";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/about" },
  { label: "Projetos", href: "/projects" },
  { label: "Experiência", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Contacto", href: "/contact" },
];

export function Footer() {
  const waLink = `https://wa.me/${site.contact.whatsapp.replace(
    /\D/g,
    ""
  )}?text=${encodeURIComponent(
    "Olá Aristides! Vi o teu portfólio e gostaria de conversar."
  )}`;

  return (
    <footer className="border-t border-border mt-24 bg-[#171717]">
      <Container>
        <div className="py-12 md:py-16 grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              {site.name}
              <span className="text-[#DC143C]">.</span>
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#0C7A3F]">
              {site.role}
            </p>
            <p className="mt-1 text-sm text-[#B3B3B3]">{site.location}</p>
          </div>

          <nav aria-label="Footer" className="md:justify-self-center">
            <p className="text-xs font-mono uppercase tracking-widest text-[#0C7A3F] font-semibold mb-3">
              Navegação
            </p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#B3B3B3] hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <p className="text-xs font-mono uppercase tracking-widest text-[#0C7A3F] font-semibold mb-3">
              Contacto direto
            </p>
            <a
              href={`mailto:${site.contact.email}`}
              className="block text-sm text-[#B3B3B3] hover:text-white transition-colors"
            >
              {site.contact.email}
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-1.5 text-sm font-medium text-white hover:text-[#DC143C] transition-colors"
            >
              {site.contact.whatsappDisplay}
            </a>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#8E8E8E]">
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p className="text-xs text-[#8E8E8E] font-mono">
            Next.js <span className="text-[#0C7A3F]">•</span> TypeScript{" "}
            <span className="text-[#DC143C]">•</span> Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
