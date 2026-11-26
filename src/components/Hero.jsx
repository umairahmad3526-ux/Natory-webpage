import heroBg from '../assets/images/hero-bg.jpg';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Hero.css';

export default function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (event, targetId) => {
    event.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-content">
        <h1 className="hero-heading">{t.hero.heading}</h1>
        <p className="hero-description">{t.hero.description}</p>
        <div className="hero-actions">
          <a
            href="#document-submission"
            className="hero-btn hero-btn-primary"
            onClick={(e) => scrollToSection(e, 'document-submission')}
          >
            {t.hero.primaryCta}
          </a>
          <a
            href="#contact"
            className="hero-btn hero-btn-secondary"
            onClick={(e) => scrollToSection(e, 'contact')}
          >
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
