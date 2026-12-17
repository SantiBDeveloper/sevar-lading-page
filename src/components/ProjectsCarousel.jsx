import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { publishedProjects as projects } from "../data/projects";

const SWIPE_THRESHOLD = 40;

function getLayout() {
  const { innerWidth: width, innerHeight: height } = window;
  const isCompact = width < 768 || height < 500;
  if (!isCompact) return { isCompact, cardWidth: 420, radius: 380, perspective: 1000 };
  // Perspective enlarges the front card, so leave room for it on narrow screens
  const cardWidth = Math.min(260, Math.round((width - 48) / 1.32));
  return { isCompact, cardWidth, radius: Math.round(cardWidth * 0.654), perspective: 700 };
}

export default function ProjectsCarousel() {
  // Unbounded step counter so the ring always turns in the clicked direction
  const [step, setStep] = useState(0);
  const [layout, setLayout] = useState(getLayout);
  const touchStart = useRef(null);

  useEffect(() => {
    const handleResize = () => setLayout(getLayout());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const total = projects.length;
  const angle = 360 / total;
  const { isCompact, cardWidth, radius, perspective } = layout;
  const activeIndex = ((step % total) + total) % total;
  const active = projects[activeIndex];

  const handleTouchStart = (event) => {
    const { clientX, clientY } = event.touches[0];
    touchStart.current = { x: clientX, y: clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const deltaX = clientX - touchStart.current.x;
    const deltaY = clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY)) return;
    setStep((prev) => prev + (deltaX < 0 ? 1 : -1));
  };

  const renderArrow = (direction, label, Icon, position) => (
    <button
      type="button"
      aria-label={label}
      onClick={() => setStep((prev) => prev + direction)}
      className={`${position} shrink-0 w-12 h-12 bg-brand-bg/80 border border-purple-500/40 hover:border-brand-secondary rounded-full flex items-center justify-center transition-colors duration-300`}
    >
      <Icon className="text-brand-secondary w-6 h-6" aria-hidden="true" />
    </button>
  );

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
        <p className={`text-lg md:text-xl text-gray-400 text-center max-w-2xl mx-auto ${isCompact ? "mb-14" : "mb-[120px]"}`}>
          Una muestra de las interfaces y productos digitales que diseñamos.
        </p>

        <div
          role="group"
          aria-roledescription="carrusel"
          aria-label="Proyectos destacados"
        >
          <div
            className="relative flex items-center justify-center touch-pan-y"
            style={{ perspective: `${perspective}px` }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="relative aspect-[16/9]"
              style={{
                width: cardWidth,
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

            {!isCompact && renderArrow(-1, "Proyecto anterior", ChevronLeft, "absolute left-0")}
            {!isCompact && renderArrow(1, "Proyecto siguiente", ChevronRight, "absolute right-0")}
          </div>

          {/* Caption of the front project */}
          <div
            className={`flex items-center justify-center gap-3 px-2 ${isCompact ? "mt-12 min-h-[5.5rem] max-w-md mx-auto" : "mt-24"}`}
          >
            {isCompact && renderArrow(-1, "Proyecto anterior", ChevronLeft, "")}
            <div aria-live="polite" className="flex-1 text-center">
              <p className="text-sm text-brand-secondary mb-2">{active.category}</p>
              <h3 className="text-lg md:text-2xl font-semibold text-brand-light">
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
            {isCompact && renderArrow(1, "Proyecto siguiente", ChevronRight, "")}
          </div>
        </div>
      </div>
    </section>
  );
}
