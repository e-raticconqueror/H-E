"use client";

import Link from "next/link";

import { useCartStore } from "@/lib/cartStore";
import { cn } from "@/lib/utils";

type CartIconProps = {
  variant?: "light" | "dark";
};

export function CartIcon({ variant = "dark" }: CartIconProps) {
  const totalItems = useCartStore((state) =>
    state.items.reduce((acc, item) => acc + item.quantity, 0),
  );

  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label={`Carrito con ${totalItems} producto${totalItems === 1 ? "" : "s"}`}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
        isLight
          ? "border-white/30 bg-white/10 text-white hover:bg-white/15"
          : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.2" />
        <circle cx="18" cy="20" r="1.2" />
        <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 8H7.2" />
      </svg>
      <span
        className={cn(
          "absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full border px-1 text-xs font-bold leading-none",
          isLight
            ? "border-white/30 bg-white text-zinc-900"
            : "border-zinc-200 bg-zinc-100 text-zinc-800",
        )}
      >
        {totalItems}
      </span>
    </Link>
  );
}
