import { ChevronDown } from "lucide-react";

export default function ServiceFaqs({ faqs, raised }) {
  return (
    <section id="preguntas" className={`px-6 py-16 md:py-24 ${raised ? "bg-brand-surface" : ""}`}>
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-light mb-8 md:mb-10">Preguntas frecuentes</h2>
        {/* Native disclosure: answers stay in the HTML and open without JavaScript */}
        <div className="border-y border-white/10 divide-y divide-white/10">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group" open={index === 0}>
              <summary className="flex items-center justify-between gap-6 min-h-16 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg font-medium text-brand-light hover:text-brand-secondary transition-colors duration-300">
                {faq.question}
                <ChevronDown className="w-5 h-5 shrink-0 text-brand-secondary transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="text-gray-400 leading-relaxed pb-6 pr-8">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
