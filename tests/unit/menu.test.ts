import { describe, expect, it } from "vitest";
import { menu } from "@/data/menu";
import { formatPrice } from "@/lib/formatPrice";
import { whatsappUrl } from "@/lib/whatsapp";

describe("cardápio", () => {
  it("tem os preços do cardápio oficial", () => {
    expect(Object.fromEntries(menu.map((p) => [p.id, p.priceCents]))).toEqual({
      "b-defumado": 3500, "b-brasa": 3000, "b-salada": 2500, "b-brava-jr": 1990,
      "combo-defumado": 4000, "combo-brasa": 3500, "combo-salada": 3000,
      coca: 700, "coca-zero": 700, sprite: 700, litro: 999,
    });
  });
  it("formata em reais", () => {
    expect(formatPrice(1990).replace(/\s/g, " ")).toBe("R$ 19,90");
  });
  it("monta o link do WhatsApp", () => {
    const url = new URL(whatsappUrl("B Brasa"));
    expect(url.pathname).toBe("/5583987251218");
    expect(url.searchParams.get("text")).toBe("Olá! Quero pedir: B Brasa.");
  });
});
