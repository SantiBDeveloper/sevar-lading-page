import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../layout/Navbar";
import ServiceHero from "../components/service/ServiceHero";
import ServiceSection from "../components/service/ServiceSection";
import ServiceFaqs from "../components/service/ServiceFaqs";
import RelatedServices from "../components/service/RelatedServices";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function ServicePage({ service }) {
  const [selectedService, setSelectedService] = useState(service.title);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar isHome={false} />
      <main className="bg-brand-bg">
        <ServiceHero service={service} />
        {/* Each service sets its own order, so the pages do not read alike */}
        {service.sections.map((name, index) => (
          <ServiceSection key={name} name={name} content={service[name]} raised={index % 2 === 1} />
        ))}
        <ServiceFaqs faqs={service.faqs} raised={service.sections.length % 2 === 1} />
        <RelatedServices ids={service.related} />
        <CTASection
          service={selectedService}
          onServiceChange={setSelectedService}
          whatsappMessage={`Hola, vengo de tu página web y quiero información sobre el servicio: ${service.title}.`}
        />
      </main>
      <Footer isHome={false} />
    </MotionConfig>
  );
}
