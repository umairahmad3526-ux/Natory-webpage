import { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext } from './useLanguage';
import {
  SORTED_WORLD_LANGUAGES,
  WORLD_LANGUAGE_MAP,
} from '../data/worldLanguages';
import {
  DEFAULT_LANGUAGE,
  resolveTranslation,
  hasVerifiedTranslation,
  translateWithProvider,
} from '../translations/translationService';

const STORAGE_KEY = 'novater_selected_language';
const RECENT_STORAGE_KEY = 'novater_recent_languages';
const MAX_RECENT = 5;

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && WORLD_LANGUAGE_MAP[saved]) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LANGUAGE;
}

function getInitialRecentLanguages() {
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((code) => Boolean(WORLD_LANGUAGE_MAP[code])).slice(0, MAX_RECENT);
      }
    }
  } catch {
    // Ignore storage errors
  }
  return ['tr', 'en', 'ar', 'fa', 'de'];
}

/**
 * Manages global active language, RTL/LTR direction, recent history,
 * fallback transparency, and optional dynamic translation provider hooks.
 */
export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);
  const [recentCodes, setRecentCodes] = useState(getInitialRecentLanguages);
  const [dynamicCache, setDynamicCache] = useState({});

  const activeMeta =
    WORLD_LANGUAGE_MAP[language] || WORLD_LANGUAGE_MAP[DEFAULT_LANGUAGE];
  const dir = activeMeta.dir || 'ltr';
  const isRtl = dir === 'rtl';

  const resolved = useMemo(() => {
    if (dynamicCache[activeMeta.code]) {
      return {
        translations: dynamicCache[activeMeta.code],
        isExactTranslation: true,
        resolvedFromCode: activeMeta.code,
      };
    }
    return resolveTranslation(activeMeta);
  }, [activeMeta, dynamicCache]);

  const t = resolved.translations;

  useEffect(() => {
    document.documentElement.lang = activeMeta.code;
    document.documentElement.dir = dir;
    if (t?.meta?.pageTitle) {
      document.title = t.meta.pageTitle;
    }
  }, [activeMeta.code, dir, t]);

  const setLanguage = useCallback(async (code) => {
    const target = WORLD_LANGUAGE_MAP[code];
    if (!target) return;

    setLanguageState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }

    setRecentCodes((prev) => {
      const next = [code, ...prev.filter((item) => item !== code)].slice(
        0,
        MAX_RECENT
      );
      try {
        window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    if (!hasVerifiedTranslation(code) && !dynamicCache[code]) {
      const apiTranslated = await translateWithProvider(code);
      if (apiTranslated) {
        setDynamicCache((prev) => ({ ...prev, [code]: apiTranslated }));
      }
    }
  }, [dynamicCache]);

  const recentLanguages = useMemo(
    () =>
      recentCodes
        .map((code) => WORLD_LANGUAGE_MAP[code])
        .filter(Boolean),
    [recentCodes]
  );

  const value = useMemo(
    () => ({
      language: activeMeta.code,
      activeLanguageMeta: activeMeta,
      shortCode: activeMeta.shortCode,
      dir,
      isRtl,
      t,
      isExactTranslation: resolved.isExactTranslation,
      resolvedFromCode: resolved.resolvedFromCode,
      setLanguage,
      recentLanguages,
      allLanguages: SORTED_WORLD_LANGUAGES,
      hasVerifiedTranslation,
    }),
    [activeMeta, dir, isRtl, t, resolved, setLanguage, recentLanguages]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
