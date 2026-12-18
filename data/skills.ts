export type SkillCategory = {
  title: string;
  tag: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend & Interfaces",
    tag: "Web",
    items: [
      "React 19 & Next.js (App Router)",
      "TypeScript & JavaScript (ES6+)",
      "Tailwind CSS & Design Systems",
      "HTML5 Semântico & CSS3",
      "Dashboards & Visualização (Recharts)",
    ],
  },
  {
    title: "Backend & APIs",
    tag: "Servidor",
    items: [
      "Node.js & Express",
      "Python 3 & Flask",
      "APIs REST & Validação com Zod",
      "Arquitetura Multi-tenant",
      "Jinja2 & Werkzeug",
    ],
  },
  {
    title: "Bases de Dados & Segurança",
    tag: "Dados",
    items: [
      "PostgreSQL (Neon) & Prisma ORM",
      "SQLite (Operação 100% Offline)",
      "Transações SQL ACID",
      "JWT, Refresh Tokens & Argon2",
      "Licenciamento Offline (HMAC-SHA256)",
    ],
  },
  {
    title: "Excel Avançado & Office",
    tag: "Gestão",
    items: [
      "Dashboards Executivos & KPIs",
      "Tabelas Estruturadas & Referências",
      "Fórmulas Avançadas (SOMASES, PROCV, SE, CONT.SE)",
      "Validação de Dados & Formatação Condicional",
      "Documentação & Relatórios no Word",
    ],
  },
  {
    title: "Suporte Técnico & TI",
    tag: "Infraestrutura",
    items: [
      "Instalação e Configuração de Windows",
      "Pacote Microsoft Office & Ferramentas",
      "Otimização e Manutenção de Software",
      "Diagnóstico de Falhas e Backup",
      "Suporte Presencial e Remoto",
    ],
  },
  {
    title: "Ferramentas & Deploy",
    tag: "DevOps",
    items: [
      "Git, GitHub & Monorepos (pnpm)",
      "Vercel, Render & Docker",
      "PyInstaller (Executáveis Windows)",
      "VS Code & PowerShell",
    ],
  },
];
