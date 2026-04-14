import { notFound } from "next/navigation";

import { AddToCartButton } from "@/components/AddToCartButton";
import { productsById } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = productsById.get(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14">
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.images[0]} alt={product.name} className="h-[380px] w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.slice(1).map((imageUrl) => (
              <div key={imageUrl} className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt={`${product.name} vista`} className="h-28 w-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-7">
          <header className="space-y-3 border-b border-zinc-200 pb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{product.brand}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">{product.name}</h1>
            <p className="text-zinc-600">{product.description}</p>
            <p className="text-2xl font-medium text-zinc-900">
              {new Intl.NumberFormat("es-AR", {
                style: "currency",
                currency: "ARS",
                maximumFractionDigits: 0,
              }).format(product.price)}
            </p>
            <AddToCartButton product={product} />
          </header>

          <article className="space-y-3">
            <h2 className="text-lg font-semibold text-zinc-900">Descripcion</h2>
            <p className="leading-relaxed text-zinc-600">{product.longDescription}</p>
          </article>

          <article className="space-y-3">
            <h2 className="text-lg font-semibold text-zinc-900">Beneficios</h2>
            <ul className="list-disc space-y-2 pl-5 text-zinc-600">
              {product.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </article>

          <article className="space-y-3">
            <h2 className="text-lg font-semibold text-zinc-900">Ingredientes</h2>
            <ul className="list-disc space-y-2 pl-5 text-zinc-600">
              {product.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </article>
        </section>
      </div>
    </div>
  );
}
