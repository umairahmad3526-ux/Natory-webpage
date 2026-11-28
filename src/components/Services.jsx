import {
  Briefcase,
  FileCheck2,
  Globe,
  GraduationCap,
  IdCard,
  Scale,
} from 'lucide-react';
import { NOVATER_DATA } from '../data/novaterContent';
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
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-panel">
          <div className="services-heading-row">
            <span className="services-heading-line" aria-hidden="true" />
            <h2 className="services-heading">{NOVATER_DATA.services.heading}</h2>
            <span className="services-heading-line is-end" aria-hidden="true" />
          </div>

          <div className="services-grid">
            {NOVATER_DATA.services.items.map((service) => (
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
