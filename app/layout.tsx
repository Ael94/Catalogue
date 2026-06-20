import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Quincaillerie Pro | Catalogue professionnel de visserie et outillage",
  description:
    "Catalogue professionnel en français pour vis, tournevis, chevilles, forets et accessoires, avec recherche, filtres et contact commercial.",
  keywords: [
    "quincaillerie",
    "catalogue visserie",
    "tournevis",
    "chevilles",
    "forets",
    "accessoires outillage",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
