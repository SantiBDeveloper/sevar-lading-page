import { motion } from "framer-motion";
import { processSteps } from "../data/process";

// Scattered but fixed, so the prerendered HTML and the browser agree
const spread = (index, factor) => (index * factor) % 1;
const particles = Array.from({ length: 20 }, (_, index) => ({
  left: `${(spread(index + 1, 0.7549) * 100).toFixed(2)}%`,
  top: `${(spread(index + 1, 0.5698) * 100).toFixed(2)}%`,
  duration: 3 + spread(index + 1, 0.471) * 3,
}));

export default function Process() {
  return (
    <section
      id="proceso"
      className="pt-16 pb-20 px-4 bg-brand-bg relative overflow-hidden"
    >
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
            style={{ left: particle.left, top: particle.top }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-brand-light mb-6">
            Nuestra forma de{" "}
            <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
              trabajar
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Un proceso claro, desde la primera conversación hasta la mejora continua.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-500 to-transparent shadow-[0_0_20px_rgba(139,92,246,0.5)]" />

          <ol className="space-y-16 md:space-y-12">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Node */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      className="relative w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center bg-brand-surface border border-purple-500/60 shadow-[0_0_25px_rgba(139,92,246,0.3)]"
                      whileHover={{
                        scale: 1.1,
                        boxShadow:
                          "0 0 50px rgba(139,92,246,0.6)",
                      }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-purple-500"
                        animate={{
                          scale: [1, 1.4, 1.4],
                          opacity: [0.6, 0, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />

                      <Icon className="w-6 h-6 md:w-8 md:h-8 text-brand-secondary relative z-10" aria-hidden="true" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className={`
                      relative
                      pt-20 md:pt-3 pb-4 md:pb-16
                      text-center
                      bg-brand-bg md:bg-transparent
                      ${isLeft
                        ? "md:text-right md:mr-auto md:pr-24"
                        : "md:text-left md:ml-auto md:pl-24"}
                      w-[95%] md:w-1/2
                      mx-auto md:mx-0
                    `}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-brand-light mb-3">
                      <span className="text-brand-secondary">{index + 1}.</span> {step.title}
                    </h3>

                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
