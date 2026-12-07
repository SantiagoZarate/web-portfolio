# Santiago Zarate’s Portfolio

The portfolio and its notes are prerendered by Astro and served as static files on Cloudflare Pages. The Cloudflare adapter is not needed for this setup.

## Local development

Use Node.js 24 (`nvm use`) and Bun.

| Command                         | What it does                                           |
| ------------------------------- | ------------------------------------------------------ |
| `bun install --frozen-lockfile` | Install dependencies from the lockfile                 |
| `bun run dev`                   | Start the Astro development server                     |
| `bun run build`                 | Build the static site into `dist/`                     |
| `bun run preview`               | Build and serve the site locally with Cloudflare Pages |

With `bun run dev`, hover over an element and press ⌘C (macOS) or Ctrl+C (Windows/Linux) to copy its context with React Grab. This site uses Astro components, so you can copy the element’s HTML, but React component names and source locations aren’t available. React Grab is not included in production builds.

## Social preview

The Open Graph image is rendered from `scripts/og-card.html` into `public/og.png`:

| Command               | What it does                          |
| --------------------- | ------------------------------------- |
| `bun run og:generate` | Re-render `public/og.png` with Chrome |

Visit `/og-preview` in development to see the exact image referenced by the `og:image` tags.

The GitHub Actions workflow deploys `dist/` to the existing `astro-cf` Cloudflare Pages project on pushes to `master`.
