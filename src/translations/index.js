import tr from './tr.js';
import en from './en.js';
import ar from './ar.js';
import de from './de.js';
import fr from './fr.js';
import ru from './ru.js';
import ur from './ur.js';
import es from './es.js';

export const DEFAULT_LANGUAGE = 'tr';

export const LANGUAGES = [
  {
    code: 'tr',
    shortCode: 'TR',
    nativeName: 'Türkçe',
    dir: 'ltr',
    translations: tr,
  },
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    dir: 'ltr',
    translations: en,
  },
  {
    code: 'ar',
    shortCode: 'AR',
    nativeName: 'العربية',
    dir: 'rtl',
    translations: ar,
  },
  {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    dir: 'ltr',
    translations: de,
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    dir: 'ltr',
    translations: fr,
  },
  {
    code: 'ru',
    shortCode: 'RU',
    nativeName: 'Русский',
    dir: 'ltr',
    translations: ru,
  },
  {
    code: 'ur',
    shortCode: 'UR',
    nativeName: 'اردو',
    dir: 'rtl',
    translations: ur,
  },
  {
    code: 'es',
    shortCode: 'ES',
    nativeName: 'Español',
    dir: 'ltr',
    translations: es,
  },
];

export const LANGUAGE_MAP = LANGUAGES.reduce((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {});
