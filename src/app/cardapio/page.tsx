import type { Metadata } from "next";
import { MenuList } from "@/components/menu/MenuList";

export const metadata: Metadata = { title: "Cardápio | Brava Burger" };

export default function Cardapio() {
  return (<main className="wrap"><h1 className="titulo">Cardápio</h1><MenuList /></main>);
}
