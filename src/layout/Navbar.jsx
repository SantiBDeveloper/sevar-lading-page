import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/brand/logo-symbol.webp";
import { buildWhatsappUrl, site } from "../config/site";

// Sections that live on the home page, except the contact form that every page has
const menuItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Industrias", href: "#industrias" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar({ isHome = true }) {
  const homeBase = isHome ? "" : "/";
  const sectionHref = (href) => (href === "#contacto" ? href : `${homeBase}${href}`);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };
    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Principal"
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-brand-bg/70 border-b border-white/10"
    >
      <div className="container mx-auto px-6 h-[4.5rem] flex items-center justify-between">

        {/* Logo */}
        <a
          href={isHome ? "#inicio" : "/"}
          className="flex items-center gap-3 min-h-11 hover:scale-105 transition-all duration-300"
        >
          <img src={logo} alt="" width="320" height="280" className="h-8 w-auto" />
          <span className="text-brand-light text-xl font-semibold leading-none whitespace-nowrap">
            {site.name}
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href === "#inicio" && !isHome ? "/" : sectionHref(item.href)}
              className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
            >
              {item.label}
            </a>
          ))}

          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-primary hover:bg-purple-700 text-white text-sm xl:text-base px-5 xl:px-6 py-2 rounded-lg whitespace-nowrap transition-all duration-300"
          >
            Hablemos de tu negocio
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden text-white w-12 h-12 -mr-3 flex items-center justify-center"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="lg:hidden bg-brand-bg/95 max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain"
      >
        <div className="container mx-auto px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href === "#inicio" && !isHome ? "/" : sectionHref(item.href)}
              className="flex items-center min-h-12 text-lg border-b border-white/5 text-gray-300 hover:text-white transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 sm:col-span-2 font-medium bg-brand-primary hover:bg-purple-700 text-white py-3 rounded-lg text-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Hablemos de tu negocio
          </a>
        </div>
      </div>
    </nav>
  );
}
