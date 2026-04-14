import { productsById } from "@/lib/products";
import { PerformanceKit, Product } from "@/lib/types";

type ResolvedKitItem = {
  product: Product;
  quantityLabel: string;
  quantityForTotal: number;
  subtotal: number;
};

export type ResolvedPerformanceKit = PerformanceKit & {
  items: ResolvedKitItem[];
  totalPrice: number;
};

export const performanceKits: PerformanceKit[] = [
  {
    id: "kit-21k",
    name: "Kit 1 — Media Maratón (21K)",
    objective: "Energía sostenida + hidratación + evitar la pared.",
    imageUrl: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1400&q=80",
    includes: [
      { productId: "mix-geles-sin-cafeina-pont", quantityLabel: "4-6 geles", quantityForTotal: 5 },
      {
        productId: "electrolitos-frutos-rojos-suma",
        quantityLabel: "1-2 electrolitos por carrera",
        quantityForTotal: 2,
      },
      {
        productId: "supergreens-betterdiabla",
        quantityLabel: "1 porción previa (no durante)",
        quantityForTotal: 1,
      },
    ],
    usage: [
      "Antes: 1 porción de SuperGreens.",
      "Durante: 1 gel cada 30-40 min.",
      "Hidratación: 500-750 ml de agua con electrolitos.",
    ],
    insight:
      "La mayoría falla por falta de sodio y mal timing de carbohidratos, no por falta de fitness.",
  },
  {
    id: "kit-running-60-90",
    name: "Kit 2 — Entrenamiento Running (60-90 min)",
    objective: "Sostener energía sin sobrecargar el estómago.",
    imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1400&q=80",
    includes: [
      { productId: "mix-geles-sin-cafeina-pont", quantityLabel: "2-3 geles", quantityForTotal: 3 },
      {
        productId: "electrolitos-frutos-rojos-suma",
        quantityLabel: "1 electrolito",
        quantityForTotal: 1,
      },
    ],
    usage: [
      "Tomá 1 gel a los 30-40 min del entrenamiento.",
      "Usá electrolitos cuando haga calor o sudes más de lo habitual.",
    ],
    insight: "No hace falta meter 5 geles en entrenos cortos: es un error muy común.",
  },
  {
    id: "kit-fuerza-gym",
    name: "Kit 3 — Fuerza / Gimnasio",
    objective: "Mejor rendimiento en sala + recuperación consistente.",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=80",
    includes: [
      {
        productId: "gomitas-creatina-goom",
        quantityLabel: "1 pote de gomitas de creatina",
        quantityForTotal: 1,
      },
      {
        productId: "supergreens-betterdiabla",
        quantityLabel: "1 pote de SuperGreens",
        quantityForTotal: 1,
      },
    ],
    usage: [
      "Creatina: todos los días, entrenes o no entrenes.",
      "SuperGreens: por la mañana o post-entreno.",
    ],
    insight: "La creatina no es pre-workout: funciona por acumulación diaria.",
  },
  {
    id: "kit-energia-diaria",
    name: "Kit 4 — Energía diaria / Vida activa",
    objective: "Reducir bajones de energía y mantener foco durante el día.",
    imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1400&q=80",
    includes: [
      {
        productId: "supergreens-betterdiabla",
        quantityLabel: "1 pote de SuperGreens",
        quantityForTotal: 1,
      },
      {
        productId: "electrolitos-frutos-rojos-suma",
        quantityLabel: "1 pote de electrolitos SUMA",
        quantityForTotal: 1,
      },
    ],
    usage: [
      "Mañana: 1 porción de SuperGreens.",
      "Tarde: electrolitos, especialmente si tomaste café o te sentís deshidratado.",
    ],
    insight: "Mucha gente está deshidratada sin saberlo y lo interpreta como fatiga real.",
  },
  {
    id: "kit-fondo-largo",
    name: "Kit 5 — Fondo largo (running o bici +90 min)",
    objective: "Maximizar resistencia y estabilidad energética.",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1400&q=80",
    includes: [
      { productId: "mix-geles-sin-cafeina-pont", quantityLabel: "6-8 geles", quantityForTotal: 7 },
      {
        productId: "electrolitos-frutos-rojos-suma",
        quantityLabel: "2-3 electrolitos",
        quantityForTotal: 3,
      },
      {
        productId: "supergreens-betterdiabla",
        quantityLabel: "1 porción previa",
        quantityForTotal: 1,
      },
    ],
    usage: [
      "Objetivo de ingesta: 60-90 g de carbohidratos por hora (aprox. 2 geles/hora).",
      "Tomá electrolitos cada 60 min durante esfuerzos largos.",
      "Usá SuperGreens como preparación previa, no durante el fondo.",
    ],
    insight: "En fondos largos, esto ya es nutrición deportiva seria, no amateur.",
  },
];

export function getResolvedPerformanceKits(): ResolvedPerformanceKit[] {
  return performanceKits.map((kit) => {
    const items = kit.includes.map((entry) => {
      const product = productsById.get(entry.productId);
      if (!product) {
        throw new Error(`Producto inexistente en kit: ${entry.productId}`);
      }

      return {
        product,
        quantityLabel: entry.quantityLabel,
        quantityForTotal: entry.quantityForTotal,
        subtotal: product.price * entry.quantityForTotal,
      };
    });

    const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0);

    return {
      ...kit,
      items,
      totalPrice,
    };
  });
}
