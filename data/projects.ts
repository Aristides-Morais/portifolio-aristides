export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  goal: string;
  solution: string;
  stack: string[];
  features: string[];
  challenges: string[];
  decisions: string[];
  result: string;
  lessons: string;
  screenshots: string[];
  liveDemo?: string;
  github?: string;
  year: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "marka",
    name: "Marka",
    category: "SaaS Multi-Negócio / Full-Stack",
    summary:
      "Plataforma multi-negócio onde pequenos estabelecimentos ganham um site completo com loja ou cardápio, marcações sem conflito e pedidos organizados direto para o WhatsApp.",
    problem:
      "Muitos negócios locais gerem encomendas e marcações por mensagens soltas nas redes sociais, sem catálogo estruturado nem controlo de horários — enquanto encomendar um site à medida sai lento e dispendioso.",
    goal:
      "Construir um sistema único que permita gerar, em poucos minutos, páginas personalizadas para seis áreas de negócio distintas, com gestão autónoma pelo proprietário e envio de pedidos formatados.",
    solution:
      "Criei uma arquitetura multi-tenant com identidade visual, animações e formulários configuráveis por ramo de atividade. As marcações bloqueiam horários repetidos no fuso de Angola (UTC+1), o checkout valida preços e stock no servidor e o dono gere tudo num painel simples.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Three.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "Zod",
      "JWT & Argon2",
      "Cloudinary",
    ],
    features: [
      "Configuração adaptada a 6 ramos: restaurante, salão de beleza, estúdio de tatuagem, clínica, ortodontia e boutique",
      "Painel Super Admin para criar estabelecimentos, definir paletas, publicar rascunhos, enviar várias fotos e escolher entre 15 animações",
      "Painel do Negócio com controlo de marcações (pendentes, feitas, canceladas), cardápio ou catálogo, horários, galeria e novidades",
      "Formulários públicos que registam o pedido no sistema e geram a mensagem estruturada para envio imediato no WhatsApp",
      "Animações fluidas no computador (sequência controlada pelo scroll em canvas e cena 3D) com modo leve automático no telemóvel",
    ],
    challenges: [
      "Isolar dados de vários estabelecimentos na mesma base identificando cada negócio pelo endereço e ligando o token do administrador apenas à sua conta.",
      "Impedir vendas sem stock ou adulteração de valores lendo preços direto do servidor, baixando unidades numa única transação e calculando totais em cêntimos inteiros.",
      "Evitar marcações sobrepostas no fuso UTC+1 através de bloqueios na base de dados e reutilizar um único motor de formulários para seis tipos de negócio.",
    ],
    decisions: [
      "Menus, textos e formulários dirigidos por configuração centralizada para manter uma só base de código.",
      "Carregamento faseado das imagens do canvas e desativação do 3D em ecrãs móveis para garantir rapidez em ligações de dados.",
      "Proteção reforçada com Argon2, revogação de sessões ao trocar palavra-passe, limite de tentativas, Helmet e cuidados alinhados à proteção de dados pessoais.",
    ],
    result:
      "Plataforma em evolução contínua com demonstração pública ativa (restaurante Alive), pronta para implementação comercial em pequenos negócios.",
    lessons:
      "Atender seis nichos num único produto exige separar claramente as regras fixas de segurança e pagamento das opções visuais de cada cliente.",
    screenshots: [],
    liveDemo: "https://marka-two-nu.vercel.app/alive",
    github: undefined,
    year: "2026",
    featured: true,
  },
  {
    slug: "zenda",
    name: "Zenda",
    category: "SaaS / Full-Stack",
    summary:
      "Sistema web de gestão para pequenos negócios que controla vendas, inventário, clientes e despesas num painel claro, substituindo apontamentos em papel.",
    problem:
      "Comerciantes e prestadores de serviços perdem visibilidade sobre o lucro real e sofrem falhas no fecho de caixa ao dependerem apenas de cadernos manuais.",
    goal:
      "Desenvolver uma aplicação online acessível onde cada empresa acompanhe entradas, saídas e alertas de reposição em tempo real.",
    solution:
      "Implementei um sistema full-stack com isolamento rigoroso por empresa, autenticação protegida por tokens de curta duração e atualização atómica do inventário a cada venda.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "JWT",
      "Argon2",
      "Recharts",
    ],
    features: [
      "Isolamento completo de registos por empresa numa base multi-tenant",
      "Sessões protegidas com tokens em memória e renovação via cookies httpOnly",
      "Registo de vendas com baixa automática de stock e reversão segura em caso de falha",
      "Controlo de planos com limite de registo no nível gratuito e acesso ilimitado no nível profissional",
      "Painel analítico com indicadores diários e gráficos de evolução financeira",
    ],
    challenges: [
      "Assegurar que nenhuma consulta à base de dados misturasse informações entre empresas distintas.",
      "Manter a precisão do inventário durante registos simultâneos através de transações na base de dados.",
      "Configurar políticas de segurança e cookies entre o frontend e o servidor alojados em domínios separados.",
    ],
    decisions: [
      "Filtros obrigatórios por identificador de empresa na camada de acesso a dados.",
      "Tokens de renovação em cookies seguros para reduzir exposição a ataques no navegador.",
      "Interface rápida em React com gráficos leves para leitura imediata no telemóvel ou computador.",
    ],
    result:
      "MVP em produção com isolamento multi-tenant validado, transações seguras sem falhas de inventário e demonstração online disponível para avaliação comercial.",
    lessons:
      "Garantir consistência financeira e isolamento de dados na camada do servidor evita erros críticos na operação diária do cliente.",
    screenshots: [
      "/projects/zenda/dashboard2.png",
      "/projects/zenda/produtos.png",
      "/projects/zenda/vendas.png",
      "/projects/zenda/clientes.png",
      "/projects/zenda/despesas.png",
      "/projects/zenda/faturacao.png",
    ],
    liveDemo: "https://vercel.app",
    github: undefined,
    year: "2026",
    featured: true,
  },
  {
    slug: "minhalojapos",
    name: "MinhaLojaPOS",
    category: "Sistema de Gestão / POS",
    summary:
      "Ponto de venda local que funciona 100% sem internet num computador Windows, com controlo de caixa por turno, gestão de dívidas e emissão de recibos.",
    problem:
      "Muitas lojas de bairro e bares enfrentam falhas frequentes de internet ou custos elevados de mensalidade, precisando de um sistema rápido que funcione localmente.",
    goal:
      "Criar um software de balcão autónomo, distribuído num único executável fácil de instalar e protegido contra cópias não autorizadas.",
    solution:
      "Construí uma aplicação local em Python e SQLite empacotada num ficheiro executável único, com fecho de caixa por operador, controlo de fiados e ativação vinculada ao hardware da máquina.",
    stack: [
      "Python 3",
      "Flask",
      "SQLite",
      "Jinja2",
      "Werkzeug",
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "PyInstaller",
      "HMAC-SHA256",
    ],
    features: [
      "Frente de caixa rápida com carrinho, descontos e cálculo imediato de troco",
      "Abertura e fecho de turno com auditoria por utilizador",
      "Gestão de contas correntes de clientes e valores pendentes",
      "Emissão de talões numerados prontos para impressão térmica ou A4",
      "Relatórios de vendas por método de pagamento e alertas de reposição",
      "Validação de licença offline ligada ao identificador único do computador",
    ],
    challenges: [
      "Implementar ativação comercial segura sem depender de ligação à rede.",
      "Empacotar servidor web, interface e base de dados num único ficheiro executável sem configurações complexas para o lojista.",
      "Separar o controlo de matéria-prima e produtos de venda direta para estabelecimentos de restauração.",
    ],
    decisions: [
      "Base de dados SQLite embutida para eliminar instalações externas e garantir velocidade local.",
      "Empacotamento standalone para instalação imediata em qualquer PC Windows.",
      "Assinatura criptográfica HMAC-SHA256 para proteger a distribuição comercial.",
    ],
    result:
      "Executável Windows autónomo testado em fluxo real de loja, garantindo operação contínua mesmo sem acesso à internet.",
    lessons:
      "Projetar para ambientes offline exige rigor extra na integridade dos ficheiros locais e na simplicidade da instalação.",
    screenshots: [
      "/projects/minhalojapos/carrinho.png",
      "/projects/minhalojapos/factura.png",
      "/projects/minhalojapos/relatorio.png",
      "/projects/minhalojapos/admin.png",
      "/projects/minhalojapos/admin2.png",
      "/projects/minhalojapos/ativacao.png",
    ],
    liveDemo: undefined,
    github: undefined,
    year: "2025",
    featured: true,
  },
  {
    slug: "dashboard-mercearia-modelo",
    name: "Dashboard de Vendas e Stock — Mercearia Modelo",
    category: "Excel Avançado & Automação",
    summary:
      "Ferramenta automatizada em Microsoft Excel (em Kwanza) com cartões de indicadores, ranking dos 5 produtos mais vendidos e alertas visuais de reposição.",
    problem:
      "Pequenos comércios registam vendas diárias em folhas soltas sem saber quanto faturaram na semana ou quais artigos estão prestes a esgotar.",
    goal:
"Montar uma folha de cálculo visual, intuitiva e protegida contra erros de escrita que atualize saldos e alertas automaticamente a cada registo.",
solution:
"Estruturei três separadores interligados (Dashboard, Vendas e Stock) com tabelas dinâmicas oficiais, listas suspensas para evitar nomes duplicados e indicadores visuais em Kwanza.",
stack: [
"Microsoft Excel",
"Tabelas Estruturadas",
"SOMASE / SOMASES",
"CONT.SE / SE",
"Validação de Dados",
"Formatação Condicional",
"Dashboards & KPIs",
],
features: [
"Painel executivo com 4 cartões em Kwanza: vendas do dia, últimos 7 dias, acumulado do mês e total de transações diárias",
"Gráfico de barras automático com os 5 artigos mais vendidos e valores visíveis",
"Quadro de alerta imediato destacando em vermelho os produtos que atingiram o nível mínimo",
"Registo de vendas com seleção por lista suspensa ligada ao inventário para impedir erros de digitação",
"Abate automático das quantidades vendidas na folha de inventário com estado visual de reposição",
],
challenges: [
"Evitar falhas nas somas causadas por diferenças de escrita nos nomes dos artigos.",
"Adaptar fórmulas de datas dinâmicas e sintaxe regional em português para cálculos semanais e mensais.",
"Criar contraste visual claro para leitura rápida pelo gestor sem conhecimentos técnicos.",
],
decisions: [
"Referências estruturadas por nome de coluna para que os cálculos acompanhem novas linhas sem ajustes manuais.",
"Separação clara entre o painel de leitura, a folha de lançamento diário e o controlo de armazém.",
"Bloqueio preventivo de entradas inválidas através de listas suspensas.",
],
result:
"Modelo comercial pronto a implementar em mercearias e lojas sem custos mensais de licença, reduzindo falhas de caixa e rupturas de stock.",
lessons:
"Uma folha de cálculo bem arquitetada resolve de imediato a gestão de pequenos negócios com investimento mínimo.",
screenshots: [],
liveDemo: undefined,
github: undefined,
year: "2026",
featured: true,
},
{
slug: "kanda",
name: "Kanda",
category: "E-commerce / Full-Stack",
summary:
"Loja virtual ligada diretamente ao sistema de gestão Zenda, permitindo vender online com atualização automática das quantidades disponíveis em loja.",
problem:
"Comerciantes que abrem vendas online enfrentam o risco de vender pela internet artigos que acabaram de sair no balcão físico.",
goal:
"Disponibilizar uma montra digital sincronizada com o inventário central para gerir encomendas online e vendas presenciais num só lugar.",
solution:
"Desenvolvi a loja em arquitetura partilhada com o Zenda, garantindo que cada encomenda concluída reduz o inventário numa operação atómica.",
stack: [
"React 19",
"Vite",
"TypeScript",
"Tailwind CSS",
"React Router",
"Node.js",
"Express",
"Zod",
"PostgreSQL",
"Prisma ORM",
],
features: [
"Catálogo online responsivo com disponibilidade atualizada em tempo real",
"Carrinho de compras com cálculo imediato de subtotais",
"Finalização de encomenda com validação rigorosa no servidor",
"Baixa automática no inventário após confirmação do pedido",
],
challenges: [
"Manter o inventário sincronizado entre o balcão físico e a loja online sem vendas duplicadas.",
"Filtrar produtos por estabelecimento numa arquitetura multi-empresa.",
],
decisions: [
"Partilha de tipos e regras de negócio entre a loja e o painel de gestão.",
"Transações atómicas no checkout para garantir integridade do stock.",
],
result:
"Montra digital integrada e funcional, pronta para ampliar o canal de vendas de negócios locais.",
lessons:
"A sincronização entre canais físicos e digitais depende de transações seguras na base de dados.",
screenshots: [],
liveDemo: "https://vercel.app",
github: undefined,
year: "2026",
featured: false,
},
{
slug: "portfolio-maria-graca",
name: "Website Profissional — Beleza & Estética",
category: "Website para Cliente",
summary:
"Página institucional personalizada para apresentação de serviços de cabeleireiro e estética, com foco em credibilidade e contacto rápido.",
problem:
"A profissional precisava de um espaço próprio na web para organizar os seus serviços e transmitir autoridade aos novos clientes.",
goal:
"Construir um site leve, elegante e adaptado à identidade visual da área de estética.",
solution:
"Desenvolvi uma aplicação web limpa e responsiva com apresentação estruturada de serviços e canais diretos de agendamento.",
stack: ["Python", "Flask", "HTML5", "CSS3", "Jinja2"],
features: [
"Design adaptado ao setor de beleza e estética",
"Catálogo claro de serviços e informações profissionais",
"Navegação simples e responsiva para telemóvel",
],
challenges: [
"Traduzir mais de duas décadas de experiência profissional numa estrutura digital clara.",
],
decisions: [
"Arquitetura leve e rápida para carregamento imediato em dispositivos móveis.",
],
result: "Website entregue, publicado e utilizado para apresentação profissional.",
lessons:
"Ouvir o cliente garante que o design reflete exatamente a identidade do seu trabalho.",
screenshots: [
"/projects/portfolio-maria-graca/pagina.png",
"/projects/portfolio-maria-graca/contato.png",
"/projects/portfolio-maria-graca/contato2.png",
],
liveDemo: undefined,
github: undefined,
year: "2026",
featured: false,
},
{
slug: "portifolio-pessoal",
name: "Portfólio Pessoal",
category: "Website / Case Study",
summary:
"Este próprio portfólio — construído com Next.js, TypeScript e Tailwind CSS para apresentar soluções de software, automação em Excel e suporte TI.",
problem:
"Precisava de uma plataforma própria que reunisse projetos comerciais, estudos de caso e serviços técnicos num formato rápido e claro.",
goal:
"Criar um portfólio com identidade visual consistente, boa indexação nos motores de busca e navegação direta para contacto.",
solution:
"Desenvolvi a aplicação com Next.js App Router, componentes modulares e paleta 60-30-10 focada em legibilidade e conversão.",
stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
features: [
"Identidade visual unificada em todas as páginas",
"Secção dedicada a serviços de desenvolvimento, Excel e suporte TI",
"Metadados otimizados por página e carregamento rápido",
],
challenges: [
"Comunicar de forma clara tanto competências de engenharia de software quanto serviços práticos de Excel e TI.",
],
decisions: [
"Estrutura orientada a problemas de negócio e demonstrações reais.",
],
result: "Portfólio publicado em produção e atualizado continuamente.",
lessons:
"Clareza na proposta de valor é tão importante quanto a qualidade técnica do código.",
screenshots: [],
liveDemo: undefined,
github: "github.com",
year: "2026",
featured: false,
},
];
export function getProjectBySlug(slug: string) {
return projects.find((p) => p.slug === slug);
}
export function getFeaturedProjects() {
return projects.filter((p) => p.featured);
}