export interface Product {
  id: number;
  name: string;
  subtitle: string;
  description?: string;
  price: string;
  oldPrice?: string;
  promoPrice?: string;
  promoPercentage?: number;
  image: string;
  tag?: string;
  colors: string[];
  category: "femme" | "homme" | "accessoires" | "maison" | "enfants";
  isNew?: boolean;
  isOnSale?: boolean;
}

/** Maps color names used in the DB to their display hex value. */
export const COLOR_HEX: Record<string, string> = {
  "Noir":         "#1a1a1a",
  "Blanc":        "#fafafa",
  "Beige":        "#d4c4a8",
  "Camel":        "#c19a6b",
  "Ivoire":       "#f5f0e8",
  "Taupe":        "#8b7355",
  "Bordeaux":     "#722f37",
  "Bleu Marine":  "#1c3557",
  "Kaki":         "#78866b",
  "Rose Poudré":  "#f4c2c2",
  "Vert Sauge":   "#7c9e7c",
  "Gris":         "#808080",
  "Marron":       "#8b4513",
  "Terracotta":   "#c75b39",
  "Ocre":         "#cc7722",
  "Crème":        "#fffdd0",
};

/** Returns a CSS-usable color value whether the input is a name or hex. */
export function resolveColor(color: string): string {
  if (color.startsWith("#")) return color;
  return COLOR_HEX[color] ?? "#ccc";
}

export const PRESET_COLORS = Object.keys(COLOR_HEX);

export const productsData: Product[] = [
  // Femme
  {
    id: 1,
    name: "Manteau Cachemire Ceinturé",
    subtitle: "Collection Hiver",
    price: "1 250",
    image: "/images/product-coat.png",
    tag: "Nouveau",
    colors: ["Beige", "Noir", "Camel"],
    category: "femme",
    isNew: true,
  },
  {
    id: 2,
    name: "Robe Soie Minimaliste",
    subtitle: "Édition Limitée",
    price: "1 890",
    image: "/images/product-dress.png",
    tag: "Exclusif",
    colors: ["Noir", "Bordeaux"],
    category: "femme",
  },
  {
    id: 3,
    name: "Blazer Structuré en Laine",
    subtitle: "Intemporel",
    price: "950",
    image: "/images/product-blazer.png",
    colors: ["Gris", "Noir", "Camel"],
    category: "femme",
  },
  {
    id: 4,
    name: "Pantalon Palazzo Fluide",
    subtitle: "Nouvelle Saison",
    price: "680",
    image: "/images/product-pants.png",
    tag: "Tendance",
    colors: ["Ivoire", "Noir"],
    category: "femme",
    isNew: true,
  },
  {
    id: 5,
    name: "Caftan Moderne Crêpe Soie",
    subtitle: "Héritage revisité",
    price: "3 200",
    image: "/images/product-dress.png",
    tag: "Artisanat",
    colors: ["Noir", "Beige"],
    category: "femme",
  },
  {
    id: 6,
    name: "Gilet Long Brodé",
    subtitle: "Savoir-faire Fès",
    price: "850",
    oldPrice: "1 150",
    promoPrice: "850",
    promoPercentage: 25,
    image: "/images/product-coat.png",
    tag: "-25%",
    colors: ["Ivoire", "Camel"],
    category: "femme",
    isOnSale: true,
  },
  // Homme
  {
    id: 7,
    name: "Manteau Droit Laine",
    subtitle: "Élégance urbaine",
    price: "1 450",
    image: "/images/product-coat.png",
    colors: ["Noir", "Gris", "Bleu Marine"],
    category: "homme",
    isNew: true,
  },
  {
    id: 8,
    name: "Veste Col Officier",
    subtitle: "Inspiration traditionnelle",
    price: "980",
    image: "/images/product-blazer.png",
    tag: "Best-seller",
    colors: ["Noir", "Camel"],
    category: "homme",
  },
  {
    id: 9,
    name: "Pantalon Pince Lin",
    subtitle: "Confort premium",
    price: "650",
    image: "/images/product-pants.png",
    colors: ["Gris", "Ivoire"],
    category: "homme",
  },
  // Accessoires
  {
    id: 10,
    name: "Sac Structuré Cuir Pleine Fleur",
    subtitle: "Fait main au Maroc",
    price: "2 100",
    image: "/images/product-bag.png",
    tag: "Artisanat",
    colors: ["Camel", "Noir", "Bordeaux"],
    category: "accessoires",
    isNew: true,
  },
  {
    id: 11,
    name: "Ceinture Fine Cuir",
    subtitle: "Détails tressés",
    price: "250",
    image: "/images/product-bag.png",
    colors: ["Noir", "Camel"],
    category: "accessoires",
  },
];
