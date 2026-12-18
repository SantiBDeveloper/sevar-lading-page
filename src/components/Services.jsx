import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { services } from "../data/services";

export default function Services({ onRequestQuote }) {
  return (
    <section
      id="servicios"
      className="pt-20 md:pt-28 pb-16 md:pb-20 px-5 sm:px-6 bg-brand-bg relative overflow-hidden"
    >
      <div className="container mx-auto relative z-10 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-4 md:mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Soluciones tecnológicas para digitalizar, automatizar y optimizar la
            operación de tu empresa.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <motion.article
              key={service.id}
              id={`servicio-${service.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{
                duration: 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden flex flex-col bg-brand-surface border border-white/10 rounded-2xl p-6 md:p-8
              hover:border-purple-500/40 hover:shadow-[0_10px_40px_rgba(139,92,246,0.2)]"
            >
              <div className="flex items-center gap-4 mb-4 md:block md:mb-3">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl flex items-center justify-center md:mb-6 bg-brand-primary/15">
                  <service.icon className="w-6 h-6 md:w-7 md:h-7 text-brand-secondary" aria-hidden="true" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-brand-light leading-snug">
                  {service.title}
                </h3>
              </div>

              <p className="text-gray-400 leading-relaxed mb-5 md:mb-6">
                {service.description}
              </p>

              <ul className="space-y-2.5 mb-6">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-gray-200 text-[0.95rem] leading-snug">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-brand-secondary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <p className="text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-5 mb-4 md:mb-6">
                <span className="text-gray-200 font-medium">Aplicaciones: </span>
                {service.examples}
              </p>

              <div className="mt-auto -mb-2 flex flex-wrap items-center gap-x-6">
                <a
                  href={service.path}
                  aria-label={`Conocer más sobre ${service.title}`}
                  className="inline-flex items-center min-h-11 text-gray-200 hover:text-brand-light font-medium underline decoration-white/30 underline-offset-4 hover:decoration-brand-secondary transition-colors duration-300"
                >
                  Conocer más
                </a>
                <a
                  href="#contacto"
                  onClick={() => onRequestQuote(service.title)}
                  aria-label={`Solicitar cotización de ${service.title}`}
                  className="inline-flex items-center gap-2 min-h-11 text-brand-secondary hover:text-brand-light font-medium transition-colors duration-300"
                >
                  Solicitar cotización
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
