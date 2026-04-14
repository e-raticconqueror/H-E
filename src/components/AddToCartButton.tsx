"use client";

import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/cartStore";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 bg-zinc-900 px-6 text-sm font-medium text-white transition hover:bg-zinc-800"
    >
      Agregar al carrito
    </button>
  );
}
