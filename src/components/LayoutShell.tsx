"use client";

import { usePathname } from "next/navigation";

import { Navbar } from "@/components/Navbar";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <Navbar />
      <main className={isHome ? "" : "pt-16"}>{children}</main>
    </>
  );
}
