import { AddKitToCartButton } from "@/components/AddKitToCartButton";
import { getResolvedPerformanceKits } from "@/lib/kits";

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export default function KitsDePerformancePage() {
  const kits = getResolvedPerformanceKits();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14">
      <header className="mb-12 space-y-4 border-b border-zinc-200 pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
          Kits de Performance
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-zinc-600">
          Combinaciones listas para usar con estrategia nutricional clara. Cada kit agrupa
          productos de YUKA para objetivos concretos: correr mejor, recuperar más rápido y sostener
          energía en el día.
        </p>
      </header>

      <section className="space-y-8">
        {kits.map((kit) => (
          <article key={kit.id} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-64 lg:min-h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={kit.imageUrl} alt={kit.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/25" />
              </div>

              <div className="p-6 md:p-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{kit.name}</h2>
                  <p className="text-sm font-bold uppercase tracking-wide text-zinc-500">Objetivo</p>
                  <p className="text-zinc-700">{kit.objective}</p>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-500">
                        Productos incluidos
                      </h3>
                      <ul className="mt-3 space-y-3">
                        {kit.items.map((item) => (
                          <li
                            key={`${kit.id}-${item.product.id}`}
                            className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3"
                          >
                            <p className="font-bold text-zinc-900">{item.product.name}</p>
                            <p className="text-sm text-zinc-600">
                              {item.quantityLabel} · {item.product.brand}
                            </p>
                            <p className="text-sm text-zinc-600">
                              Precio unitario: {currency.format(item.product.price)}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-500">
                        Cómo usar
                      </h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-700">
                        {kit.usage.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <aside className="space-y-5 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-500">
                        Insight
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-700">{kit.insight}</p>
                    </div>
                    <div className="border-t border-zinc-200 pt-4">
                      <p className="text-sm text-zinc-500">Precio del kit</p>
                      <p className="text-3xl font-bold tracking-tight text-zinc-900">
                        {currency.format(kit.totalPrice)}
                      </p>
                    </div>
                    <AddKitToCartButton
                      kitId={kit.id}
                      kitName={kit.name}
                      kitPrice={kit.totalPrice}
                      imageUrl={kit.imageUrl}
                    />
                  </aside>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
