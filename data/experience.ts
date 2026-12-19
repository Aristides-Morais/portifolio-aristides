export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    role: "Full-Stack Developer & Consultor TI / Excel",
    company: "Projetos Próprios & Clientes",
    period: "2023 — Presente",
    location: "Luanda, Angola",
    description:
      "Desenvolvimento de plataformas SaaS, lojas virtuais, sistemas de ponto de venda offline, dashboards automatizados em Excel e assistência técnica de software para negócios.",
    highlights: [
      "Marka: plataforma multi-negócio com sites, reservas sem conflito (UTC+1) e pedidos integrados ao WhatsApp.",
      "Zenda & Kanda: ecossistema SaaS de gestão empresarial e loja online sincronizada em tempo real.",
      "MinhaLojaPOS: software local offline em Python/SQLite com licenciamento por hardware e fecho de turno.",
      "Automação Office & Suporte TI: painéis de vendas/stock em Kwanzas no Excel e manutenção de sistemas Windows.",
    ],
  },
  {
    role: "Operações Comerciais & Atendimento ao Público",
    company: "Comércio, Restauração & Serviços",
    period: "2019 — 2024",
    location: "Luanda, Angola",
    description:
      "Atuação direta em atendimento ao cliente, receção, vendas, registo de dados e controlo operacional — base prática para desenhar sistemas que resolvem dores reais de balcão.",
    highlights: [
      "Gestão de atendimento, receção e apoio direto a clientes e equipas operacionais.",
      "Controlo de registos, caixa e fluxo diário de vendas e stock.",
      "Comunicação clara, organização documental e resolução rápida de imprevistos.",
    ],
  },
];
