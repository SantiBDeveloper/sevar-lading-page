import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useTime, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight, TrendingUp } from "lucide-react";
import logo from "../assets/brand/logo-symbol.webp";

const ORBIT_DURATION = 90000;

// Starting angle of each capability on the outer orbit, in degrees
const capabilities = [
  { label: "Software", value: "A tu medida", angle: -90 },
  { label: "Automatización", value: "Procesos conectados", angle: 30 },
  { label: "Inteligencia artificial", value: "Agentes y asistentes", angle: 150 },
];

// The wrapper matches the orbit size, so moving it by half its size places the
// card on the ring. The card is translated, never rotated, to keep text crisp.
function OrbitCard({ label, value, angle }) {
  const reduceMotion = useReducedMotion();
  const time = useTime();
  const radians = useTransform(time, (ms) => {
    const turn = reduceMotion ? 0 : (ms % ORBIT_DURATION) / ORBIT_DURATION;
    return ((angle + turn * 360) * Math.PI) / 180;
  });
  const x = useTransform(radians, (value) => `${Math.cos(value) * 50}%`);
  const y = useTransform(radians, (value) => `${Math.sin(value) * 50}%`);

  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      style={{ x, y }}
    >
      <motion.div
        className="px-3.5 py-2.5 rounded-xl whitespace-nowrap"
        style={{
          background: "rgba(15,11,26,0.94)",
          border: "1px solid rgba(139,92,246,0.35)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <p className="text-xs text-zinc-400 mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-brand-secondary">{value}</p>
      </motion.div>
    </motion.div>
  );
}

// Particle canvas hook
function useParticleCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = null;
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const NUM_PARTICLES = 55;
    const COLORS = ["rgba(167,139,250,", "rgba(192,132,252,", "rgba(124,58,237,", "rgba(168,85,247,"];

    const particles = Array.from({ length: NUM_PARTICLES }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 1.8 + 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
    }));

    const LINE_DIST = 120;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DIST) {
            const opacity = (1 - dist / LINE_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir * 0.003;
        if (p.alpha > 0.65 || p.alpha < 0.08) p.alphaDir *= -1;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      }

      animId = reduceMotion ? null : requestAnimationFrame(draw);
    }

    draw();

    // Pause the loop while the hero is off-screen
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && animId === null && !reduceMotion) {
        draw();
      } else if (!entry.isIntersecting && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    });
    observer.observe(canvas);

    const handleResize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
      if (reduceMotion) draw();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [canvasRef]);
}

