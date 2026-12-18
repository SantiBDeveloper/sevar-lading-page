import { motion, useReducedMotion } from "framer-motion";
import { Mail, MessageCircle, Sparkles } from "lucide-react";
import ContactForm from "./ContactForm";
import { buildWhatsappUrl, site } from "../config/site";

const glowStart = "radial-gradient(circle at 20% 20%, rgba(139,92,246,0.3) 0%, transparent 50%)";
const glowEnd = "radial-gradient(circle at 80% 80%, rgba(139,92,246,0.3) 0%, transparent 50%)";

export default function CTASection({ service, onServiceChange, whatsappMessage }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contacto"
      className="py-16 md:py-32 px-4 relative overflow-hidden bg-gradient-to-r from-purple-900 via-violet-900 to-purple-900"
    >
      {/* Animated radial glow */}
      <motion.div
        className="absolute inset-0"
        style={{ background: glowStart }}
        animate={reduceMotion ? undefined : { background: [glowStart, glowEnd, glowStart] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-transparent rounded-br-full" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-400/20 to-transparent rounded-tl-full" />

      <div className="container mx-auto relative z-10 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="px-2 text-center lg:text-left"
        >
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-purple-300" aria-hidden="true" />
            <span className="text-purple-200 text-sm uppercase tracking-widest">
              Comencemos Hoy
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl text-white mb-6 leading-tight">
            Hablemos de{" "}
            <span className="whitespace-nowrap bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent">
              tu negocio
            </span>
          </h2>

          <p className="text-lg md:text-xl text-purple-100 mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
            Agenda una asesoría gratuita y cuéntanos qué quieres mejorar. Analizaremos
            tu caso y te propondremos un camino.
          </p>

          <div className="flex flex-col items-center lg:items-start gap-4">
            <motion.a
              href={buildWhatsappUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 whitespace-nowrap bg-white text-purple-900 hover:bg-gray-100 text-lg px-6 sm:px-8 py-4 rounded-xl transition-colors duration-300"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Escribir por WhatsApp
            </motion.a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-3 min-h-11 text-purple-100 hover:text-white transition-colors duration-300 break-all"
            >
              <Mail size={18} className="shrink-0" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <ContactForm service={service} onServiceChange={onServiceChange} />
        </motion.div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
    </section>
  );
}
