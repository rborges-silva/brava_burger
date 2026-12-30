"use client";
import { useState } from "react";
import { ProductCard } from "@/components/menu/ProductCard";
import { menu } from "@/data/menu";
import type { Category } from "@/types/menu";

const sections: [Category, string][] = [["hamburgueres", "Hambúrgueres"], ["combos", "Combos"], ["bebidas", "Bebidas"]];

export function MenuList() {
  const [filter, setFilter] = useState<Category | "todos">("todos");
  return (
    <>
      <div role="group" aria-label="Filtrar cardápio" className="mb-4 flex flex-wrap justify-center gap-2">
        {([["todos", "Todos"], ...sections] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
            className="min-h-11 cursor-pointer border-2 border-vinho px-4 font-titulo text-vinho aria-pressed:bg-vinho aria-pressed:text-creme">
            {label}
          </button>
        ))}
      </div>
      {sections.filter(([id]) => filter === "todos" || filter === id).map(([id, label]) => (
        <section key={id} className="mt-8">
          <h2 className="mb-4 font-titulo text-2xl text-vinho">{label}</h2>
          <div className="grade">
            {menu.filter((p) => p.category === id).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
    </>
  );
}
