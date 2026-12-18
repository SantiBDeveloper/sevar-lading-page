import { AppWindow, Bot, Globe, Rocket, Server, Workflow } from "lucide-react";

export const services = [
  {
    id: "landing-pages",
    path: "/landing-pages",
    icon: Rocket,
    title: "Landing pages",
    description:
      "Creamos páginas estratégicas diseñadas para convertir visitantes en clientes y potenciar tus campañas comerciales.",
    benefits: [
      "Un mensaje claro enfocado en una sola acción",
      "Contactos comerciales mejor organizados",
      "Base lista para medir tus campañas",
    ],
    examples: "Lanzamientos, campañas de pauta, eventos y captación de prospectos.",
  },
  {
    id: "desarrollo-web",
    path: "/desarrollo-web",
    icon: Globe,
    title: "Desarrollo web empresarial",
    description:
      "Construimos sitios web modernos, rápidos y profesionales que fortalecen la presencia digital de tu empresa.",
    benefits: [
      "Una imagen profesional y coherente con tu marca",
      "Experiencia cuidada en móviles y escritorio",
      "Estructura preparada para buscadores",
    ],
    examples: "Sitios corporativos, catálogos, portales de servicios y comercio electrónico.",
  },
  {
    id: "automatizacion-empresarial",
    path: "/automatizacion-empresarial",
    icon: Workflow,
    title: "Automatización empresarial",
    description:
      "Eliminamos tareas repetitivas y optimizamos procesos mediante integraciones y flujos de trabajo automatizados.",
    benefits: [
      "Menos trabajo manual y reprocesos",
      "Información conectada entre tus herramientas",
      "Procesos trazables y más fáciles de controlar",
    ],
    examples: "Generación de documentos, notificaciones, reportes y sincronización de datos.",
  },
  {
    id: "automatizacion-ia",
    path: "/automatizacion-con-ia",
    icon: Bot,
    title: "Automatización con inteligencia artificial",
    description:
      "Implementamos agentes inteligentes, asistentes virtuales y soluciones de IA adaptadas a las necesidades de tu empresa.",
    benefits: [
      "Atención inicial disponible fuera del horario laboral",
      "Tu equipo enfocado en tareas de mayor valor",
      "Respuestas basadas en la información de tu negocio",
    ],
    examples: "Agentes comerciales, asistentes de atención y clasificación de solicitudes.",
  },
  {
    id: "software-personalizado",
    path: "/software-personalizado",
    icon: AppWindow,
    title: "Software personalizado",
    description:
      "Desarrollamos plataformas, aplicaciones y sistemas empresariales diseñados específicamente para resolver los desafíos de tu negocio.",
    benefits: [
      "Herramientas que se ajustan a tu forma de operar",
      "Información centralizada para decidir mejor",
      "Una base que puede crecer con tu empresa",
    ],
    examples: "CRM, gestión de reservas, inventarios y paneles de control.",
  },
  {
    id: "hosting-mantenimiento",
    path: "/hosting-y-mantenimiento",
    icon: Server,
    title: "Hosting y mantenimiento",
    description:
      "Gestionamos tu infraestructura tecnológica para mantener tus sistemas disponibles, actualizados y protegidos.",
    benefits: [
      "Un responsable técnico para tu plataforma",
      "Actualizaciones y copias de seguridad planificadas",
      "Seguimiento del estado de tus sistemas",
    ],
    examples: "Sitios web, aplicaciones internas, dominios y servicios en la nube.",
  },
];
