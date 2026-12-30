import Link from "next/link";

export const pages = [["/", "Início"], ["/cardapio/", "Cardápio"], ["/sobre/", "Sobre"]] as const;

export function Header() {
  return (
    <header className="border-b-4 border-double border-vinho">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <Link href="/"><img src="/images/logo.webp" alt="Brava Burger, início" width={88} height={67} /></Link>
        <nav aria-label="Principal" className="flex gap-2 font-titulo text-vinho">
          {pages.map(([href, label]) => <Link key={href} href={href} className="link">{label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
