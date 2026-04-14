import Link from "next/link";

import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.images[0]}
        alt={product.name}
        className="h-56 w-full border-b border-zinc-200 object-cover"
      />
      <div className="space-y-3 p-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-zinc-500">{product.brand}</p>
          <h3 className="text-lg font-semibold text-zinc-900">{product.name}</h3>
        </div>
        <p className="text-sm leading-relaxed text-zinc-600">{product.description}</p>
        <p className="text-base font-medium text-zinc-900">
          {new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0,
          }).format(product.price)}
        </p>
        <Link
          href={`/producto/${product.id}`}
          className="inline-flex w-full items-center justify-center rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
        >
          Ver producto
        </Link>
      </div>
    </article>
  );
}
