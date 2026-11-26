import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSelector() {
  const {
    language,
    shortCode,
    setLanguage,
    supportedLanguages,
    t,
  } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (code) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="language-selector" ref={containerRef}>
      <button
        type="button"
        className="language-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t.topBar.languageAriaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Globe size={14} className="top-bar-icon" aria-hidden="true" />
        <span>{shortCode}</span>
        <ChevronDown
          size={13}
          className="language-trigger-chevron"
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          className="language-menu"
          role="listbox"
          aria-label={t.topBar.languageAriaLabel}
        >
          {supportedLanguages.map((item) => {
            const isActive = item.code === language;
            return (
              <li key={item.code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  className={`language-option ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelect(item.code)}
                  dir={item.dir}
                >
                  <span>{item.nativeName}</span>
                  <span className="language-option-meta">
                    <span className="language-option-code">{item.shortCode}</span>
                    {isActive && <Check size={14} aria-hidden="true" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
