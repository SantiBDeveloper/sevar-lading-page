import academy from "../assets/projects/academy.webp";
import restaurant from "../assets/projects/restaurant.webp";
import nexus from "../assets/projects/nexus.webp";
import adminPanel from "../assets/projects/admin-panel.webp";

// status: "published" is shown on the site. "planned" is roadmap only and must
// never be rendered as finished work. To publish a demo, add its image, set
// demoUrl if it is interactive, and change the status.
const projects = [
  {
    id: "academy",
    title: "Plataforma para academia de baile",
    category: "Plataforma web",
    image: academy,
    demoUrl: null,
    status: "published",
  },
  {
    id: "restaurant",
    title: "Sitio web para restaurante",
    category: "Desarrollo web",
    image: restaurant,
    demoUrl: null,
    status: "published",
  },
  {
    id: "saas",
    title: "Landing page para producto SaaS",
    category: "Landing page",
    image: nexus,
    demoUrl: null,
    status: "published",
  },
  {
    id: "admin-panel",
    title: "Panel administrativo",
    category: "Software de gestión",
    image: adminPanel,
    demoUrl: null,
    status: "published",
  },
  ...[
    ["hotel-platform", "Plataforma hotelera", "Software de gestión"],
    ["restaurant-management", "Sistema de gestión de restaurantes", "Software de gestión"],
    ["real-estate-platform", "Plataforma inmobiliaria", "Plataforma web"],
    ["ai-sales-agent", "Agente comercial con IA", "Inteligencia artificial"],
    ["process-automation", "Automatización de procesos empresariales", "Automatización"],
    ["business-dashboard", "Dashboard de gestión empresarial", "Software de gestión"],
  ].map(([id, title, category]) => ({
    id,
    title,
    category,
    image: null,
    demoUrl: null,
    status: "planned",
  })),
];

export const publishedProjects = projects.filter((project) => project.status === "published");
