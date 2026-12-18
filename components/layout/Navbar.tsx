"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/about" },
  { label: "Projetos", href: "/projects" },
  { label: "Experiência", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "CV", href: "/resume" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#171717]/90 backdrop-blur-xl border-b border-border"
          : "bg-[#171717]/70 backdrop-blur-md border-b border-transparent"
      )}
    >
      <Container>
        <div className="flex items-center justify-between h-18 py-3">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-white hover:text-[#0C7A3F] transition-colors"
          >
            {site.name}
            <span className="text-[#DC143C]">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Principal">
            {links.map((l) => {
              const active =
                l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium rounded-md transition-colors",
                    active
                      ? "text-[#0C7A3F] bg-[#0C7A3F]/10"
                      : "text-[#B3B3B3] hover:text-white"
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-[#DC143C] hover:bg-[#B81032] text-white text-sm font-bold tracking-wide shadow-lg shadow-[#DC143C]/20 transition-all"
            >
              <MessageCircle size={16} />
              Vamos falar
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-border bg-[#1F1F1F] text-white"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <div className="md:hidden border-t border-border bg-[#171717]/98 backdrop-blur-xl">
          <Container>
            <nav className="flex flex-col py-4" aria-label="Mobile">
              {links.map((l) => {
                const active =
                  l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "py-3 text-base font-medium transition-colors",
                      active ? "text-[#0C7A3F]" : "text-[#B3B3B3] hover:text-white"
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#DC143C] text-white text-base font-bold"
              >
                <MessageCircle size={18} />
                Vamos falar
              </Link>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
