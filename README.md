# Sanjay S — portfolio

Personal site for **Sanjay S**, an AI engineer who builds machine-learning products and interfaces, from 3D AI tutors to accessibility tools.

Built with [Astro](https://astro.build/) as a fully static site and deployed to Cloudflare Pages. Based on the open-source [sanju.sh](https://github.com/Spikeysanju/sanju.sh) template (Apache-2.0).

## Sections

- **home** — a grid of paper posters linking to projects
- **writings** — long-form posts (empty until you add some)
- **thoughts** — short notes (empty until you add some)
- **about** (`/me`) — bio, projects and contact
- **contact card** (`/hi`, `/qr`, `/sanjay.vcf`) — save my contact

## Tech stack

- **Astro 7** with static output
- **Tailwind CSS 4**
- **TypeScript** + **Biome**
- **Bun** as package manager
- Prerendered markdown, RSS, sitemap, robots.txt, vCard and OG image

## Development

```bash
bun install
bun dev            # start the dev server
bun run build      # type-check and build for production
bun run preview    # preview the production build
bun run check      # Biome checks
```

## Live

- **https://sanjayy22.pages.dev**

## Deploy

This is a fully static Astro build hosted on **Cloudflare Pages**.

```bash
bun run build
bunx wrangler pages deploy dist --project-name sanjayy22
```

`wrangler.jsonc` uses `pages_build_output_dir: "./dist"`, so `bunx wrangler pages deploy` works without repeating the project name.

To use a custom domain, register it, add it as a zone in Cloudflare, then attach
it to the `sanjayy22` Pages project (dashboard → Workers & Pages → `sanjayy22` →
Custom domains) and update `SITE_URL` in `src/data/index.ts` plus `site` in
`astro.config.mjs`.

## Content

Content lives in `src/content/`:

- `writing/*.mdx` — blog posts (`title`, `description`, `pubDate`, optional `heroImage`)
- `thought/*.mdx` — short notes (`title`, `description`, `category`, `pubDate`)
- `whoami/*.md` — the about copy

Site metadata, projects and social links live in `src/data/index.ts`; the AI-answer-engine profile is in `src/data/profile.ts`.

## License

Apache-2.0. The template is by [Sanju Sivalingam](https://sanju.sh).
