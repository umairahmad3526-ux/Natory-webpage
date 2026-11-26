import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Navbar.css';

const NAV_SECTIONS = [
  { key: 'home', target: 'home' },
  { key: 'services', target: 'services' },
  { key: 'corporate', target: 'corporate' },
  { key: 'documentSubmission', target: 'document-submission' },
  { key: 'contact', target: 'contact' },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 130;
      let current = 'home';

      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.target);
        if (el && el.offsetTop <= scrollPos) {
          current = item.target;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <span className="brand-name">{t.brand.name}</span>
          <span className="brand-tagline">{t.brand.tagline}</span>
        </a>

        <nav aria-label="Main navigation">
          <ul className="navbar-links">
            {NAV_SECTIONS.map((item) => (
              <li key={item.key}>
                <a
                  href={`#${item.target}`}
                  className={`navbar-link ${
                    activeSection === item.target ? 'is-active' : ''
                  }`}
                  onClick={(e) => handleNavClick(e, item.target)}
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel
          }
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`}
      >
        <ul className="mobile-menu-list">
          {NAV_SECTIONS.map((item) => (
            <li key={item.key}>
              <a
                href={`#${item.target}`}
                className={`mobile-menu-link ${
                  activeSection === item.target ? 'is-active' : ''
                }`}
                onClick={(e) => handleNavClick(e, item.target)}
              >
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
