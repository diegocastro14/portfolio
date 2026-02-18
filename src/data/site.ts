export const siteConfig = {
  name: "Diego Castro",
  title: "Diego Castro — CEO & AI Strategist",
  tagline: "Transformo empresas com cultura AI First.",
  subtitle:
    "Para startups e empresas que querem liderar a era da inteligência artificial.",
  email: "email@diegocastro.dev",
  social: {
    linkedin: "https://linkedin.com/in/diegocastro",
    github: "https://github.com/diegocastro",
    twitter: "https://twitter.com/diegocastro",
  },
  about: [
    "Sou Diego Castro — fundador da Vision AI e da Wiser Corporate. Construo empresas na fronteira da inteligência artificial aplicada a negócios.",
    "Na Vision AI, construímos agentes de IA personalizados que automatizam processos, reduzem custos e escalam operações — de prospecção a atendimento, de vendas a análise de dados.",
    "Na Wiser Corporate, conectamos canais e automatizamos resultados com comunicação omnichannel inteligente, integrando WhatsApp, SMS, RCS, e-mail e voz com IA.",
    "Antes disso, fundei a PremiaPão — rede que cresceu para 2.000+ unidades e foi destaque no Shark Tank Brasil.",
  ],
  companies: [
    {
      name: "Vision AI",
      role: "Founder",
      url: "https://visioncompany.ai",
      logo: "/logo-vision.svg",
      description: "Agentes de IA personalizados para escalar negócios",
      tagline: "Sua empresa na Era da IA",
    },
    {
      name: "Wiser Corporate",
      role: "Founder",
      url: "https://wisercorporate.com",
      logo: "/logo-wiser.svg",
      description: "Comunicação omnichannel inteligente com IA",
      tagline: "Conectamos canais. Automatizamos resultados.",
    },
    {
      name: "PremiaPão",
      role: "Founder",
      url: "#",
      logo: "",
      description: "Rede de franquias com 2.000+ unidades — destaque no Shark Tank Brasil",
      tagline: "Shark Tank Brasil",
    },
  ],
  competencies: [
    "Construção de Agentes de IA",
    "Cultura AI First",
    "Automação Inteligente",
    "Escala de Negócios",
  ],
  education: [
    { degree: "Administração de Empresas", institution: "FBV" },
    { degree: "MBA Gestão Comercial e Vendas", institution: "FGV" },
    { degree: "Programa de Inovação", institution: "Stanford University" },
  ],
  stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "AWS", "Vercel"],
  services: [
    {
      title: "Agentes de IA",
      description: "Agentes personalizados que automatizam vendas, atendimento, prospecção e análise de dados com inteligência artificial.",
      icon: "brain",
      image: "/services/ai-agents.jpg",
      features: ["Automação de processos", "Integração com CRM", "Análise preditiva", "Atendimento 24/7"],
    },
    {
      title: "Consultoria AI First",
      description: "Transformação digital com cultura AI First. Diagnóstico, estratégia e implementação para empresas que querem liderar.",
      icon: "strategy",
      image: "/services/consulting.jpg",
      features: ["Diagnóstico de maturidade", "Roadmap de IA", "Treinamento de equipes", "Cultura data-driven"],
    },
    {
      title: "Automação Omnichannel",
      description: "Comunicação inteligente em todos os canais — WhatsApp, SMS, RCS, e-mail e voz integrados com IA.",
      icon: "channels",
      image: "/services/omnichannel.jpg",
      features: ["WhatsApp Business API", "Chatbots inteligentes", "Campanhas automatizadas", "Analytics em tempo real"],
    },
    {
      title: "Produtos Digitais",
      description: "Construção de produtos digitais do zero ao scale. SaaS, plataformas e aplicações com tecnologia de ponta.",
      icon: "product",
      image: "/services/products.jpg",
      features: ["MVP em semanas", "Arquitetura escalável", "Design system", "Deploy contínuo"],
    },
  ],
  timeline: [
    {
      year: "2024",
      title: "Vision AI",
      description: "Fundação da Vision AI — agentes de IA personalizados para escalar negócios na era da inteligência artificial.",
      type: "company" as const,
      image: "/timeline/vision-ai.jpg",
    },
    {
      year: "2023",
      title: "Wiser Corporate",
      description: "Lançamento da Wiser Corporate — plataforma de comunicação omnichannel inteligente com IA.",
      type: "company" as const,
      image: "/timeline/wiser.jpg",
    },
    {
      year: "2021",
      title: "Stanford University",
      description: "Programa de Inovação em Stanford — imersão em tecnologia e empreendedorismo no Vale do Silício.",
      type: "education" as const,
      image: "/timeline/stanford.jpg",
    },
    {
      year: "2019",
      title: "Shark Tank Brasil",
      description: "PremiaPão no Shark Tank Brasil — rede de franquias com mais de 2.000 unidades em destaque nacional na TV.",
      type: "highlight" as const,
      image: "/timeline/shark-tank.jpg",
    },
    {
      year: "2015",
      title: "PremiaPão",
      description: "Fundação da PremiaPão — modelo inovador de franquias que revolucionou a publicidade em sacos de pão.",
      type: "company" as const,
      image: "/timeline/premiapao.jpg",
    },
    {
      year: "2014",
      title: "MBA — FGV",
      description: "MBA em Gestão Comercial e Vendas pela Fundação Getúlio Vargas, consolidando expertise em negócios.",
      type: "education" as const,
    },
  ],
  testimonials: [
    {
      quote: "O Diego transformou completamente a operação da nossa empresa. Os agentes de IA que ele implementou reduziram nosso tempo de resposta em 80%.",
      author: "Ana Silva",
      role: "CEO",
      company: "TechScale",
      image: "/testimonials/ana.jpg",
    },
    {
      quote: "Trabalhar com o Diego é trabalhar com alguém que realmente entende de IA aplicada a negócios. Resultados impressionantes desde o primeiro mês.",
      author: "Carlos Mendes",
      role: "CTO",
      company: "DataFlow",
      image: "/testimonials/carlos.jpg",
    },
    {
      quote: "A visão AI First do Diego mudou nossa cultura. Hoje somos uma empresa completamente diferente — mais ágil, mais inteligente, mais competitiva.",
      author: "Marina Costa",
      role: "COO",
      company: "NexGen",
      image: "/testimonials/marina.jpg",
    },
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  url?: string;
};

export const projects: Project[] = [];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  image?: string;
};

export const testimonials = siteConfig.testimonials;
