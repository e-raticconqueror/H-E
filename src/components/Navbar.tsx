"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CartIcon } from "@/components/CartIcon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const onDarkHero = isHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
        onDarkHero
          ? "border-transparent bg-transparent"
          : "border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className={cn(
            "text-2xl font-bold tracking-[0.18em] transition-colors md:text-3xl",
            onDarkHero ? "text-white" : "text-zinc-900",
          )}
        >
          YUKA
        </Link>
        <nav className="hidden gap-6 text-sm font-normal md:flex">
          <Link
            href="/categoria/hidratacion"
            className={cn(
              "transition-colors",
              onDarkHero ? "text-white/90 hover:text-white" : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Hidratación
          </Link>
          <Link
            href="/categoria/carbohidratos"
            className={cn(
              "transition-colors",
              onDarkHero ? "text-white/90 hover:text-white" : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Carbohidratos
          </Link>
          <Link
            href="/categoria/superfoods"
            className={cn(
              "transition-colors",
              onDarkHero ? "text-white/90 hover:text-white" : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            SuperFoods
          </Link>
          <Link
            href="/categoria/suplementos"
            className={cn(
              "transition-colors",
              onDarkHero ? "text-white/90 hover:text-white" : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Suplementos
          </Link>
          <Link
            href="/kits-de-performance"
            className={cn(
              "transition-colors",
              onDarkHero ? "text-white/90 hover:text-white" : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Kits de Performance
          </Link>
        </nav>
        <CartIcon variant={onDarkHero ? "light" : "dark"} />
      </div>
    </header>
  );
}
