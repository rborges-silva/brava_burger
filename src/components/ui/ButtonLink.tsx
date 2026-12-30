import type { ComponentProps } from "react";

/** Link externo com aparência de botão (mínimo de 44 px para toque). */
export function ButtonLink({ className = "", ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center bg-vinho px-5 font-titulo text-creme hover:bg-vermelho ${className}`}
      {...props} />
  );
}
