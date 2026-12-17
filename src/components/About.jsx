import { motion } from "framer-motion";
import { aboutParagraphs, reasons } from "../data/about";

export default function About() {
  return (
    <section id="nosotros" className="pt-10 pb-16 md:pt-12 md:pb-28 px-6 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6 md:mb-8">
            Sobre <span className="text-brand-secondary">nosotros</span>
          </h2>
          <div className="space-y-5 md:space-y-6 text-lg text-gray-300 leading-relaxed">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          id="por-que-sevar"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-brand-light mb-6 md:mb-8 lg:mt-3">
            ¿Por qué elegir Sevar?
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
            {reasons.map((reason) => (
              <li key={reason.title} className="grid grid-cols-[auto_1fr] gap-x-4 sm:block border-t border-white/10 pt-6">
                <reason.icon className="w-6 h-6 mt-0.5 sm:mt-0 sm:mb-4 text-brand-secondary" aria-hidden="true" />
                <h4 className="text-lg font-semibold text-brand-light mb-2">{reason.title}</h4>
                <p className="col-start-2 text-gray-400 leading-relaxed">{reason.description}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
