import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  LANGUAGE_MAP,
} from '../translations';

const STORAGE_KEY = 'nida_selected_language';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGE_MAP[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LANGUAGE;
}

/**
 * Provides active language state, RTL direction metadata, and localized text
 * across the entire single-page application, persisting selection in localStorage.
 */
export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const activeConfig = LANGUAGE_MAP[language] || LANGUAGE_MAP[DEFAULT_LANGUAGE];
  const dir = activeConfig.dir;
  const isRtl = dir === 'rtl';
  const t = activeConfig.translations;

  useEffect(() => {
    document.documentElement.lang = activeConfig.code;
    document.documentElement.dir = dir;
    if (t?.meta?.pageTitle) {
      document.title = t.meta.pageTitle;
    }
  }, [activeConfig.code, dir, t]);

  const setLanguage = (code) => {
    if (!LANGUAGE_MAP[code]) return;
    setLanguageState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage access errors
    }
  };

  const value = useMemo(
    () => ({
      language: activeConfig.code,
      shortCode: activeConfig.shortCode,
      nativeName: activeConfig.nativeName,
      dir,
      isRtl,
      t,
      setLanguage,
      supportedLanguages: LANGUAGES,
    }),
    [activeConfig, dir, isRtl, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
