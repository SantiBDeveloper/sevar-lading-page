import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";
import { buildWhatsappUrl } from "../config/site";
import { buildLead, buildLeadMessage, hasLeadsEndpoint, submitLead } from "../services/leads";

const emptyValues = { name: "", company: "", email: "", phone: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Escribe tu nombre.";
  if (!values.email.trim()) errors.email = "Escribe tu correo electrónico.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Revisa el correo. Ejemplo: nombre@empresa.com";
  if (values.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(values.phone.trim()))
    errors.phone = "Revisa el teléfono. Usa solo números.";
  if (!values.message.trim()) errors.message = "Cuéntanos brevemente qué necesitas.";
  return errors;
}

const fieldClass =
  "w-full rounded-lg bg-brand-bg border px-4 py-3 text-brand-light placeholder:text-gray-500 focus:border-brand-secondary transition-colors duration-300";

function Field({ as: Control = "input", name, label, optional, error, children, ...props }) {
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-200 mb-2">
        {label}
        {optional && <span className="text-gray-400 font-normal"> (opcional)</span>}
      </label>
      <Control
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldClass} ${error ? "border-red-400" : "border-white/20"}`}
        {...props}
      >
        {children}
      </Control>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ service, onServiceChange }) {
  const formRef = useRef(null);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  // status: idle | sending | whatsapp | sent | failed
  const [result, setResult] = useState({ status: "idle" });

  const handleChange = ({ target: { name, value } }) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const [firstInvalid] = Object.keys(nextErrors);
    if (firstInvalid) {
      setResult({ status: "idle" });
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    const lead = buildLead({ ...values, service });
    setResult({ status: "sending" });
    try {
      const { channel, whatsappUrl } = await submitLead(lead);
      if (channel === "whatsapp") {
        setResult({ status: "whatsapp", whatsappUrl });
      } else {
        setResult({ status: "sent" });
        setValues(emptyValues);
        onServiceChange("");
      }
    } catch {
      setResult({ status: "failed", whatsappUrl: buildWhatsappUrl(buildLeadMessage(lead)) });
    }
  };

  const sending = result.status === "sending";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="rounded-2xl bg-brand-surface border border-white/10 p-5 sm:p-6 md:p-8 space-y-5"
    >
      <h3 id="contact-form-title" className="text-xl sm:text-2xl font-semibold text-brand-light">
        Cuéntanos sobre tu proyecto
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Nombre" autoComplete="name" required {...bind("name")} />
        <Field label="Empresa" optional autoComplete="organization" {...bind("company")} />
        <Field label="Correo electrónico" type="email" autoComplete="email" required {...bind("email")} />
        <Field label="Teléfono" optional type="tel" autoComplete="tel" {...bind("phone")} />
      </div>

      <Field
        as="select"
        name="service"
        label="Servicio de interés"
        optional
        value={service}
        onChange={(event) => onServiceChange(event.target.value)}
        style={{ colorScheme: "dark" }}
      >
        <option value="">Aún no lo tengo claro</option>
        {services.map(({ id, title }) => (
          <option key={id} value={title}>
            {title}
          </option>
        ))}
      </Field>

      <Field as="textarea" label="¿Qué necesitas resolver?" rows={4} required {...bind("message")} />

      <button
        type="submit"
        disabled={sending}
        className="w-full inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-purple-700 disabled:opacity-60 text-white font-semibold px-4 sm:px-6 py-4 rounded-xl transition-colors duration-300"
      >
        {sending ? "Enviando..." : "Solicitar diagnóstico gratuito"}
        <ArrowRight size={20} aria-hidden="true" />
      </button>

      {!hasLeadsEndpoint && (
        <p className="text-sm text-gray-400">
          Al continuar se abrirá WhatsApp con tu mensaje listo para enviar.
        </p>
      )}

      <div role="status" className={`text-sm text-gray-200 ${result.status === "idle" ? "!mt-0" : ""}`}>
        {result.status === "whatsapp" && (
          <>
            Tu mensaje está listo en WhatsApp. Envíalo desde allí para que lo recibamos.{" "}
            <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-secondary underline">
              Abrir WhatsApp de nuevo
            </a>
          </>
        )}
        {result.status === "sent" && "Recibimos tu solicitud. Te contactaremos pronto."}
        {result.status === "failed" && (
          <>
            No pudimos enviar tu solicitud.{" "}
            <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-secondary underline">
              Envíala por WhatsApp
            </a>
          </>
        )}
      </div>
    </form>
  );
}
