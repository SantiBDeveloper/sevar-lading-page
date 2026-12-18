# Sevar Digital website

Corporate site built with React, Vite, Tailwind CSS and framer-motion.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build in `dist/`, with static HTML for every page |
| `npm run preview` | Serve the production build |

## Where to change things

| What | File |
|---|---|
| Email, WhatsApp, social networks | `src/config/site.js` |
| Services, industries, process, about | `src/data/` |
| Portfolio and planned demos | `src/data/projects.js` |
| Service pages (text, questions, page metadata) | `src/data/service-pages/` |
| Home metadata and structured data | `src/seo.js` |
| Brand reference | `docs/brand/BRAND.md` |

Do not add prices, client names or metrics without confirmation from the business.

## Pages

Every page is rendered to static HTML at build time by `scripts/prerender.js`, which
also writes the sitemap. To add a service page, add its `path` to
`src/data/services.js` and its content to `src/data/service-pages/`.

Components must render the same on the server and in the browser: no `window` or
random values while rendering.

## Contact form

By default the form opens WhatsApp with the message prefilled. To send leads to a
CRM or an AI agent, set `VITE_LEADS_ENDPOINT` at build time to a URL that accepts a
JSON `POST`. The payload is defined in `src/services/leads.js`.

The variable is public in the browser bundle. Keep credentials on the server.
