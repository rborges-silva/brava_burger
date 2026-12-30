import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/graduate/400.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@/styles/globals.css";
import { business } from "@/data/business";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: `${business.name} | ${business.slogan}`,
  description: "Cardápio da Brava Burger: hambúrgueres, combos e bebidas. Peça pelo WhatsApp.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="pt-BR"><body><Header />{children}<Footer /></body></html>);
}
