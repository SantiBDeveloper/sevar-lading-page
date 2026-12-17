import { buildWhatsappUrl } from "../config/site";

// Public URL of the CRM or AI agent webhook. It ships to the browser, so it
// must never contain credentials.
const endpoint = import.meta.env.VITE_LEADS_ENDPOINT;

export const hasLeadsEndpoint = Boolean(endpoint);

export function buildLead({ name, company, email, phone, service, message }) {
  return {
    source: "website",
    page: window.location.href,
    createdAt: new Date().toISOString(),
    contact: {
      name: name.trim(),
      company: company.trim() || null,
      email: email.trim(),
      phone: phone.trim() || null,
    },
    service: service || null,
    message: message.trim(),
  };
}

export function buildLeadMessage({ contact, service, message }) {
  return [
    `Hola, soy ${contact.name}${contact.company ? ` de ${contact.company}` : ""}. Vengo de la página web.`,
    service && `Servicio de interés: ${service}`,
    `Mi proyecto: ${message}`,
    `Correo: ${contact.email}`,
    contact.phone && `Teléfono: ${contact.phone}`,
  ]
    .filter(Boolean)
    .join("\n");
}

// Sends the lead to the configured endpoint. Without one, WhatsApp opens with
// the message prefilled and the visitor decides whether to send it.
export async function submitLead(lead) {
  const whatsappUrl = buildWhatsappUrl(buildLeadMessage(lead));

  if (!endpoint) {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    return { channel: "whatsapp", whatsappUrl };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Lead endpoint responded ${response.status}`);
  return { channel: "endpoint", whatsappUrl };
}
