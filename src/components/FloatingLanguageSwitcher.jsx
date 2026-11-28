import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronUp, Globe, Search, X } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import '../styles/FloatingLanguageSwitcher.css';

export default function FloatingLanguageSwitcher() {
  const {
    language,
    shortCode,
    t,
    isExactTranslation,
    resolvedFromCode,
    setLanguage,
    recentLanguages,
    allLanguages,
    hasVerifiedTranslation,
  } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null);
  const inputRef = useRef(null);

  const closeDropdown = () => {
    setIsOpen(false);
    setQuery('');
  };

  useEffect(() => {
    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        closeDropdown();
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        closeDropdown();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const filteredLanguages = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allLanguages;
    return allLanguages.filter((item) => {
      return (
        item.name.toLowerCase().includes(trimmed) ||
        item.nativeName.toLowerCase().includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed) ||
        item.shortCode.toLowerCase().includes(trimmed) ||
        item.region.toLowerCase().includes(trimmed)
      );
    });
  }, [allLanguages, query]);

  const handleSelect = (code) => {
    setLanguage(code);
    closeDropdown();
  };

  const renderLanguageRow = (item) => {
    const isActive = item.code === language;
    const verified = hasVerifiedTranslation(item.code);

    return (
      <li key={item.code}>
        <button
          type="button"
          className={`floating-lang-item ${isActive ? 'is-active' : ''}`}
          onClick={() => handleSelect(item.code)}
          role="option"
          aria-selected={isActive}
        >
          <span className="floating-lang-item-left">
            <span className="floating-lang-flag" aria-hidden="true">
              {item.flag}
            </span>
            <span className="floating-lang-names">
              <span className="floating-lang-native" dir={item.dir}>
                {item.nativeName}
              </span>
              <span className="floating-lang-en">{item.name}</span>
            </span>
          </span>

          <span className="floating-lang-item-right">
            {item.dir === 'rtl' && (
              <span className="floating-lang-badge">RTL</span>
            )}
            <span
              className={`floating-lang-badge ${verified ? '' : 'is-fallback'}`}
            >
              {verified
                ? item.shortCode
                : `${item.shortCode} · ${t.languageSwitcher.fallbackBadge}`}
            </span>
            {isActive && <Check size={14} aria-hidden="true" />}
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="floating-lang-root" ref={rootRef}>
      {isOpen && (
        <div
          className="floating-lang-popover"
          role="dialog"
          aria-label={t.languageSwitcher.title}
        >
          <div className="floating-lang-header">
            <span className="floating-lang-title">
              <Globe size={16} className="floating-lang-globe" aria-hidden="true" />
              <span>{t.languageSwitcher.title}</span>
            </span>
            <button
              type="button"
              className="floating-lang-close"
              onClick={closeDropdown}
              aria-label={t.nav.closeLabel}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="floating-lang-search-wrap">
            <div className="floating-lang-search-box">
              <Search
                size={14}
                className="floating-lang-search-icon"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                className="floating-lang-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.languageSwitcher.searchPlaceholder}
                aria-label={t.languageSwitcher.searchPlaceholder}
              />
              {query && (
                <button
                  type="button"
                  className="floating-lang-search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="floating-lang-list-scroll" role="listbox">
            {!query.trim() && recentLanguages.length > 0 && (
              <div>
                <div className="floating-lang-group-label">
                  {t.languageSwitcher.recentLabel}
                </div>
                <ul className="floating-lang-list">
                  {recentLanguages.map((item) => renderLanguageRow(item))}
                </ul>
              </div>
            )}

            <div className="floating-lang-group-label">
              {t.languageSwitcher.allLabel} ({filteredLanguages.length})
            </div>

            {filteredLanguages.length > 0 ? (
              <ul className="floating-lang-list">
                {filteredLanguages.map((item) => renderLanguageRow(item))}
              </ul>
            ) : (
              <div className="floating-lang-empty">
                {t.languageSwitcher.noResults}
              </div>
            )}
          </div>

          {!isExactTranslation && (
            <div className="floating-lang-footer-note">
              {t.languageSwitcher.fallbackNotice} ({resolvedFromCode.toUpperCase()})
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="floating-lang-trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={t.languageSwitcher.buttonAria}
        onClick={() => {
          if (isOpen) {
            closeDropdown();
          } else {
            setIsOpen(true);
          }
        }}
      >
        <Globe size={15} className="floating-lang-globe" aria-hidden="true" />
        <span>{shortCode}</span>
        <ChevronUp size={13} className="floating-lang-chevron" aria-hidden="true" />
      </button>
    </div>
  );
}
