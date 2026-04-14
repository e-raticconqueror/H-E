import { BadgeCheck, Package, Truck } from "lucide-react";

import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/lib/products";

const HERO_BG =
  "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1600&q=80";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <section className="relative flex min-h-[80vh] w-full flex-col justify-end bg-[#0a0a0a] px-6 pb-20 pt-28 md:justify-center md:pb-24 md:pt-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_BG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto w-full max-w-6xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">
            Marketplace de nutrición
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
            La energía detrás del rendimiento.
          </h1>
          <p className="max-w-2xl text-base font-normal leading-relaxed text-[#a3a3a3] md:text-lg">
            Productos seleccionados para hidratarte, recuperar y rendir mejor, todo en un solo lugar.
          </p>
        </div>
      </section>

      <section className="bg-[#fafafa] px-6 py-16 md:py-20">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Categorías</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1a14] px-6 py-16 text-white md:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">Por qué YUKA</h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <BadgeCheck className="h-6 w-6 text-emerald-400" aria-hidden />
              </div>
              <h3 className="text-lg font-bold">Marcas seleccionadas</h3>
              <p className="mt-2 text-sm font-normal leading-relaxed text-white/75">
                Productos curados con foco en calidad y transparencia.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <Truck className="h-6 w-6 text-emerald-400" aria-hidden />
              </div>
              <h3 className="text-lg font-bold">Envío rápido</h3>
              <p className="mt-2 text-sm font-normal leading-relaxed text-white/75">
                Logística pensada para que recibas tu pedido sin vueltas.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <Package className="h-6 w-6 text-emerald-400" aria-hidden />
              </div>
              <h3 className="text-lg font-bold">Sin complicaciones</h3>
              <p className="mt-2 text-sm font-normal leading-relaxed text-white/75">
                Compra clara, simple y sin ruido visual.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0a0a0a] px-6 py-10 text-sm text-zinc-400">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="font-normal text-white/90">YUKA © {new Date().getFullYear()}</p>
          <p className="font-normal text-zinc-500">Nutrición deportiva, con un enfoque minimalista.</p>
        </div>
      </footer>
    </div>
  );
}
