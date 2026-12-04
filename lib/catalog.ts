/**
 * Sample catalog lifted from the prototype. Reference prices, no stock.
 * Replace with the real data source when the store is wired up.
 */

export type CategorySlug =
  | "all"
  | "refills"
  | "lampbue"
  | "home"
  | "perfumes"
  | "care";

export type Category = {
  slug: CategorySlug;
  label: string;
  description: string;
  image?: string;
  imageAlt?: string;
  treatment?: "packshot" | "lifestyle";
  tag?: string;
};

export const categories: Category[] = [
  {
    slug: "refills",
    label: "Recargas y bidones",
    description: "Elegí primero para qué producto",
    image: "/images/bidon-lampbue.jpg",
    imageAlt: "Bidón LampBue",
    treatment: "packshot",
    tag: "Volvé a tu aroma",
  },
  {
    slug: "lampbue",
    label: "LampBue",
    description: "Lámparas para tu ritual",
    image: "/images/lampbue-gaudi-turquesa.jpg",
    imageAlt: "LampBue Gaudí turquesa",
    treatment: "packshot",
  },
  {
    slug: "home",
    label: "Difusores y textiles",
    description: "Fragancias para tus espacios",
    image: "/images/difusores-de-varas.webp",
    imageAlt: "Difusores de varas",
    treatment: "lifestyle",
  },
  {
    slug: "perfumes",
    label: "Perfumes personales",
    description: "Encontrá el que habla de vos",
    image: "/images/perfume-bosque-aromatico.jpg",
    imageAlt: "Perfume personal Bosque Aromático",
    treatment: "packshot",
  },
  {
    slug: "care",
    label: "Cuidado personal",
    description: "Un momento para vos",
    image: "/images/cuidado-corporal.jpg",
    imageAlt: "Línea de cuidado corporal",
    treatment: "lifestyle",
  },
];

export type Product = {
  id: number;
  name: string;
  category: CategorySlug;
  kind: string;
  description: string;
  image: string;
  price: number;
  badge: string;
  hasVariants?: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Gaudí turquesa",
    category: "lampbue",
    kind: "Lámpara catalítica",
    description: "LampBue · vidrio mosaico",
    image: "/images/lampbue-gaudi-turquesa.jpg",
    price: 135000,
    badge: "Tu ritual en casa",
  },
  {
    id: 2,
    name: "Bidón LampBue",
    category: "refills",
    kind: "Recarga para LampBue",
    description: "1,5 L · elegí tu fragancia",
    image: "/images/bidon-lampbue.jpg",
    price: 79000,
    badge: "Para LampBue",
    hasVariants: true,
  },
  {
    id: 3,
    name: "Gardenia",
    category: "perfumes",
    kind: "Perfume personal",
    description: "Línea Clásica · 100 ml",
    image: "/images/perfume-gardenia.jpg",
    price: 89000,
    badge: "Perfume personal",
  },
  {
    id: 4,
    name: "Bosque Aromático",
    category: "perfumes",
    kind: "Eau de parfum",
    description: "Perfume personal · 100 ml",
    image: "/images/perfume-bosque-aromatico.jpg",
    price: 96000,
    badge: "Perfume personal",
  },
  {
    id: 5,
    name: "Hojas de Higo",
    category: "refills",
    kind: "Bidón para LampBue",
    description: "Serendipia · 1,5 L",
    image: "/images/recarga-lampbue-hojas-de-higo.jpg",
    price: 79000,
    badge: "Para LampBue",
  },
  {
    id: 6,
    name: "Morocco Lui",
    category: "perfumes",
    kind: "Perfume personal",
    description: "Morocco · 100 ml",
    image: "/images/perfume-morocco-lui.jpg",
    price: 105000,
    badge: "Perfume personal",
  },
  {
    id: 7,
    name: "Repuesto LampBue",
    category: "refills",
    kind: "Recarga para LampBue",
    description: "500 ml · elegí tu fragancia",
    image: "/images/repuesto-lampbue.webp",
    price: 48000,
    badge: "Para LampBue",
    hasVariants: true,
  },
];

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "541136020075";
export const WHATSAPP_URL = `https://wa.me/${whatsappNumber}`;
