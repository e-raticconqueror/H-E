import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import { CategorySlug, Product } from "@/lib/types";

interface CategoryPageProps {
  params: Promise<{ categoria: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoria } = await params;
  const selectedCategory = categories.find((item) => item.slug === categoria);

  if (!selectedCategory) {
    notFound();
  }

  const productsByBrand = products
    .filter((p) => p.category === (categoria as CategorySlug))
    .reduce(
      (acc, product) => {
        if (!acc[product.brand]) acc[product.brand] = [];
        acc[product.brand].push(product);
        return acc;
      },
      {} as Record<string, Product[]>,
    );

  const totalCount = Object.values(productsByBrand).reduce((sum, list) => sum + list.length, 0);

  const brandSections = Object.entries(productsByBrand).sort(([a], [b]) =>
    a.localeCompare(b, "es"),
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14">
      <nav className="mb-6 text-sm text-zinc-500" aria-label="Migas de pan">
        <Link href="/" className="transition hover:text-zinc-900">
          Inicio
        </Link>
        <span className="mx-2 text-zinc-400" aria-hidden>
          ›
        </span>
        <span className="text-zinc-900">{selectedCategory.name}</span>
      </nav>

      <header className="mb-12 space-y-2 border-b border-zinc-200 pb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          {selectedCategory.name}
        </h1>
        <p className="text-sm text-zinc-500">
          {totalCount === 1 ? "1 producto" : `${totalCount} productos`} en esta categoría
        </p>
      </header>

      {brandSections.map(([brand, brandProducts], index) => (
        <section key={brand} className={index > 0 ? "mt-16" : undefined}>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-zinc-900">{brand}</h2>
            <p className="text-sm text-gray-400">
              {brandProducts.length === 1
                ? "1 producto"
                : `${brandProducts.length} productos`}
            </p>
          </div>
          <hr className="my-4 border-zinc-200" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brandProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
