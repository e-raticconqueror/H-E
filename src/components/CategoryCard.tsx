import Link from "next/link";

import { Category } from "@/lib/types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categoria/${category.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200/80"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={category.imageUrl}
        alt={category.name}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/45 transition group-hover:bg-black/50" />
      <div className="relative flex h-full flex-col justify-end p-6 text-white">
        <h3 className="text-lg font-bold">{category.name}</h3>
        <p className="mt-2 text-sm font-normal leading-relaxed text-white/90">{category.description}</p>
        <span className="mt-6 text-xs font-bold uppercase tracking-wider text-white/80">
          Ver productos
        </span>
      </div>
    </Link>
  );
}
