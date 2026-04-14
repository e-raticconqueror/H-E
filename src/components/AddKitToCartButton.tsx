"use client";

import { useState } from "react";

import { useCartStore } from "@/lib/cartStore";

interface AddKitToCartButtonProps {
  kitId: string;
  kitName: string;
  kitPrice: number;
  imageUrl: string;
}

export function AddKitToCartButton({
  kitId,
  kitName,
  kitPrice,
  imageUrl,
}: AddKitToCartButtonProps) {
  const addCustomItem = useCartStore((state) => state.addCustomItem);
  const [feedback, setFeedback] = useState("");

  const handleAddKit = () => {
    addCustomItem({
      id: `kit:${kitId}`,
      name: kitName,
      price: kitPrice,
      image: imageUrl,
    });
    setFeedback("Kit agregado al carrito.");
    setTimeout(() => setFeedback(""), 2200);
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleAddKit}
        className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 bg-zinc-900 px-5 text-sm font-bold text-white transition hover:bg-zinc-800"
      >
        Agregar kit al carrito
      </button>
      {feedback ? <p className="text-sm text-zinc-500">{feedback}</p> : null}
    </div>
  );
}
