export const WHATSAPP_NUMBER = "5538998733514"
export const WHATSAPP_LINK = "https://wa.me/5538998733514"
export const INSTAGRAM_LINK = "https://www.instagram.com/jualistore/"

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export interface Product {
  id: number
  name: string
  description: string
  priceRange: string
  tag: "novo" | "atemporal" | "best-seller"
  color: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Vestido Midi Linho",
    description: "Leveza e elegância para o dia a dia.",
    priceRange: "R$ 189 - R$ 229",
    tag: "novo",
    color: "#D4C5B0",
  },
  {
    id: 2,
    name: "Blusa Cropped Algodão",
    description: "Conforto com recorte moderno.",
    priceRange: "R$ 89 - R$ 119",
    tag: "best-seller",
    color: "#B8C5B2",
  },
  {
    id: 3,
    name: "Calça Wide Leg",
    description: "Caimento perfeito, modelagem solta.",
    priceRange: "R$ 159 - R$ 199",
    tag: "atemporal",
    color: "#C4B8A8",
  },
  {
    id: 4,
    name: "Conjunto Alfaiataria",
    description: "Sofisticação para qualquer ocasião.",
    priceRange: "R$ 289 - R$ 349",
    tag: "novo",
    color: "#A8A8A0",
  },
  {
    id: 5,
    name: "Saia Midi Plissada",
    description: "Movimento e charme em cada passo.",
    priceRange: "R$ 129 - R$ 169",
    tag: "atemporal",
    color: "#C8BEB0",
  },
  {
    id: 6,
    name: "Camisa Oversized",
    description: "Estilo despojado com toque elegante.",
    priceRange: "R$ 119 - R$ 149",
    tag: "best-seller",
    color: "#B0B8C0",
  },
]

export interface BestSeller {
  id: number
  name: string
  description: string
  priceRange: string
  badge: string
  color: string
}

export const bestSellers: BestSeller[] = [
  {
    id: 1,
    name: "Vestido Longo Crepe",
    description: "Peça coringa para eventos e jantares. Tecido leve e caimento impecável.",
    priceRange: "R$ 259 - R$ 319",
    badge: "Esgota rápido",
    color: "#C4B098",
  },
  {
    id: 2,
    name: "Blazer Estruturado",
    description: "O queridinho da semana. Combina com tudo, do escritório ao happy hour.",
    priceRange: "R$ 219 - R$ 279",
    badge: "Queridinho da semana",
    color: "#A0A098",
  },
  {
    id: 3,
    name: "Macacão Pantalona",
    description: "Praticidade com elegância. Uma peça, um look completo.",
    priceRange: "R$ 199 - R$ 259",
    badge: "Mais pedido",
    color: "#B8B0A0",
  },
]

export interface Testimonial {
  id: number
  name: string
  city: string
  text: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mariana S.",
    city: "Belo Horizonte - MG",
    text: "Atendimento incrível! Me ajudaram a escolher o look perfeito pro casamento da minha irmã. Super recomendo.",
  },
  {
    id: 2,
    name: "Camila R.",
    city: "São Paulo - SP",
    text: "As peças são lindas e a qualidade é surpreendente. Já fiz três pedidos e todos chegaram rápido.",
  },
  {
    id: 3,
    name: "Fernanda L.",
    city: "Montes Claros - MG",
    text: "Comprar pelo WhatsApp é muito prático. A Juáli me mandou fotos e vídeos de cada peça. Amei!",
  },
  {
    id: 4,
    name: "Patrícia M.",
    city: "Brasília - DF",
    text: "Curadoria perfeita. Cada peça é pensada com carinho. Virei cliente fiel.",
  },
  {
    id: 5,
    name: "Juliana A.",
    city: "Bocaiúva - MG",
    text: "Sempre passo na loja e saio com novidades. O atendimento é como conversar com uma amiga.",
  },
  {
    id: 6,
    name: "Beatriz F.",
    city: "Rio de Janeiro - RJ",
    text: "Encontrei peças que não acho em lugar nenhum. A Juáli tem um olhar especial pra moda.",
  },
]
