import Link from "next/link";
import { ProductCard } from "@/components/menu/ProductCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { business } from "@/data/business";
import { menu } from "@/data/menu";
import { whatsappUrl } from "@/lib/whatsapp";

export default function Home() {
  return (
    <main>
      <section className="bg-preto text-creme">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="font-titulo text-4xl leading-tight md:text-5xl">{business.slogan}</h1>
            <p className="mt-4 text-lg">Feito na brasa. Feito pra você.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={whatsappUrl()}>Pedir no WhatsApp</ButtonLink>
              <Link href="/cardapio/" className="link border-2 border-creme px-5 font-titulo no-underline">Ver cardápio</Link>
            </div>
          </div>
          <img src="/images/hero.webp" alt="Hambúrguer da Brava Burger com queijo derretido" width={279} height={370}
            className="mx-auto w-full max-w-sm" />
        </div>
      </section>
      <section className="wrap">
        <h2 className="titulo">Nossos burgers</h2>
        <div className="grade">
          {menu.filter((p) => p.category === "hamburgueres").map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
      <section className="wrap text-center">
        <h2 className="titulo">Não é só burger, é Brava!</h2>
        <p>Defumado. Brasa. Burger.</p>
        <Link href="/sobre/" className="link">Conheça a marca</Link>
      </section>
      <section className="bg-vinho text-creme">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <img src="/images/mascote.webp" alt="Mascote da Brava Burger entregando de moto" width={279} height={334}
            loading="lazy" className="mx-auto w-full max-w-xs" />
          <div className="text-center">
            <h2 className="font-titulo text-3xl">Delivery Brava</h2>
            <p className="my-4">Faça seu pedido pelo WhatsApp.</p>
            <ButtonLink href={whatsappUrl()} className="border-2 border-creme">Chamar no WhatsApp</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
