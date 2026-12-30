import type { NextConfig } from "next";

// Exportação estática: gera HTML em out/, sem servidor.
// A otimização de imagens do Next exige servidor, por isso fica desligada.
const config: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };
export default config;
