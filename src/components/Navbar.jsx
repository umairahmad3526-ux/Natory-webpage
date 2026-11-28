import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NOVATER_DATA } from '../data/novaterContent';
import { NovaterLogo } from './BrandGraphics';
import '../styles/Navbar.css';

export default function Navbar({ onOpenModal, onSelectService }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      const scrollPos = window.scrollY + 140;
      let current = 'home';

      for (const id of ['home', 'services', 'corporate']) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleOutside);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  const scrollTo = (event, targetId) => {
    event?.preventDefault();
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => scrollTo(e, 'home')}
        >
          <NovaterLogo className="brand-logo-svg" />
          <span className="brand-text-wrap">
            <span className="brand-name">{NOVATER_DATA.brand.name}</span>
            <span className="brand-tagline">{NOVATER_DATA.brand.tagline}</span>
          </span>
        </a>

        <nav className="navbar-center" aria-label="Ana menü">
          <ul className="navbar-links">
            <li>
              <a
                href="#home"
                className={`navbar-link ${activeSection === 'home' ? 'is-active' : ''}`}
                onClick={(e) => scrollTo(e, 'home')}
              >
                {NOVATER_DATA.nav.home}
              </a>
            </li>

            <li className="navbar-dropdown-wrap" ref={dropdownRef}>
              <button
                type="button"
                className={`navbar-link ${activeSection === 'services' ? 'is-active' : ''}`}
                aria-expanded={isServicesOpen}
                onClick={() => setIsServicesOpen((prev) => !prev)}
              >
                <span>{NOVATER_DATA.nav.services}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>

              {isServicesOpen && (
                <ul className="navbar-dropdown-menu">
                  {NOVATER_DATA.services.items.map((svc) => (
                    <li key={svc.id}>
                      <button
                        type="button"
                        className="navbar-dropdown-item"
                        onClick={() => {
                          setIsServicesOpen(false);
                          onSelectService(svc);
                        }}
                      >
                        {svc.plainTitle}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a
                href="#corporate"
                className={`navbar-link ${activeSection === 'corporate' ? 'is-active' : ''}`}
                onClick={(e) => scrollTo(e, 'corporate')}
              >
                {NOVATER_DATA.nav.about}
              </a>
            </li>

            <li>
              <button
                type="button"
                className="navbar-link"
                onClick={() => onOpenModal('faq')}
              >
                {NOVATER_DATA.nav.faq}
              </button>
            </li>

            <li>
              <button
                type="button"
                className="navbar-link"
                onClick={() => onOpenModal('quote')}
              >
                {NOVATER_DATA.nav.contact}
              </button>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-quote-btn"
            onClick={() => onOpenModal('quote')}
          >
            <span>{NOVATER_DATA.nav.quoteCta}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-label="Menü"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`}>
        <ul className="mobile-menu-list">
          <li>
            <a
              href="#home"
              className="mobile-menu-link"
              onClick={(e) => scrollTo(e, 'home')}
            >
              {NOVATER_DATA.nav.home}
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="mobile-menu-link"
              onClick={(e) => scrollTo(e, 'services')}
            >
              {NOVATER_DATA.nav.services}
            </a>
          </li>
          <li>
            <a
              href="#corporate"
              className="mobile-menu-link"
              onClick={(e) => scrollTo(e, 'corporate')}
            >
              {NOVATER_DATA.nav.about}
            </a>
          </li>
          <li>
            <button
              type="button"
              className="mobile-menu-link"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenModal('faq');
              }}
            >
              {NOVATER_DATA.nav.faq}
            </button>
          </li>
          <li>
            <button
              type="button"
              className="mobile-menu-link"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenModal('quote');
              }}
            >
              {NOVATER_DATA.nav.contact}
            </button>
          </li>
          <li>
            <button
              type="button"
              className="mobile-menu-cta"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenModal('quote');
              }}
            >
              <span>{NOVATER_DATA.nav.quoteCta}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
