# Blog personal — John Cueva

Blog personal en español (con algunas entradas en inglés) construido con [Astro](https://astro.build). Publicado en `blog.ionchino.lat` y desplegado como assets estáticos en Cloudflare Workers.

## Stack

- **Astro 7** + TypeScript estricto, sin framework UI ni Tailwind (CSS plano en `src/styles/`)
- **Content Collections** para los posts (`src/content/blog/`, frontmatter validado con zod)
- **Integraciones:** `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`
- **Fuentes** vía Astro Fonts API (Atkinson local, Space Grotesk y JetBrains Mono de Fontsource)
- **Deploy:** Cloudflare Workers (`wrangler.jsonc` sirve `./dist`)

## Estructura

```text
├── public/            # Assets estáticos + _headers (cabeceras solo en el edge de Cloudflare)
├── src/
│   ├── assets/        # Imágenes procesadas por Astro (heroes, capturas de posts)
│   ├── components/    # Componentes .astro (Header, Footer, BaseHead, ShareLinks…)
│   ├── content/blog/  # Posts en Markdown; traducciones al inglés en en/
│   ├── layouts/       # Base.astro y BlogPost.astro
│   ├── pages/         # Rutas: index, about, blog/, rss.xml.js
│   └── styles/        # CSS por components/, layouts/ y pages/ + global.css
├── astro.config.mjs   # site, integraciones y fuentes
└── wrangler.jsonc     # Config de deploy en Cloudflare
```

## Comandos

Todos se ejecutan desde esta carpeta:

| Comando               | Acción                                        |
| :-------------------- | :-------------------------------------------- |
| `npm install`         | Instala dependencias                          |
| `npm run dev`         | Servidor local en `localhost:4321`            |
| `npx astro dev --background` | Servidor en segundo plano (`logs` / `status` / `stop` para gestionarlo) |
| `npm run build`       | Genera el sitio estático en `./dist/`         |
| `npm run preview`     | Previsualiza el build localmente              |
| `npm run astro -- --help` | Ayuda de la CLI de Astro                   |

No hay scripts de lint, tests ni typecheck. `tsconfig.json` incluye los tipos generados `.astro/types.d.ts`: ejecuta `npx astro sync` (o arranca el dev server) una vez antes de esperar que resuelvan los tipos.

## Escribir un post

Crea un `.md` en `src/content/blog/` con este frontmatter:

```yaml
---
title: 'Título del post'
description: 'Descripción corta para SEO y listados (máx. ~160 caracteres).'
pubDate: 2026-09-05
updatedDate: 2026-09-10   # opcional
heroImage: '../../assets/mi-imagen.png'   # opcional, se optimiza con astro:assets
---
```

Notas:

- Los posts se listan en `/blog` ordenados por `pubDate` descendente; el slug es el nombre del archivo.
- Imágenes inline: usa rutas relativas al asset (`../../assets/…`, `../../../assets/…` desde `en/`). Astro las optimiza.
- `site` en `astro.config.mjs` alimenta canonical, Open Graph, sitemap, RSS y botones de compartir: si cambia el dominio, actualízalo ahí y revisa `src/consts.ts`.
- La imagen hero llega a `og:image` automáticamente vía `BlogPost.astro` → `BaseHead.astro`.

## Deploy

El sitio es 100% estático (`output` por defecto). `wrangler.jsonc` apunta a `./dist` como directorio de assets. Tras `npm run build`, despliega con Wrangler o con la integración Git de Cloudflare. `public/_headers` solo tiene efecto en producción (edge), no en local.

## Crédito

Tema base: starter `blog` de Astro, inspirado en [Bear Blog](https://github.com/HermanMartinus/bearblog/).
