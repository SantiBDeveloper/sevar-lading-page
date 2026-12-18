import { ArrowRight, ChevronRight } from "lucide-react";
import ServiceVisual from "./ServiceVisual";

export default function ServiceHero({ service }) {
  return (
    <section className="relative overflow-hidden pt-[5.5rem] pb-16 md:pt-28 md:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 85% 35%, rgba(124,58,237,0.2) 0%, rgba(124,58,237,0.06) 45%, transparent 72%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <nav aria-label="Ruta de navegación" className="mb-6 md:mb-12">
          <ol className="flex items-center text-sm text-gray-400">
            <li className="flex items-center">
              <a href="/" className="inline-flex items-center min-h-11 min-w-11 hover:text-brand-light transition-colors">
                Inicio
              </a>
              <ChevronRight className="w-4 h-4 mr-2" aria-hidden="true" />
            </li>
            <li className="flex items-center">
              <a href="/#servicios" className="inline-flex items-center min-h-11 hover:text-brand-light transition-colors">
                Servicios
              </a>
              <ChevronRight className="w-4 h-4 mx-2" aria-hidden="true" />
            </li>
            <li aria-current="page" className="min-w-0 truncate text-gray-200">
              {service.title}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-[clamp(2rem,9vw,2.5rem)] md:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.12] text-brand-light text-balance mb-6">
              {service.h1}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mb-8 md:mb-10">
              {service.intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-6 rounded-xl bg-brand-primary hover:bg-purple-700 text-white font-semibold transition-colors duration-300"
              >
                Solicitar cotización
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#preguntas"
                className="inline-flex items-center justify-center min-h-[3.25rem] px-6 rounded-xl border border-white/20 hover:bg-white/5 text-white font-medium transition-colors duration-300"
              >
                Resolver dudas
              </a>
            </div>
          </div>

          <ServiceVisual name={service.visual} />
        </div>
      </div>
    </section>
  );
}
