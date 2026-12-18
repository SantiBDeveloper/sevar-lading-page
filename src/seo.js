import { site } from "./config/site";
import { normalizePath, resolveRoute, routePaths } from "./routes";

const homeMeta = {
  title: "Sevar Digital | Software, Automatización e Inteligencia Artificial",
  description:
    "Impulsa tu empresa con Sevar Digital. Desarrollo web, software personalizado, automatización empresarial, inteligencia artificial y soluciones cloud.",
};

const organizationId = `${site.url}#organization`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.url,
  logo: `${site.url}icons/sevar-icon-512.png`,
  slogan: site.slogan,
  description:
    "Empresa tecnológica colombiana de desarrollo de software, automatización e inteligencia artificial para empresas.",
  areaServed: "CO",
};

const absoluteUrl = (path) => new URL(path, site.url).href;

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildStructuredData(service, url) {
  if (!service) return [organization];

  const crumbs = [
    { name: "Inicio", item: site.url },
    { name: "Servicios", item: `${site.url}#servicios` },
    { name: service.title, item: url },
  ];

  return [
    organization,
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      serviceType: service.title,
      description: service.meta.description,
      url,
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: "Colombia" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...crumb,
      })),
    },
  ];
}

// Page-specific <head> tags. index.html holds the ones shared by every page.
export function renderHead(pathname) {
  const { service } = resolveRoute(pathname);
  const { title, description } = service ? service.meta : homeMeta;
  const url = absoluteUrl(service ? service.path : "/");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": buildStructuredData(service, url),
  }).replace(/</g, "\\u003c");

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}

export function renderSitemap() {
  const urls = routePaths.map((path) => `  <url>\n    <loc>${absoluteUrl(normalizePath(path))}</loc>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
