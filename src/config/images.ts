/**
 * Fotos de veículos usadas no site.
 * Todas são gratuitas para uso comercial sob a Licença Unsplash
 * (https://unsplash.com/license). Créditos mantidos mesmo sem obrigação.
 * As imagens passam pelo otimizador do Next.js (mesmo domínio do site),
 * então o navegador do visitante não faz requisições ao Unsplash.
 *
 * Quando a Recitrack enviar fotos próprias (equipe, instalação, frota),
 * substitua aqui.
 */
export type Photo = { src: string; alt: string; credit: string; creditUrl: string; page: string };

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  hero: {
    src: u("photo-1755790974022-fe1c1834418c"),
    alt: "Carro escuro trafegando à noite em rua molhada, com faróis refletindo no asfalto",
    credit: "Dohyuk You",
    creditUrl: "https://unsplash.com/@okdohyuk",
    page: "https://unsplash.com/photos/a-black-car-drives-on-a-wet-street-at-night-fyxSrMWIL2Y",
  },
  car: {
    src: u("photo-1611172062119-05251ea06de8"),
    alt: "Carro em movimento numa avenida à noite, com rastros de luz",
    credit: "benjamin lehman",
    creditUrl: "https://unsplash.com/@abject",
    page: "https://unsplash.com/photos/black-car-on-road-during-night-time-gsFDI6xzJdw",
  },
  moto: {
    src: u("photo-1599179110650-f44e6906b537"),
    alt: "Motocicleta preta estacionada na rua à noite, com luzes azuis e roxas da cidade ao fundo",
    credit: "Hiep Duong",
    creditUrl: "https://unsplash.com/@hiepdaiduong93",
    page: "https://unsplash.com/photos/black-motorcycle-parked-on-street-during-night-time-F_KBOXsSO_U",
  },
  truck: {
    src: u("photo-1592805144716-feeccccef5ac"),
    alt: "Caminhão em rodovia ao entardecer, sob céu alaranjado",
    credit: "Josiah Farrow",
    creditUrl: "https://unsplash.com/@josiahfarrow",
    page: "https://unsplash.com/photos/semi-truck-on-highway-at-dusk-ucuOscdCaO4",
  },
  pickup: {
    src: u("photo-1776043904483-ea7e17b7a7b3"),
    alt: "Picape escura estacionada ao anoitecer, sob céu azul",
    credit: "Rana Singh",
    creditUrl: "https://unsplash.com/@ceorana",
    page: "https://unsplash.com/photos/dark-pickup-truck-parked-outside-at-dusk-dKlshzIX0Jw",
  },
  sedan: {
    src: u("photo-1686199948265-ddc4ebb1cc92"),
    alt: "Sedã preto percorrendo uma avenida da cidade à noite",
    credit: "Hyundai Motor Group",
    creditUrl: "https://unsplash.com/@hyundaimotorgroup",
    page: "https://unsplash.com/photos/a-black-car-driving-down-a-city-street-at-night-odmg2fspBBU",
  },
} satisfies Record<string, Photo>;
