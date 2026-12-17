import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { services } from "../data/services";

export default function Services({ onRequestQuote }) {
  return (
    <section
      id="servicios"
      className="pt-28 pb-20 px-6 bg-brand-bg relative overflow-hidden"
    >
      <div className="container mx-auto relative z-10 max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-brand-light mb-6">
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
              className="group relative overflow-hidden flex flex-col bg-brand-surface border border-white/10 rounded-2xl p-7 md:p-8
              hover:border-purple-500/40 hover:shadow-[0_10px_40px_rgba(139,92,246,0.2)]"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-brand-primary/15">
                <service.icon className="w-7 h-7 text-brand-secondary" aria-hidden="true" />
              </div>

              <h3 className="text-2xl font-bold text-brand-light mb-3">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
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

              <p className="text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-5 mb-6">
                <span className="text-gray-200 font-medium">Aplicaciones: </span>
                {service.examples}
              </p>

              <a
                href="#contacto"
                onClick={() => onRequestQuote(service.title)}
                aria-label={`Solicitar cotización de ${service.title}`}
                className="mt-auto self-start inline-flex items-center gap-2 py-1 text-brand-secondary hover:text-brand-light font-medium transition-colors duration-300"
              >
                Solicitar cotización
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>

              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
