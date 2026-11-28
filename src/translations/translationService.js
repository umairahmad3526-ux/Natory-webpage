import tr from './tr.js';
import en from './en.js';
import ar from './ar.js';
import fa from './fa.js';
import ur from './ur.js';
import de from './de.js';
import fr from './fr.js';
import es from './es.js';
import ru from './ru.js';
import ku from './ku.js';
import ckb from './ckb.js';
import az from './az.js';
import it from './it.js';
import pt from './pt.js';
import nl from './nl.js';
import zhCN from './zh-CN.js';
import hi from './hi.js';
import ps from './ps.js';
import he from './he.js';
import id from './id.js';
import ja from './ja.js';
import ko from './ko.js';
import pl from './pl.js';

export const DEFAULT_LANGUAGE = 'tr';

/**
 * Verified complete native-language dictionaries.
 * Additional dictionaries can be registered here or fetched via translateWithProvider().
 */
export const VERIFIED_DICTIONARIES = {
  tr,
  en,
  ar,
  fa,
  ur,
  de,
  fr,
  es,
  ru,
  ku,
  ckb,
  az,
  it,
  pt,
  nl,
  'zh-CN': zhCN,
  hi,
  ps,
  he,
  id,
  ja,
  ko,
  pl,
};

let externalTranslationProvider = null;

/**
 * Registers an external translation adapter (e.g. Google Cloud Translation API
 * or DeepL backend endpoint) to dynamically translate languages not yet in
 * VERIFIED_DICTIONARIES.
 *
 * @param {(targetCode: string, sourceDictionary: object) => Promise<object>} providerFn
 */
export function registerTranslationProvider(providerFn) {
  externalTranslationProvider = providerFn;
}

export function hasVerifiedTranslation(code) {
  return Boolean(VERIFIED_DICTIONARIES[code]);
}

/**
 * Resolves a complete, consistent dictionary for the selected language metadata.
 * Never returns mixed-language objects: if a language does not yet have a
 * verified native dictionary, cleanly falls back to its configured regional
 * fallback (e.g. ar, fa, ru, fr, es, tr) or English/Turkish.
 */
export function resolveTranslation(langMeta) {
  if (langMeta && VERIFIED_DICTIONARIES[langMeta.code]) {
    return {
      translations: VERIFIED_DICTIONARIES[langMeta.code],
      isExactTranslation: true,
      resolvedFromCode: langMeta.code,
    };
  }

  const fallbackCode = langMeta?.fallbackCode;
  if (fallbackCode && VERIFIED_DICTIONARIES[fallbackCode]) {
    return {
      translations: VERIFIED_DICTIONARIES[fallbackCode],
      isExactTranslation: false,
      resolvedFromCode: fallbackCode,
    };
  }

  return {
    translations: VERIFIED_DICTIONARIES.en,
    isExactTranslation: false,
    resolvedFromCode: 'en',
  };
}

/**
 * Async hook for future Google Cloud Translation API / backend integration.
 */
export async function translateWithProvider(targetCode) {
  if (typeof externalTranslationProvider !== 'function') {
    return null;
  }
  try {
    return await externalTranslationProvider(targetCode, VERIFIED_DICTIONARIES.en);
  } catch {
    return null;
  }
}
