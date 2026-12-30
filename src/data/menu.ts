import type { Product } from "@/types/menu";

const burger = (id: string, name: string, priceCents: number, description: string): Product =>
  ({ id, name, priceCents, description, category: "hamburgueres" });
const drink = (id: string, name: string, priceCents: number): Product =>
  ({ id, name, priceCents, category: "bebidas" });
const combo = (id: string, name: string, priceCents: number): Product =>
  ({ id, name, priceCents, category: "combos", description: "Burger + refrigerante lata 350 ml." });

/** Fonte única do cardápio oficial. */
export const menu: readonly Product[] = [
  { ...burger("b-defumado", "B Defumado", 3500, "Blend de 180 g defumado, queijo prato, tomate confit e maionese de alho negro."), image: "/images/defumado.webp" },
  { ...burger("b-brasa", "B Brasa", 3000, "Blend de 180 g e creme de três queijos."), image: "/images/brasa.webp" },
  { ...burger("b-salada", "B Salada", 2500, "Blend de 180 g, queijo mozarela, alface, tomate e cebola."), image: "/images/salada.webp" },
  { ...burger("b-brava-jr", "B Brava Jr", 1990, "Blend 120 g, queijo cheddar e ketchup artesanal."), image: "/images/jr.webp" },
  { ...combo("combo-defumado", "Combo Defumado", 4000), image: "/images/defumado.webp" },
  { ...combo("combo-brasa", "Combo Brasa", 3500), image: "/images/brasa.webp" },
  { ...combo("combo-salada", "Combo Salada", 3000), image: "/images/salada.webp" },
  { ...drink("coca", "Coca-Cola 350 ml", 700), image: "/images/coca.webp" },
  { ...drink("coca-zero", "Coca-Cola Zero 350 ml", 700), image: "/images/coca-zero.webp" },
  { ...drink("sprite", "Sprite 350 ml", 700), image: "/images/sprite.webp" },
  { ...drink("litro", "Pepsi ou Guaraná Antarctica 1 L", 999), image: "/images/litro.webp" },
];
