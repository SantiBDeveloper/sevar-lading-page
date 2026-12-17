# Sevar Digital website

Corporate landing page built with React, Vite, Tailwind CSS and framer-motion.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build |

## Where to change things

| What | File |
|---|---|
| Email, WhatsApp, social networks | `src/config/site.js` |
| Services, industries, process, about | `src/data/` |
| Portfolio and planned demos | `src/data/projects.js` |
| Page metadata | `index.html` |
| Brand reference | `docs/brand/BRAND.md` |

Do not add prices, client names or metrics without confirmation from the business.

## Contact form

By default the form opens WhatsApp with the message prefilled. To send leads to a
CRM or an AI agent, set `VITE_LEADS_ENDPOINT` at build time to a URL that accepts a
JSON `POST`. The payload is defined in `src/services/leads.js`.

The variable is public in the browser bundle. Keep credentials on the server.
