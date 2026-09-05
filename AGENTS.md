## Project

Personal blog (content in Spanish) built with Astro (v7); deployed to Cloudflare Workers as static assets (`wrangler.jsonc` serves `./dist`). No CI and no test/lint tooling. `wrangler` is not a project dependency — use `npx wrangler` if needed.

The git repo is this `blog/` folder; the parent directory is only a container. Run all commands from here, where `package.json` lives.

## Development

`npm install` first — dependencies are not committed.

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

- `npm run build` outputs to `./dist`; `npm run preview` serves the built site.
- There is no typecheck wired up (`astro check` requires `@astrojs/check`, not installed). `tsconfig.json` includes the generated `.astro/types.d.ts` — run `npx astro sync` (or just start the dev server) once before expecting Astro's types and `astro:content` imports to resolve.

## Site URL

`site: 'https://blog.ionchino.lat'` in `astro.config.mjs` drives canonical URLs, Open Graph, sitemap, RSS, and the post share buttons. If the domain changes, update it there and check `src/consts.ts` (site title/description).

## Conventions

- Posts: Markdown in `src/content/blog/`, frontmatter validated by the zod schema in `src/content.config.ts` (`title`, `description`, `pubDate`, optional `updatedDate` and `heroImage`).
- Styling is plain CSS (no Tailwind), organized in `src/styles/{components,layouts,pages}` and imported explicitly in the frontmatter of each component, layout, or page.
- Fonts are declared via the Astro Fonts API in `astro.config.mjs`; use the CSS variables `--font-body`, `--font-display`, and `--font-mono` instead of adding new font files.
- `public/_headers` adds security headers at the Cloudflare edge only — it has no effect in local dev/preview.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Routing (pages, dynamic routes, middleware)](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling](https://docs.astro.build/en/guides/styling/)

`CLAUDE.md` mirrors this file — update both when instructions change.
