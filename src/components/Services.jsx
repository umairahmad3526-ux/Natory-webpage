import { Briefcase, FileCheck2, Headphones, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ServiceCard from './ServiceCard';
import '../styles/Services.css';

const SERVICE_ICONS = {
  sworn: Landmark,
  notarized: FileCheck2,
  commercialLegal: Briefcase,
  interpretation: Headphones,
};

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header-center">
          <h2 className="section-heading">{t.services.heading}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>

        <div className="services-grid">
          {t.services.items.map((service) => (
            <ServiceCard
              key={service.id}
              icon={SERVICE_ICONS[service.id] || Landmark}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
