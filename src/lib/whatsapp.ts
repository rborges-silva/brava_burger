import { business } from "@/data/business";

export function whatsappUrl(productName?: string) {
  const message = productName
    ? `Olá! Quero pedir: ${productName}.`
    : "Olá! Quero fazer um pedido.";
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
