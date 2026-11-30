/**
 * Fonte única de verdade para as informações comerciais da Recitrack.
 *
 * REGRA DO PROJETO: nada de preços, depoimentos, estatísticas ou
 * funcionalidades fictícias. Todo dado ainda não confirmado pela empresa
 * fica como `null` ou com `confirmed: false`. Na interface, esses itens
 * aparecem com o selo "A confirmar" (veja <Pending />) e o script
 * `npm run check:content` lista tudo o que falta antes da publicação.
 */

export type Confirmable<T> = { value: T; confirmed: boolean };

export const site = {
  name: "Recitrack Rastreamento",
  shortName: "Recitrack",
  /** URL final de produção. A confirmar quando o domínio for definido. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.recitrack.com.br",
  urlConfirmed: false,
  locale: "pt_BR",

  description:
    "Rastreamento e monitoramento veicular para proteger seu veículo e dar mais controle sobre a sua rotina.",

  contact: {
    /** Número do WhatsApp no formato internacional, só dígitos. Ex.: 5581999999999 */
    whatsapp: null as string | null,
    phone: null as string | null,
    email: null as string | null,
  },

  /** Endereço físico para SEO local (JSON-LD). Preencher apenas com dados reais. */
  address: null as null | {
    street: string;
    district: string;
    city: string;
    state: string;
    postalCode: string;
  },

  /** Cidades/regiões atendidas. */
  serviceAreas: [] as string[],

  /** Horário de atendimento comercial. */
  openingHours: null as string | null,

  social: {
    instagram: "https://www.instagram.com/recitrackrastreamento/",
  },

  /** Link da plataforma oficial do cliente, se existir. */
  clientArea: null as string | null,

  /** Público-alvo: pessoa física, frotas ou ambos. */
  audience: { value: "ambos" as "pf" | "frotas" | "ambos", confirmed: false },
} as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "radar" | "lock" | "route" | "fence" | "bell" | "smartphone" | "headset" | "truck";
  confirmed: boolean;
};

/**
 * Serviços comuns do segmento. Nenhum está confirmado pela Recitrack ainda:
 * a empresa precisa validar quais realmente oferece antes da publicação.
 */
export const services: Service[] = [
  {
    id: "tempo-real",
    title: "Localização em tempo real",
    description: "Acompanhe onde seu veículo está a qualquer momento, pelo celular ou computador.",
    icon: "radar",
    confirmed: false,
  },
  {
    id: "bloqueio",
    title: "Bloqueio remoto",
    description: "Em caso de roubo ou furto, o veículo pode ser bloqueado à distância com segurança.",
    icon: "lock",
    confirmed: false,
  },
  {
    id: "historico",
    title: "Histórico de trajetos",
    description: "Consulte por onde o veículo passou, com data, horário e paradas.",
    icon: "route",
    confirmed: false,
  },
  {
    id: "cerca",
    title: "Cerca virtual",
    description: "Defina áreas no mapa e seja avisado quando o veículo entrar ou sair delas.",
    icon: "fence",
    confirmed: false,
  },
  {
    id: "alertas",
    title: "Alertas no celular",
    description: "Notificações de ignição, movimentação e eventos importantes do veículo.",
    icon: "bell",
    confirmed: false,
  },
  {
    id: "central",
    title: "Central de atendimento",
    description: "Equipe pronta para orientar e acionar os procedimentos em caso de ocorrência.",
    icon: "headset",
    confirmed: false,
  },
];

export type Segment = { id: string; title: string; description: string; confirmed: boolean };

export const segments: Segment[] = [
  {
    id: "pf",
    title: "Para você",
    description: "Carros e motos particulares, com acompanhamento simples pelo celular.",
    confirmed: false,
  },
  {
    id: "frotas",
    title: "Para empresas e frotas",
    description: "Visão de todos os veículos em um só lugar para organizar rotas e equipes.",
    confirmed: false,
  },
];

export type Faq = { q: string; a: string; confirmed: boolean };

export const faqs: Faq[] = [
  {
    q: "Como funciona o rastreamento veicular?",
    a: "Um equipamento instalado no veículo envia sua localização periodicamente pela rede de dados. Essas informações ficam disponíveis para você em uma plataforma ou aplicativo.",
    confirmed: true,
  },
  {
    q: "A instalação danifica o veículo?",
    a: "A instalação é feita por técnicos, sem cortes ou alterações aparentes. Os detalhes do procedimento são informados no atendimento.",
    confirmed: false,
  },
  {
    q: "Quais veículos podem ser rastreados?",
    a: "Informaremos os tipos de veículos atendidos (carros, motos, caminhões, máquinas) assim que forem confirmados.",
    confirmed: false,
  },
  {
    q: "Em quais cidades a Recitrack atende?",
    a: "A lista de cidades e regiões atendidas será publicada aqui. Enquanto isso, fale conosco pelo WhatsApp.",
    confirmed: false,
  },
  {
    q: "Como solicito um orçamento?",
    a: "Preencha o formulário desta página ou chame no WhatsApp. Um consultor responde com uma proposta para o seu caso.",
    confirmed: true,
  },
  {
    q: "Meus dados ficam protegidos?",
    a: "Tratamos seus dados conforme a LGPD, apenas para responder ao seu contato. Veja a Política de Privacidade para mais detalhes.",
    confirmed: true,
  },
];

/** Planos comerciais: vazio até a Recitrack confirmar. Nunca inventar preços. */
export const plans: { id: string; name: string; summary: string; features: string[] }[] = [];

export function whatsappLink(message?: string) {
  if (!site.contact.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.contact.whatsapp}${text}`;
}

export const defaultWhatsappMessage =
  "Olá! Vim pelo site da Recitrack e gostaria de saber mais sobre o rastreamento veicular.";
