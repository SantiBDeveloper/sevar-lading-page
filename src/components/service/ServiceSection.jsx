import { ArrowRight, Check } from "lucide-react";
import { getServiceById } from "../../data/service-pages";

const headingClass = "text-3xl md:text-4xl font-bold text-brand-light leading-tight text-balance";
const itemTitleClass = "text-lg md:text-xl font-semibold text-brand-light";
const textClass = "text-gray-400 leading-relaxed";

// Heading on the left, content on the right
function SplitLayout({ title, intro, children }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[4fr_8fr] gap-8 lg:gap-16">
      <div>
        <h2 className={headingClass}>{title}</h2>
        {intro && <p className={`${textClass} text-lg mt-4`}>{intro}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function StackedLayout({ title, intro, children }) {
  return (
    <>
      <div className="max-w-3xl mb-10 md:mb-14">
        <h2 className={headingClass}>{title}</h2>
        {intro && <p className={`${textClass} text-lg mt-4`}>{intro}</p>}
      </div>
      {children}
    </>
  );
}

function Problems({ title, layout = "list", labels, items }) {
  if (layout === "pairs") {
    return (
      <StackedLayout title={title}>
        <div className="hidden md:grid grid-cols-2 gap-12 pb-4 text-sm font-medium" aria-hidden="true">
          <span className="text-gray-400">{labels[0]}</span>
          <span className="text-brand-secondary">{labels[1]}</span>
        </div>
        <ul className="border-t border-white/10 divide-y divide-white/10">
          {items.map((item) => (
            <li key={item.title} className="grid md:grid-cols-2 gap-4 md:gap-12 py-6 md:py-7 md:text-lg leading-relaxed">
              <p className="text-gray-400">
                <span className="block md:sr-only text-sm mb-1">{labels[0]}</span>
                {item.title}
              </p>
              <p className="text-brand-light border-l-2 border-brand-primary pl-5">
                <span className="block md:sr-only text-sm text-brand-secondary mb-1">{labels[1]}</span>
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </StackedLayout>
    );
  }

  if (layout === "grid") {
    return (
      <StackedLayout title={title}>
        <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-12">
          {items.map((item) => (
            <li key={item.title} className="border-l-2 border-purple-500/40 pl-5 md:pl-6">
              <h3 className={`${itemTitleClass} mb-2`}>{item.title}</h3>
              <p className={textClass}>{item.text}</p>
            </li>
          ))}
        </ul>
      </StackedLayout>
    );
  }

  return (
    <SplitLayout title={title}>
      <ul className="divide-y divide-white/10">
        {items.map((item) => (
          <li key={item.title} className="py-7 first:pt-0 last:pb-0">
            <h3 className={`${itemTitleClass} mb-2`}>{item.title}</h3>
            <p className={`${textClass} md:text-lg`}>{item.text}</p>
          </li>
        ))}
      </ul>
    </SplitLayout>
  );
}

function Benefits({ title, intro, items }) {
  return (
    <SplitLayout title={title} intro={intro}>
      <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3.5">
            <Check className="w-5 h-5 mt-1 shrink-0 text-brand-secondary" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-brand-light mb-1">{item.title}</h3>
              <p className={textClass}>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </SplitLayout>
  );
}

function DefinitionRows({ items }) {
  return (
    <dl className="border-y border-white/10 divide-y divide-white/10">
      {items.map((item) => (
        <div key={item.title} className="grid sm:grid-cols-[2fr_3fr] gap-1 sm:gap-8 py-5 md:py-6">
          <dt className={itemTitleClass}>{item.title}</dt>
          <dd className={textClass}>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Applications({ title, items }) {
  return (
    <SplitLayout title={title}>
      <DefinitionRows items={items} />
    </SplitLayout>
  );
}

function Compare({ title, intro, columns }) {
  return (
    <StackedLayout title={title} intro={intro}>
      <div className="grid md:grid-cols-2 rounded-2xl border border-white/10 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
        {columns.map((column, index) => (
          <div key={column.title} className={`p-6 md:p-9 ${index === 0 ? "bg-brand-primary/10" : ""}`}>
            <h3 className={`${itemTitleClass} mb-5`}>{column.title}</h3>
            <ul className="space-y-3.5">
              {column.items.map((item) => (
                <li key={item} className="flex gap-3.5 text-gray-300 leading-relaxed">
                  <span className="mt-2.5 shrink-0 w-1.5 h-1.5 rounded-full bg-brand-secondary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            {column.link && (
              <a
                href={getServiceById(column.link.serviceId).path}
                className="mt-4 inline-flex items-center gap-2 min-h-11 text-brand-secondary hover:text-brand-light font-medium transition-colors duration-300"
              >
                {column.link.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        ))}
      </div>
    </StackedLayout>
  );
}

function Checklist({ title, intro, items }) {
  return (
    <SplitLayout title={title} intro={intro}>
      <ul className="rounded-2xl border border-white/10 divide-y divide-white/10">
        {items.map((item) => (
          <li key={item} className="flex gap-4 px-5 md:px-7 py-4 md:py-5 text-gray-200 md:text-lg">
            <Check className="w-5 h-5 mt-1 shrink-0 text-brand-secondary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </SplitLayout>
  );
}

function Layers({ title, intro, items }) {
  return (
    <SplitLayout title={title} intro={intro}>
      <DefinitionRows items={items} />
    </SplitLayout>
  );
}

const extras = { compare: Compare, checklist: Checklist, layers: Layers };
const sections = {
  problems: Problems,
  benefits: Benefits,
  applications: Applications,
};

export default function ServiceSection({ name, content, raised }) {
  const Content = sections[name] ?? extras[content.type];
  return (
    <section className={`py-16 md:py-24 ${raised ? "bg-brand-surface" : ""}`}>
      <div className="container mx-auto px-6">
        <Content {...content} />
      </div>
    </section>
  );
}
