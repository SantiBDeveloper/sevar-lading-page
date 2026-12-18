// One small diagram per service, drawn in code. They explain how each service
// works and never imitate a finished product or show made-up data.

const box = "rounded-lg border border-white/15 bg-brand-bg text-gray-200";
const accent = "border-brand-primary bg-brand-primary/20 text-brand-light";
const line = "bg-purple-500/50";

function LandingAnatomy() {
  const rows = [
    { label: "Qué ofreces", drawing: <><i className="block h-3 w-4/5 rounded bg-gray-200" /><i className="block h-3 w-1/2 rounded bg-gray-200 mt-2" /></> },
    { label: "Por qué sirve", drawing: <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <i key={i} className="block h-9 rounded bg-purple-500/25" />)}</div> },
    { label: "Dudas resueltas", drawing: <><i className="block h-2 w-full rounded bg-white/20" /><i className="block h-2 w-11/12 rounded bg-white/20 mt-2" /><i className="block h-2 w-2/3 rounded bg-white/20 mt-2" /></> },
    { label: "Una sola acción", drawing: <i className="block h-9 rounded-lg bg-brand-primary visual-pulse" /> },
  ];
  return (
    <div className="divide-y divide-white/10">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[1fr_7.5rem] gap-5 items-center py-5 first:pt-0 last:pb-0">
          <div>{row.drawing}</div>
          <span className="text-sm text-brand-secondary border-l border-purple-500/50 pl-4">{row.label}</span>
        </div>
      ))}
    </div>
  );
}

