# Máscaras vs Cabelleras TCG

Landing page hecha con Vue 3 y Vite.

## Estructura

- `src/App.vue` compone las secciones de la página.
- `src/components/layout/` contiene el encabezado y el pie de página.
- `src/components/sections/` contiene las secciones principales, incluida la guía rápida de juego.
- `src/components/cards/` contiene tarjetas reutilizables y la galería de cartas destacadas.
- `src/components/brand/` y `src/components/illustrations/` contienen elementos visuales reutilizables.
- `src/data/siteContent.js` centraliza enlaces, productos, precios, envíos y datos de juego.
- `src/components/sections/ProductsSection.vue` presenta el catálogo, disponibilidad y condiciones de compra conocidas.
- `src/assets/cards/` guarda las cartas extraídas del reglamento; `src/assets/docs/` contiene el PDF descargable.
- `src/style.css` conserva los tokens visuales, estilos globales y breakpoints compartidos.

## Desarrollo local

```sh
npm install
npm run dev
```

## Publicar en GitHub Pages

El workflow de GitHub Actions en `.github/workflows/deploy.yml` compila y publica el sitio al hacer push a `main`. Activa Pages en **Settings → Pages → Build and deployment → GitHub Actions**.

Para el dominio predeterminado de GitHub Pages, Vite usa la ruta del repositorio. Cuando configures un dominio propio, cambia `base` en `vite.config.js` a `'/'` y agrega el dominio en **Settings → Pages → Custom domain**; después configura los registros DNS indicados por GitHub.

## Compilar

```sh
npm run build
npm run preview
```
