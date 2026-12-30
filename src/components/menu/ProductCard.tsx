import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatPrice } from "@/lib/formatPrice";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/menu";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col gap-3 border-2 border-vinho bg-creme p-4 text-preto">
      {product.image && (
        <img src={product.image} width={400} height={400} loading="lazy"
          alt={product.name}
          className="aspect-square w-full object-cover" />
      )}
      <div className="flex items-baseline justify-between gap-3 font-titulo text-vinho">
        <h3 className="text-lg">{product.name}</h3>
        <p className="whitespace-nowrap">{formatPrice(product.priceCents)}</p>
      </div>
      {product.description && <p>{product.description}</p>}
      <ButtonLink href={whatsappUrl(product.name)} className="mt-auto"
        aria-label={`Pedir ${product.name} no WhatsApp`}>Pedir no WhatsApp</ButtonLink>
    </article>
  );
}
