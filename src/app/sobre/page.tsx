import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sobre | Brava Burger" };

const photos = [
  ["defumado", "Burger com queijo derretido e fumaça"], ["corte", "Burger cortado ao meio"],
  ["mao", "Burger na mão com queijo cremoso"], ["salada", "Burger com alface e tomate"],
  ["hero", "Burger com fumaça, segurado com luva"], ["brasa", "Burger ao lado da placa da Brava"],
];

export default function Sobre() {
  return (
    <main className="wrap">
      <h1 className="titulo">A Brava Burger</h1>
      <p className="mx-auto max-w-prose text-center text-lg">
        A arte do churrasco em forma de burger: hambúrgueres feitos na brasa, com opções que vão do defumado à salada.
      </p>
      <h2 className="titulo mt-10">Galeria</h2>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {photos.map(([file, alt]) => (
          <img key={file} src={`/images/${file}.webp`} alt={alt} loading="lazy" width={300} height={300}
            className="aspect-square w-full object-cover" />
        ))}
      </div>
    </main>
  );
}
