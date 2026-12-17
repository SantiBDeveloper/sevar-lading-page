// Single source of truth for public company data.
// Set a social network to its full URL to show it; null keeps it hidden.
export const site = {
  name: "Sevar Digital",
  url: "https://sevardigital.com/",
  slogan: "Tecnología que impulsa tu negocio.",
  email: "sevar.digital.media@gmail.com",
  whatsapp: {
    number: "573001326855",
    display: "+57 300 132 6855",
    message:
      "Hola, vengo de tu página web y me gustaría agendar una conversación para conocer más sobre sus servicios y cómo podrían ayudar a mi empresa.",
  },
  social: {
    instagram: null,
    facebook: null,
    linkedin: null,
    tiktok: null,
    youtube: null,
  },
};

export function buildWhatsappUrl(message = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