export default function Hero() {
  const canvasRef = useRef(null);
  useParticleCanvas(canvasRef);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      style={{ backgroundColor: "#080611" }}
    >
      {/* ── Deep Background Gradient ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 65% 50%, rgba(124,58,237,0.18) 0%, rgba(168,85,247,0.08) 40%, transparent 70%), " +
            "radial-gradient(ellipse 50% 80% at 100% 50%, rgba(107,33,168,0.12) 0%, transparent 60%), " +
            "linear-gradient(135deg, #080611 0%, #0F0B1A 50%, #080611 100%)",
        }}
      />

      {/* ── Top-right corner ambient orb ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          right: "-5%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.15) 0%, rgba(168,85,247,0.07) 45%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(1px)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Secondary glow bottom-right ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          bottom: "0%",
          right: "15%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 65%)",
          borderRadius: "50%",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* ── Particle canvas ── */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.9 }}
      />

      {/* ── Subtle Scanline Overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(139,92,246,0.012) 3px, rgba(139,92,246,0.012) 4px)",
        }}
      />

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full min-h-[100svh] flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center pt-24 pb-28 sm:py-32 lg:py-28">

            {/* ── LEFT: Text column ── */}
            <div className="flex flex-col justify-center lg:pr-8">

              {/* Eyebrow label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mb-5 sm:mb-8 inline-flex items-center gap-2"
              >
                <div
                  className="flex items-center gap-2.5 px-4 py-1.5 rounded-2xl sm:rounded-full"
                  style={{
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(139,92,246,0.35)",
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 shrink-0 rounded-full animate-pulse"
                    style={{ background: "#A78BFA" }}
                  />
                  <span
                    className="text-xs lg:text-[11px] xl:text-xs font-medium uppercase tracking-wider lg:tracking-normal xl:tracking-wider lg:whitespace-nowrap"
                    style={{ color: "#C084FC" }}
                  >
                    Software · Automatización<span className="hidden sm:inline"> · </span>
                    <span className="block sm:inline">Inteligencia artificial</span>
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="mb-5 sm:mb-8 font-bold text-brand-light tracking-tight leading-[1.12] text-[clamp(2.5rem,12.5vw,3.25rem)] sm:text-6xl lg:text-5xl xl:text-6xl"
              >
                Tecnología <br className="sm:hidden" />
                que <br className="hidden sm:block" />
                <span
                  className="inline-block pb-[0.12em] -mb-[0.12em]"
                  style={{
                    background: "linear-gradient(125deg, #C084FC 0%, #A855F7 45%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  impulsa
                </span>{" "}
                <br className="sm:hidden" />
                tu negocio.
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-7 sm:mb-10 max-w-lg text-base leading-7 sm:text-[1.1rem] sm:leading-[1.85]"
                style={{ color: "#BDBDBD" }}
              >
                Desarrollamos soluciones tecnológicas que transforman empresas, automatizan
                procesos y convierten los desafíos de tu negocio en oportunidades de
                crecimiento.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4"
              >
                {/* Primary Button → #contacto */}
                <motion.a
                  href="#contacto"
                  whileHover={{
                    scale: 1.04,
                    boxShadow:
                      "0 12px 40px rgba(124,58,237,0.55), 0 0 60px rgba(168,85,247,0.25)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl whitespace-nowrap text-white transition-all duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 50%, #6B21A8 100%)",
                    boxShadow:
                      "0 8px 30px rgba(124,58,237,0.4), 0 0 40px rgba(124,58,237,0.15)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    letterSpacing: "0.01em",
                    border: "1px solid rgba(167,139,250,0.3)",
                  }}
                >
                  Solicitar diagnóstico gratuito
                  <motion.span
                    className="inline-flex"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </motion.a>

                {/* Secondary Button → #servicios */}
                <motion.a
                  href="#servicios"
                  whileHover={{
                    scale: 1.04,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    boxShadow: "0 4px 20px rgba(255,255,255,0.06)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center justify-center gap-2 px-5 py-4 rounded-xl whitespace-nowrap text-white transition-all duration-300"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.2)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  Explorar soluciones
                  <ChevronRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    style={{ opacity: 0.7 }}
                  />
                </motion.a>
              </motion.div>

              {/* ── Strategic micro-message ── */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.05 }}
                className="mt-6 sm:mt-8 flex items-center justify-center sm:justify-start gap-3"
              >
                {/* Left accent */}
                <div
                  className="hidden sm:block shrink-0 w-5 h-px"
                  style={{
                    background: "linear-gradient(to right, transparent, rgba(167,139,250,0.5))",
                  }}
                />

                {/* Icon */}
                <TrendingUp
                  className="shrink-0 w-3.5 h-3.5"
                  style={{
                    color: "#A78BFA",
                    filter: "drop-shadow(0 0 5px rgba(167,139,250,0.55))",
                  }}
                />

                {/* Text */}
                <p
                  style={{
                    color: "#9CA3AF",
                    fontSize: "0.8125rem",
                    letterSpacing: "0.02em",
                    fontWeight: 400,
                    lineHeight: "1.4",
                  }}
                >
                  Soluciones para{" "}
                  <span style={{ color: "#C4B5FD", fontWeight: 500 }}>
                    empresas de todos los sectores
                  </span>
                </p>

                {/* Right accent */}
                <div
                  className="hidden sm:block shrink-0 w-5 h-px"
                  style={{
                    background: "linear-gradient(to left, transparent, rgba(167,139,250,0.2))",
                  }}
                />
              </motion.div>

            </div>

            {/* ── RIGHT: Abstract Visual ── */}
            <div className="hidden lg:flex items-center justify-center relative h-full">
              <div className="relative flex items-center justify-center w-[330px] h-[330px] xl:w-[430px] xl:h-[430px]">

              {/* Outer glow orb */}
              <motion.div
                className="absolute"
                style={{
                  width: "124%",
                  height: "124%",
                  background:
                    "radial-gradient(circle, rgba(124,58,237,0.14) 0%, rgba(168,85,247,0.06) 50%, transparent 72%)",
                  borderRadius: "50%",
                }}
                animate={{ scale: [1, 1.06, 1], rotate: [0, 360] }}
                transition={{
                  scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                }}
              />

              {/* Outer orbit, where the capability cards travel */}
              <div
                className="absolute"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  border: "1px solid rgba(139,92,246,0.20)",
                  boxShadow: "0 0 40px rgba(139,92,246,0.08) inset",
                }}
              />

              {/* Rotating ring 2 */}
              <motion.div
                className="absolute"
                style={{
                  width: "74%",
                  height: "74%",
                  borderRadius: "50%",
                  border: "1px solid rgba(168,85,247,0.25)",
                  boxShadow: "0 0 30px rgba(168,85,247,0.06) inset",
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute rounded-full"
                  style={{
                    width: "6px", height: "6px",
                    background: "#C084FC",
                    bottom: "-3px", left: "50%",
                    transform: "translateX(-50%)",
                    boxShadow: "0 0 10px rgba(192,132,252,0.9)",
                  }}
                />
              </motion.div>

              {/* Rotating ring 3 */}
              <motion.div
                className="absolute"
                style={{
                  width: "50%",
                  height: "50%",
                  borderRadius: "50%",
                  border: "1px dashed rgba(139,92,246,0.18)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <div
                  className="absolute rounded-full"
                  style={{
                    width: "5px", height: "5px",
                    background: "#8B5CF6",
                    top: "-2.5px", right: "30px",
                    boxShadow: "0 0 8px rgba(139,92,246,1)",
                  }}
                />
              </motion.div>

              {/* Center core */}
              <div className="relative z-10 flex items-center justify-center">
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: "136px",
                    height: "136px",
                    background:
                      "radial-gradient(circle, rgba(124,58,237,0.35) 0%, rgba(168,85,247,0.15) 60%, transparent 80%)",
                  }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <div
                  className="relative rounded-full flex items-center justify-center"
                  style={{
                    width: "104px",
                    height: "104px",
                    background: "#0F0B1A",
                    border: "1px solid rgba(167,139,250,0.5)",
                    boxShadow:
                      "0 0 30px rgba(124,58,237,0.4), 0 0 80px rgba(168,85,247,0.15), inset 0 0 20px rgba(124,58,237,0.2)",
                  }}
                >
                  <img src={logo} alt="" width="320" height="280" className="w-14 h-auto" />
                </div>
              </div>

              {/* Capabilities orbiting the brand */}
              {capabilities.map((capability) => (
                <OrbitCard key={capability.label} {...capability} />
              ))}
              </div>

              {/* Subtle tech grid */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ opacity: 0.07 }}
              >
                {[...Array(8)].map((_, i) => (
                  <line
                    key={`h${i}`}
                    x1="0" y1={`${(i + 1) * 12.5}%`}
                    x2="100%" y2={`${(i + 1) * 12.5}%`}
                    stroke="#8B5CF6" strokeWidth="0.5"
                  />
                ))}
                {[...Array(8)].map((_, i) => (
                  <line
                    key={`v${i}`}
                    x1={`${(i + 1) * 12.5}%`} y1="0"
                    x2={`${(i + 1) * 12.5}%`} y2="100%"
                    stroke="#8B5CF6" strokeWidth="0.5"
                  />
                ))}
              </svg>
            </div>

          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span style={{ color: "#9CA3AF", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ background: "linear-gradient(to bottom, rgba(139,92,246,0.6), transparent)" }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* ── Bottom edge line ── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
    </section>
  );
}
