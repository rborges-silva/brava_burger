# Brava Burger (front-end)

Site com início, cardápio e sobre. Fotos provisórias recortadas do Instagram: trocar pelas originais. Requer Node 20.9 ou mais recente.

    npm install
    npm run dev        # http://localhost:3000
    npm test
    npm run typecheck
    npm run build      # site estático em out/

## Trocar as fotos provisórias
Coloque o arquivo em `public/images/` e informe o caminho no campo `image` do produto em `src/data/menu.ts`.
