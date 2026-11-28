import {
  Briefcase,
  FileCheck2,
  Globe,
  GraduationCap,
  IdCard,
  Scale,
} from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import ServiceCard from './ServiceCard';
import '../styles/Services.css';

const SERVICE_ICONS = {
  notarized: FileCheck2,
  sworn: Scale,
  academic: GraduationCap,
  legalCommercial: Briefcase,
  official: IdCard,
  otherLanguages: Globe,
};

export default function Services({ onSelectService }) {
  const { t } = useLanguage();

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-panel">
          <div className="services-heading-row">
            <span className="services-heading-line" aria-hidden="true" />
            <h2 className="services-heading">{t.services.heading}</h2>
            <span className="services-heading-line is-end" aria-hidden="true" />
          </div>

          <div className="services-grid">
            {t.services.items.map((service) => (
              <ServiceCard
                key={service.id}
                icon={SERVICE_ICONS[service.id] || FileCheck2}
                title={service.title}
                onSelect={() => onSelectService(service)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
