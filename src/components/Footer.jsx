import { Facebook, Instagram, Linkedin, Mail, Music2, Phone, Youtube } from "lucide-react";
import logo from "../assets/brand/logo-symbol.webp";
import { buildWhatsappUrl, site } from "../config/site";
import { services } from "../data/services";

const companyLinks = [
  { label: "Industrias", href: "#industrias" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Por qué Sevar", href: "#por-que-sevar" },
  { label: "Contacto", href: "#contacto" },
];

const socialNetworks = [
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "facebook", label: "Facebook", icon: Facebook },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin },
  { id: "tiktok", label: "TikTok", icon: Music2 },
  { id: "youtube", label: "YouTube", icon: Youtube },
];

const linkClass = "text-gray-400 hover:text-brand-secondary transition";

export default function Footer() {
  const activeNetworks = socialNetworks.filter(({ id }) => site.social[id]);

  return (
    <footer className="relative bg-brand-bg overflow-hidden">

      {/* Glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-violet-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Top divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <div className="container mx-auto px-6 py-20 relative z-10">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <img src={logo} alt="" width="320" height="280" className="h-9 w-auto" />
              <span className="text-brand-light text-xl font-semibold">
                {site.name}
              </span>
            </a>

            <p className="text-gray-400 leading-relaxed max-w-xs">
              {site.slogan}
            </p>

            {activeNetworks.length > 0 && (
              <ul className="flex gap-4">
                {activeNetworks.map((network) => (
                  <li key={network.id}>
                    <a
                      href={site.social[network.id]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={network.label}
                      className={linkClass}
                    >
                      <network.icon size={20} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Services */}
          <div>
            <h2 className="text-brand-light text-lg font-semibold mb-6">
              Servicios
            </h2>
            <ul className="space-y-3">
              {services.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#servicio-${id}`} className={linkClass}>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-brand-light text-lg font-semibold mb-6">
              Empresa
            </h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-brand-light text-lg font-semibold mb-6">
              Contacto
            </h2>

            <ul className="space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className={`flex gap-3 items-start break-all ${linkClass}`}>
                  <Mail size={18} className="shrink-0 mt-1" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:+${site.whatsapp.number}`} className={`flex gap-3 items-start ${linkClass}`}>
                  <Phone size={18} className="shrink-0 mt-1" aria-hidden="true" />
                  {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-secondary hover:text-brand-light font-medium transition"
                >
                  Agenda una asesoría gratuita
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
