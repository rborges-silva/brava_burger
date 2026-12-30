export type Category = "hamburgueres" | "combos" | "bebidas";

export interface Product {
  id: string;
  name: string;
  category: Category;
  /** Em centavos, para evitar erros de arredondamento. */
  priceCents: number;
  description?: string;
  /** Caminho em public/ (ex.: "/images/b-brasa.webp"). Sem ele, aparece o provisório. */
  image?: string;
}
