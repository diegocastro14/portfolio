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
};

export const testimonials: Testimonial[] = [];
