import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { industries } from "../data/industries";

export default function Industries() {
  return (
    <section id="industrias" className="pt-10 pb-20 px-6 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6">
            Soluciones para cada{" "}
            <span className="text-brand-secondary">industria</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400">
            Trabajamos con empresas de cualquier sector. Estos son solo algunos
            ejemplos de lo que podemos construir.
          </p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden"
        >
          {industries.map((industry) => (
            <li
              key={industry.name}
              className="flex gap-5 bg-brand-bg p-6 md:p-8 hover:bg-brand-surface transition-colors duration-300"
            >
              <industry.icon className="w-6 h-6 mt-1 shrink-0 text-brand-secondary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold text-brand-light mb-2">{industry.name}</h3>
                <p className="text-gray-400 leading-relaxed">{industry.solutions}</p>
              </div>
            </li>
          ))}
          <li className="sm:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center gap-6 bg-brand-surface p-6 md:p-8">
            <div className="flex gap-5 flex-1">
              <Sparkles className="w-6 h-6 mt-1 shrink-0 text-brand-secondary" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold text-brand-light mb-2">¿No ves tu sector? También es para ti</h3>
                <p className="text-gray-400 leading-relaxed max-w-2xl">
                  Sin importar a qué se dedique tu negocio ni su tamaño, partimos de
                  tus necesidades para diseñar la solución.
                </p>
              </div>
            </div>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap bg-brand-primary hover:bg-purple-700 text-white font-medium px-4 sm:px-6 py-3 rounded-lg transition-colors duration-300"
            >
              Cuéntanos sobre tu proyecto
              <ArrowRight className="hidden min-[360px]:block w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </li>
        </motion.ul>
      </div>
    </section>
  );
}
