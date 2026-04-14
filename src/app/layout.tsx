import type { Metadata } from "next";

import { LayoutShell } from "@/components/LayoutShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "YUKA",
  description: "Marketplace minimalista de nutricion deportiva.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Outfit (Google Fonts) según especificación del proyecto */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-zinc-50 text-zinc-900">
        <div className="flex min-h-full flex-col">
          <LayoutShell>{children}</LayoutShell>
        </div>
      </body>
    </html>
  );
}
