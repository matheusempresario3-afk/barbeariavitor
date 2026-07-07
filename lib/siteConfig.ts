export type PortfolioCategory =
  | "Degradês e fades"
  | "Cortes sociais"
  | "Cortes infantis"
  | "Tranças e estilos diferenciados"
  | "Barba e acabamento"
  | "Bastidores do atendimento";

export type PortfolioImage = {
  id: string;
  src: string;
  originalSrc: string;
  category: PortfolioCategory;
  alt: string;
  caption: string;
  objectPosition: string;
  size: "feature" | "wide" | "tall" | "standard";
};

const whatsappNumber = "5518991681994";

export const defaultWhatsAppMessage =
  "Olá, Vitor! Vi seu site e gostaria de agendar um horário para cortar o cabelo. Quais horários estão disponíveis?";

export const getWhatsAppHref = (message = defaultWhatsAppMessage) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const whatsappHref = getWhatsAppHref();

export const siteConfig = {
  name: "Vitor Gomes Barbeiro",
  segment: "Barbearia e cortes masculinos",
  city: "Araçatuba - SP",
  whatsapp: {
    number: whatsappNumber,
    display: "(18) 99168-1994",
    href: whatsappHref,
    message: defaultWhatsAppMessage
  },
  instagram: {
    handle: "@vitor_gomesbarberoficial",
    url: "https://www.instagram.com/vitor_gomesbarberoficial/"
  },
  schedule: "Segunda a sábado, das 9h às 20h",
  shortSchedule: "Segunda a sábado",
  hours: "Das 9h às 20h",
  year: 2026
};

export const navigationLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Cortes", href: "#cortes" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" }
];

export const quickFacts = [
  siteConfig.city,
  siteConfig.shortSchedule,
  siteConfig.hours,
  "Atendimento com agendamento"
];

export const services = [
  {
    title: "Corte masculino moderno",
    description: "Visual atualizado para quem quer presença no dia a dia."
  },
  {
    title: "Degradê / Fade",
    description: "Transição limpa, acabamento preciso e estilo marcante."
  },
  {
    title: "Corte social",
    description: "Um corte alinhado para trabalho, eventos ou rotina."
  },
  {
    title: "Corte infantil",
    description: "Cuidado e atenção para deixar os pequenos estilosos."
  },
  {
    title: "Acabamento e finalização",
    description: "Detalhes que deixam o visual mais limpo e definido."
  }
];

export const benefits = [
  "Atendimento com horário marcado",
  "Foco em cada detalhe do corte",
  "Estilo moderno e atualizado",
  "Cortes para adultos e crianças",
  "Atendimento em Araçatuba"
];

export const bookingSteps = [
  {
    title: "Clique no WhatsApp",
    description: "A mensagem já sai pronta para consultar horários."
  },
  {
    title: "Escolha o melhor dia e horário",
    description: "Combine direto com o Vitor conforme a agenda disponível."
  },
  {
    title: "Confirme seu atendimento",
    description: "Depois é só chegar no horário combinado para renovar o visual."
  }
];

export const portfolioImages: PortfolioImage[] = [
  {
    id: "barbeiro-atendendo-01",
    src: "/images/portfolio/barbeiro-atendendo-01.webp",
    originalSrc: "/images/portfolio/originals/barbeiro-atendendo-01.png",
    category: "Bastidores do atendimento",
    alt: "Vitor Gomes Barbeiro atendendo cliente durante corte degradê em Araçatuba",
    caption: "Atendimento em andamento",
    objectPosition: "center 38%",
    size: "feature"
  },
  {
    id: "corte-fade-01",
    src: "/images/portfolio/corte-fade-01.webp",
    originalSrc: "/images/portfolio/originals/corte-fade-01.png",
    category: "Degradês e fades",
    alt: "Corte degradê masculino com acabamento alinhado realizado por Vitor Gomes Barbeiro",
    caption: "Degradê alinhado",
    objectPosition: "center 28%",
    size: "tall"
  },
  {
    id: "corte-social-01",
    src: "/images/portfolio/corte-social-01.webp",
    originalSrc: "/images/portfolio/originals/corte-social-01.png",
    category: "Cortes sociais",
    alt: "Corte social masculino penteado com laterais em degradê",
    caption: "Social com presença",
    objectPosition: "center 26%",
    size: "wide"
  },
  {
    id: "corte-infantil-01",
    src: "/images/portfolio/corte-infantil-01.webp",
    originalSrc: "/images/portfolio/originals/corte-infantil-01.png",
    category: "Cortes infantis",
    alt: "Corte infantil com cabelo platinado e laterais bem acabadas",
    caption: "Infantil estiloso",
    objectPosition: "center 30%",
    size: "standard"
  },
  {
    id: "corte-trancas-01",
    src: "/images/portfolio/corte-trancas-01.webp",
    originalSrc: "/images/portfolio/originals/corte-trancas-01.png",
    category: "Tranças e estilos diferenciados",
    alt: "Tranças masculinas com acabamento lateral e desenho limpo",
    caption: "Estilo diferenciado",
    objectPosition: "center 26%",
    size: "standard"
  },
  {
    id: "barba-acabamento-01",
    src: "/images/portfolio/barba-acabamento-01.webp",
    originalSrc: "/images/portfolio/originals/barba-acabamento-01.png",
    category: "Barba e acabamento",
    alt: "Barba masculina alinhada com acabamento na lateral e contorno definido",
    caption: "Barba e contorno",
    objectPosition: "center 36%",
    size: "wide"
  },
  {
    id: "detalhe-maquina-01",
    src: "/images/portfolio/detalhe-maquina-01.webp",
    originalSrc: "/images/portfolio/originals/detalhe-maquina-01.png",
    category: "Bastidores do atendimento",
    alt: "Detalhe de máquina e pente durante acabamento de corte masculino",
    caption: "Foco no detalhe",
    objectPosition: "center 46%",
    size: "tall"
  },
  {
    id: "bastidores-atendimento-01",
    src: "/images/portfolio/bastidores-atendimento-01.webp",
    originalSrc: "/images/portfolio/originals/bastidores-atendimento-01.png",
    category: "Bastidores do atendimento",
    alt: "Barbeiro mostrando acabamento de corte masculino dentro da barbearia",
    caption: "Acabamento visto de perto",
    objectPosition: "center 34%",
    size: "standard"
  }
];

export const heroImage = portfolioImages[0];
export const aboutImage = portfolioImages[0];
export const proofImage: PortfolioImage = {
  id: "barbeiro-vitor-atendimento-01",
  src: "/images/portfolio/barbeiro-vitor-atendimento-01.webp",
  originalSrc: "/images/portfolio/originals/barbeiro-vitor-atendimento-01.png",
  category: "Bastidores do atendimento",
  alt: "Vitor Gomes concentrado no atendimento de um cliente na barbearia",
  caption: "Foco no detalhe",
  objectPosition: "center 34%",
  size: "tall"
};
export const instagramPreviewImages = portfolioImages.slice(1, 5);