function WebsiteMap() {
  const branches = [
    { name: "Servicios", pages: ["Servicio A", "Servicio B"] },
    { name: "Empresa", pages: ["Equipo", "Sedes"] },
    { name: "Catálogo", pages: ["Categorías", "Productos"] },
  ];
  return (
    <div className="text-center text-sm">
      <div className={`${box} ${accent} inline-block px-6 py-3 font-semibold`}>Inicio</div>
      <div className={`mx-auto h-6 w-px ${line}`} />
      <div className={`mx-auto h-px w-2/3 ${line}`} />
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {branches.map((branch) => (
          <div key={branch.name}>
            <div className={`mx-auto h-6 w-px ${line}`} />
            <div className={`${box} py-2.5 font-medium`}>{branch.name}</div>
            {branch.pages.map((page) => (
              <div key={page}>
                <div className="mx-auto h-3 w-px bg-white/15" />
                <div className="py-1.5 text-xs text-gray-400 border border-dashed border-white/15 rounded-md">{page}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-white/10 pt-5 text-gray-300">Contacto visible en todas las páginas</div>
    </div>
  );
}

function AutomationFlow() {
  const steps = [
    { kind: "Ocurre", text: "Llega una solicitud" },
    { kind: "Se registra", text: "Los datos entran a tu sistema" },
    { kind: "Se prepara", text: "El documento se genera" },
    { kind: "Se avisa", text: "El responsable recibe la tarea" },
  ];
  return (
    <div className="relative">
      <div className={`absolute left-[0.6875rem] top-6 bottom-6 w-0.5 ${line}`}>
        <i className="visual-travel absolute -left-[3px] block w-2 h-2 rounded-full bg-brand-light" />
      </div>
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.kind} className="relative flex items-center gap-5">
            <span className={`relative z-10 shrink-0 w-6 h-6 rounded-full border-2 border-brand-secondary ${index === 0 ? "bg-brand-primary" : "bg-brand-surface"}`} />
            <span className={`${box} ${index === 0 ? accent : ""} flex-1 px-4 py-3`}>
              <span className="block text-xs text-brand-secondary mb-0.5">{step.kind}</span>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AiRouting() {
  return (
    <div className="text-sm">
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-primary text-white px-4 py-3">
        ¿Tienen cupo para el viernes?
      </div>
      <div className={`mx-auto h-6 w-px ${line}`} />
      <div className={`${box} px-4 py-3 text-center`}>
        <span className="block font-medium text-brand-light">Busca en la información autorizada</span>
        <span className="text-gray-400">¿Está la respuesta?</span>
      </div>
      <div className={`mx-auto h-5 w-px ${line}`} />
      <div className={`mx-auto h-px w-1/2 ${line}`} />
      <div className="grid grid-cols-2 gap-4 text-center">
        {[
          { when: "Sí", result: "Responde", note: "y pregunta lo que falta" },
          { when: "No", result: "Pasa a una persona", note: "con el contexto" },
        ].map((path) => (
          <div key={path.when} className="flex flex-col">
            <div className={`mx-auto h-5 w-px ${line}`} />
            <span className="text-brand-secondary font-semibold py-1">{path.when}</span>
            <div className={`${box} ${path.when === "Sí" ? accent : ""} flex-1 px-3 py-3`}>
              <span className="block font-medium">{path.result}</span>
              <span className="text-xs text-gray-400">{path.note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SoftwareLayers() {
  const people = ["Ventas", "Operación", "Gerencia"];
  const modules = ["Clientes", "Pedidos", "Inventario", "Reportes"];
  return (
    <div className="text-sm text-center">
      <p className="text-xs text-gray-400 mb-2 text-left">Cada área entra a lo suyo</p>
      <div className="grid grid-cols-3 gap-2">
        {people.map((name) => (
          <div key={name}>
            <div className="rounded-full border border-white/15 py-2 text-gray-200">{name}</div>
            <div className={`mx-auto h-6 w-px ${line}`} />
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-purple-500/50 p-3">
        <p className="text-xs text-gray-400 mb-2 text-left">Tu sistema</p>
        <div className="grid grid-cols-2 gap-2">
          {modules.map((name) => (
            <div key={name} className={`${box} py-3`}>{name}</div>
          ))}
        </div>
      </div>
      <div className={`mx-auto h-6 w-px ${line}`} />
      <div className={`${box} ${accent} py-3 font-semibold`}>Una sola fuente de información</div>
    </div>
  );
}

function HostingLayers() {
  const layers = ["Dominio", "Certificado de seguridad", "Aplicación", "Servidor", "Copias de seguridad"];
  return (
    <ol className="space-y-2">
      {layers.map((layer, index) => (
        <li
          key={layer}
          className={`${box} flex items-center justify-between gap-4 px-4 py-3.5`}
          style={{ marginInline: `${(layers.length - 1 - index) * 4}%` }}
        >
          <span className="text-sm">{layer}</span>
          <i
            className="visual-pulse block shrink-0 w-2 h-2 rounded-full bg-brand-secondary"
            style={{ animationDelay: `${index * 0.35}s` }}
          />
        </li>
      ))}
    </ol>
  );
}

const visuals = {
  landing: { Diagram: LandingAnatomy, caption: "Las partes de una landing page, en el orden en que se leen." },
  website: { Diagram: WebsiteMap, caption: "Ejemplo de cómo se organiza un sitio corporativo." },
  automation: { Diagram: AutomationFlow, caption: "Ejemplo de un flujo: cada paso inicia el siguiente." },
  ai: { Diagram: AiRouting, caption: "Cómo decide un agente entre responder y pedir ayuda." },
  software: { Diagram: SoftwareLayers, caption: "Ejemplo de sistema: varias áreas, los mismos datos." },
  hosting: { Diagram: HostingLayers, caption: "Las capas que sostienen un sitio publicado." },
};

export default function ServiceVisual({ name }) {
  const { Diagram, caption } = visuals[name];
  return (
    <figure className="w-full max-w-md mx-auto lg:max-w-none">
      <div className="rounded-2xl border border-white/10 bg-brand-surface p-5 sm:p-7">
        <Diagram />
      </div>
      <figcaption className="mt-4 text-sm text-gray-400">{caption}</figcaption>
    </figure>
  );
}
