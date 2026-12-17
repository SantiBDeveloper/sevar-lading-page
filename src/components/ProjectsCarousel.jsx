import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { publishedProjects as projects } from "../data/projects";

export default function ProjectsCarousel() {
  // Unbounded step counter so the ring always turns in the clicked direction
  const [step, setStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const total = projects.length;
  const angle = 360 / total;
  const radius = isMobile ? 170 : 380;
  const activeIndex = ((step % total) + total) % total;
  const active = projects[activeIndex];

  return (
    <section id="proyectos" className="pt-10 pb-20 bg-brand-bg relative overflow-hidden">

      {/* Glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-brand-primary/10 blur-[140px]" />
      </div>

      <div className="container mx-auto relative z-10 px-4">

        <h2 className="text-3xl md:text-5xl font-bold text-brand-light text-center mb-6">
          Proyectos{" "}
          <span className="bg-gradient-to-r from-purple-400 to-violet-500 bg-clip-text text-transparent">
            Destacados
          </span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 text-center max-w-2xl mx-auto mb-16 md:mb-[120px]">
          Una muestra de las interfaces y productos digitales que diseñamos.
        </p>

        <div
          role="group"
          aria-roledescription="carrusel"
          aria-label="Proyectos destacados"
        >
          <div
            className="relative flex items-center justify-center"
            style={{ perspective: isMobile ? "700px" : "1000px" }}
          >
            <div
              className={`relative ${isMobile ? "w-[260px]" : "w-[420px]"} aspect-[16/9]`}
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${-step * angle}deg)`,
                transition: "transform 0.9s cubic-bezier(.22,.61,.36,1)",
              }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  aria-hidden={index !== activeIndex}
                  className="absolute w-full h-full rounded-3xl overflow-hidden"
                  style={{
                    transform: `rotateY(${angle * index}deg) translateZ(${radius}px)`,
                  }}
                >
                  <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-br from-purple-500/60 via-violet-400/40 to-purple-600/60">
                    <div className="relative w-full h-full rounded-3xl overflow-hidden bg-brand-bg">
                      <img
                        src={project.image}
                        alt={`Interfaz: ${project.title}`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              aria-label="Proyecto anterior"
              onClick={() => setStep((prev) => prev - 1)}
              className="absolute left-0 w-11 h-11 md:w-12 md:h-12 bg-brand-bg/80 border border-purple-500/40 hover:border-brand-secondary rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <ChevronLeft className="text-brand-secondary w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Proyecto siguiente"
              onClick={() => setStep((prev) => prev + 1)}
              className="absolute right-0 w-11 h-11 md:w-12 md:h-12 bg-brand-bg/80 border border-purple-500/40 hover:border-brand-secondary rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <ChevronRight className="text-brand-secondary w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Caption of the front project */}
          <div aria-live="polite" className="text-center mt-14 md:mt-24 px-4">
            <p className="text-sm text-brand-secondary mb-2">{active.category}</p>
            <h3 className="text-xl md:text-2xl font-semibold text-brand-light">
              {active.title}
            </h3>
            {active.demoUrl && (
              <a
                href={active.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-brand-secondary hover:text-brand-light font-medium transition-colors duration-300"
              >
                Ver demostración
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
