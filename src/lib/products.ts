import { Category, Product } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "hidratacion",
    name: "Hidratación",
    description: "Reposición inteligente de electrolitos para rendir mejor.",
    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80",
  },
  {
    slug: "carbohidratos",
    name: "Carbohidratos",
    description: "Energía sostenida para entrenos y competencia.",
    imageUrl: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&q=80",
  },
  {
    slug: "superfoods",
    name: "SuperFoods",
    description: "Nutrición funcional diaria con ingredientes completos.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  },
  {
    slug: "suplementos",
    name: "Suplementos",
    description: "Soporte específico para fuerza, recuperación y foco.",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
  },
];

export const products: Product[] = [
  {
    id: "supergreens-betterdiabla",
    name: "SuperGreens",
    brand: "BetterDiabla",
    category: "superfoods",
    description:
      "Blend vegetal diario para sumar energía, digestión liviana y micronutrientes clave.",
    longDescription:
      "SuperGreens está diseñado para simplificar tu rutina de bienestar con una mezcla funcional de superalimentos, proteínas vegetales, vitaminas y probióticos. Su perfil acompaña mañanas activas, ayuda a mantener buena digestión y aporta una base nutricional práctica para sostener hábitos consistentes.",
    benefits: [
      "Aporta energía natural sin estimulantes agresivos.",
      "Contribuye al bienestar digestivo y al equilibrio intestinal.",
      "Suma vitaminas y superalimentos en una sola toma diaria.",
      "Formato simple para mantener constancia durante la semana.",
    ],
    ingredients: [
      "Proteína de arveja y proteína de haba.",
      "Espinaca, brócoli, kale y espirulina en polvo.",
      "Moringa, remolacha, jengibre, cúrcuma y arándano.",
      "Probiótico Lactobacillus rhamnosus.",
      "Mezcla de vitaminas.",
    ],
    price: 64500,
    images: [
      "https://acdn-us.mitiendanube.com/stores/006/352/113/products/sg-limon-d69f7ef37c7c85210717591447332088-640-0.webp",
      "https://acdn-us.mitiendanube.com/stores/006/352/113/products/diabla_infoweb_productos_01-555455224364581d8017612384325437-50-0.webp",
      "https://acdn-us.mitiendanube.com/stores/006/352/113/products/diabla_infoweb_productos_02-1-ee31f5b53d52284f3c17634847826289-50-0.webp",
    ],
  },
  {
    id: "electrolitos-frutos-rojos-suma",
    name: "Electrolitos Frutos Rojos",
    brand: "SUMA",
    category: "hidratacion",
    description:
      "Electrolitos sin azúcar para hidratarte con un sabor dulce/salado muy equilibrado.",
    longDescription:
      "La fórmula de SUMA Frutos Rojos está pensada para quienes quieren hidratación efectiva antes, durante o después del entrenamiento. Combina sodio, potasio y magnesio en dosis funcionales, sin azúcares ni conservantes, para mantener rendimiento y recuperación en días exigentes.",
    benefits: [
      "Ayuda a reponer minerales clave perdidos por sudor.",
      "Favorece la función muscular y la recuperación.",
      "Sin azúcar agregada, ideal para uso diario.",
      "Se prepara rápido y se adapta a cualquier rutina.",
    ],
    ingredients: [
      "Sodio.",
      "Potasio.",
      "Magnesio.",
      "Sabor frutos rojos.",
      "Fórmula sin gluten, sin conservantes ni colorantes.",
    ],
    price: 32400,
    images: [
      "https://drinksuma.com/cdn/shop/files/Sesion_de_estudio-126.jpg?v=1749759723",
      "https://drinksuma.com/cdn/shop/files/Sesion_de_estudio-090.jpg?v=1749759727",
      "https://drinksuma.com/cdn/shop/files/Sesion_de_estudio-108.jpg?v=1749759740",
    ],
  },
  {
    id: "gomitas-creatina-goom",
    name: "Gomitas de Creatina",
    brand: "GOOM Nutrition",
    category: "suplementos",
    description:
      "Creatina en formato gomita para sumar fuerza y recuperación con máxima practicidad.",
    longDescription:
      "Las gomitas de creatina de GOOM entregan una alternativa cómoda para alcanzar tu dosis diaria sin batidos ni mezclas. Están orientadas a mejorar rendimiento en esfuerzos de alta intensidad, apoyar la recuperación entre series y facilitar la adherencia para resultados sostenidos.",
    benefits: [
      "Mejora potencia y capacidad de repetición en entrenamientos.",
      "Contribuye a una recuperación más rápida entre esfuerzos.",
      "Formato portable, fácil de consumir en cualquier momento.",
      "Favorece la constancia diaria, clave para notar resultados.",
    ],
    ingredients: [
      "Monohidrato de creatina.",
      "Agua y gelatina sin sabor.",
      "Ácido cítrico.",
      "Esencia sabor blueberry.",
      "Azúcar y glucosa.",
    ],
    price: 49990,
    images: [
      "https://goomnutrition.com/cdn/shop/files/CREATINA_PORTADA_3.png?v=1769103959&width=2048",
      "https://goomnutrition.com/cdn/shop/files/DATOS_CREATINA_3_093a0ba0-6a04-481c-9998-841608e3180a.png?v=1769103959&width=1080",
      "https://goomnutrition.com/cdn/shop/files/DATOS_CREATINA_2_6c5a82fe-ee90-47e7-8c40-a19c559eb496.png?v=1769103959&width=1080",
    ],
  },
  {
    id: "mix-geles-sin-cafeina-pont",
    name: "Mix Geles Energizantes Sin Cafeína",
    brand: "PONT",
    category: "carbohidratos",
    description:
      "Pack de geles energéticos para sostener el ritmo con energía disponible y sin cafeína.",
    longDescription:
      "Este mix de PONT está pensado para sesiones largas, fondos y carreras donde necesitás energía continua sin usar estimulantes. Su propuesta prioriza una absorción práctica en movimiento, con sobres listos para consumir y buena tolerancia en contextos de esfuerzo prolongado.",
    benefits: [
      "Aporta energía rápida para sostener intensidad.",
      "Sin cafeína, ideal para quienes prefieren una fórmula neutra.",
      "Formato sobre, cómodo para entrenamiento y competencia.",
      "Útil para estrategias de carga de carbohidratos en esfuerzo.",
    ],
    ingredients: [
      "Base de carbohidratos SmartBased.",
      "Matriz sin cafeína.",
      "Saborizantes y componentes funcionales del blend.",
    ],
    price: 29500,
    images: [
      "https://acdn-us.mitiendanube.com/stores/005/883/700/products/__mix-sin-caf_pdp-1-57613b1432626d479117700467656259-640-0.webp",
      "https://acdn-us.mitiendanube.com/stores/005/883/700/products/__mix-sin-caf_pdp-2-1-c4ed1a5a379fe2716417701383187051-50-0.webp",
      "https://acdn-us.mitiendanube.com/stores/005/883/700/products/__mix-sin-caf_pdp-3-82afc3c3307cf4f83417700467650657-50-0.webp",
    ],
  },
];

export const productsById = new Map(products.map((product) => [product.id, product]));
