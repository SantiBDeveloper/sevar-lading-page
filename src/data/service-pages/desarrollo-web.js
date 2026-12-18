export default {
  meta: {
    title: "Desarrollo web para empresas en Colombia | Sevar Digital",
    description:
      "Desarrollo de sitios web corporativos, catálogos y tiendas en línea para empresas en Colombia. Claros, adaptados a celular y preparados para buscadores.",
  },
  h1: "Un sitio web que explique bien lo que hace tu empresa",
  intro:
    "Muchos clientes revisan tu sitio antes de llamarte. Lo construimos para que entiendan rápido qué ofreces, confíen y sepan cómo contactarte.",
  visual: "website",
  sections: ["problems", "extra", "benefits", "applications"],
  problems: {
    title: "Señales de que tu sitio ya no te ayuda",
    layout: "grid",
    items: [
      { title: "Está desactualizado", text: "Muestra servicios que ya no prestas o no menciona los que hoy más te interesan." },
      { title: "Se ve mal en el celular", text: "Hay que ampliar la pantalla para leer, y los botones son difíciles de tocar." },
      { title: "Depende de una sola persona", text: "Cada cambio pequeño se demora porque nadie más sabe cómo hacerlo." },
      { title: "No aparece cuando te buscan", text: "El contenido no responde a las preguntas que tus clientes escriben en el buscador." },
    ],
  },
  extra: {
    type: "compare",
    title: "¿Sitio web o landing page?",
    intro: "Son herramientas distintas. Esta es una forma sencilla de decidir por cuál empezar.",
    columns: [
      {
        title: "Un sitio web, si...",
        items: [
          "Quieres presentar toda la empresa",
          "Tienes varios servicios, productos o sedes",
          "Necesitas que te encuentren en buscadores por distintos temas",
        ],
      },
      {
        title: "Una landing page, si...",
        items: [
          "Vas a promocionar una sola oferta",
          "La visita viene de un anuncio o un enlace puntual",
          "Buscas una única acción: escribir, agendar o inscribirse",
        ],
        link: { serviceId: "landing-pages", label: "Ver landing pages" },
      },
    ],
  },
  benefits: {
    title: "Qué te aporta",
    intro: "El alcance se define contigo, según lo que necesita tu empresa.",
    items: [
      { title: "Una presencia profesional", text: "Un sitio a la altura de tu empresa, con tu identidad y tu información." },
      { title: "Información fácil de encontrar", text: "Cada visitante llega pronto a lo que vino a buscar." },
      { title: "Adaptado a cada pantalla", text: "Se ve y se usa bien en celular, tableta y computador." },
      { title: "Preparado para buscadores", text: "Una estructura que ayuda a los buscadores a entender tu contenido." },
    ],
  },
  applications: {
    title: "Tipos de sitio",
    items: [
      { title: "Sitio corporativo", text: "Quiénes son, qué hacen, para quién y cómo contactarlos." },
      { title: "Catálogo", text: "Productos organizados por categoría, con consulta por WhatsApp o formulario." },
      { title: "Tienda en línea", text: "Catálogo, carrito y conexión con el medio de pago que elijas." },
      { title: "Portal de servicios", text: "Un espacio donde tus clientes consultan información o hacen solicitudes." },
    ],
  },
  faqs: [
    {
      question: "¿Cuánto cuesta un sitio web para mi empresa?",
      answer:
        "Depende del tipo de sitio, del contenido y de las funciones que necesites. Cuéntanos qué tienes en mente y preparamos una cotización.",
    },
    {
      question: "Ya tengo un sitio. ¿Hay que empezar de cero?",
      answer:
        "No siempre. Según el estado del sitio y lo que quieras lograr, puede convenir mejorarlo o construir uno nuevo.",
    },
    {
      question: "¿Sirve para cualquier tipo de empresa?",
      answer:
        "Sí. El sitio se diseña según tu sector, tu tamaño y lo que necesitas mostrar a tus clientes.",
    },
  ],
  related: ["landing-pages", "hosting-mantenimiento", "software-personalizado"],
};
