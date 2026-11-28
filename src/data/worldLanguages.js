/**
 * Deduplicated worldwide language catalog covering Turkey, Iran, Middle East,
 * Europe, UK/US communities, Morocco/North Africa, Asia, Africa, and international
 * standards. Each entry appears once unless a distinct regional script or variant
 * requires a separate selection.
 */
export const WORLD_LANGUAGES = [
  // A. Turkey & Regional
  { code: 'tr', shortCode: 'TR', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr', region: 'Turkey & Regional' },
  { code: 'ku', shortCode: 'KU', name: 'Kurdish (Kurmanji)', nativeName: 'Kurmancî', flag: '🇹🇷', dir: 'ltr', region: 'Turkey & Regional' },
  { code: 'ckb', shortCode: 'CKB', name: 'Kurdish (Sorani)', nativeName: 'سۆرانی / کوردی', flag: '🇮🇶', dir: 'rtl', region: 'Turkey & Middle East' },
  { code: 'zza', shortCode: 'ZZA', name: 'Zazaki', nativeName: 'Zazakî', flag: '🇹🇷', dir: 'ltr', region: 'Turkey & Regional', fallbackCode: 'tr' },
  { code: 'ar', shortCode: 'AR', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl', region: 'Middle East & North Africa' },
  { code: 'hy', shortCode: 'HY', name: 'Armenian', nativeName: 'Հայերեն', flag: '🇦🇲', dir: 'ltr', region: 'Turkey & Regional', fallbackCode: 'en' },
  { code: 'el', shortCode: 'EL', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷', dir: 'ltr', region: 'Europe & Regional', fallbackCode: 'en' },
  { code: 'az', shortCode: 'AZ', name: 'Azerbaijani (Latin)', nativeName: 'Azərbaycanca', flag: '🇦🇿', dir: 'ltr', region: 'Turkey & Caucasus' },
  { code: 'ka', shortCode: 'KA', name: 'Georgian', nativeName: 'ქართული', flag: '🇬🇪', dir: 'ltr', region: 'Turkey & Caucasus', fallbackCode: 'en' },

  // B. Iran & Middle East
  { code: 'fa', shortCode: 'FA', name: 'Persian / Farsi', nativeName: 'فارسی', flag: '🇮🇷', dir: 'rtl', region: 'Iran & Middle East' },
  { code: 'azb', shortCode: 'AZB', name: 'Azerbaijani (South / Arabic Script)', nativeName: 'آذربایجانی', flag: '🇮🇷', dir: 'rtl', region: 'Iran & Middle East', fallbackCode: 'fa' },
  { code: 'lrc', shortCode: 'LRC', name: 'Luri', nativeName: 'لری', flag: '🇮🇷', dir: 'rtl', region: 'Iran & Middle East', fallbackCode: 'fa' },
  { code: 'glk', shortCode: 'GLK', name: 'Gilaki', nativeName: 'گیلکی', flag: '🇮🇷', dir: 'rtl', region: 'Iran & Middle East', fallbackCode: 'fa' },
  { code: 'mzn', shortCode: 'MZN', name: 'Mazanderani', nativeName: 'مازندرانی', flag: '🇮🇷', dir: 'rtl', region: 'Iran & Middle East', fallbackCode: 'fa' },
  { code: 'he', shortCode: 'HE', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱', dir: 'rtl', region: 'Middle East' },
  { code: 'ps', shortCode: 'PS', name: 'Pashto', nativeName: 'پښتو', flag: '🇦🇫', dir: 'rtl', region: 'Middle East & Asia' },
  { code: 'prs', shortCode: 'PRS', name: 'Dari', nativeName: 'دری', flag: '🇦🇫', dir: 'rtl', region: 'Middle East & Asia', fallbackCode: 'fa' },

  // C. European Languages
  { code: 'en', shortCode: 'EN', name: 'English', nativeName: 'English', flag: '🇬🇧', dir: 'ltr', region: 'Europe, UK & USA' },
  { code: 'fr', shortCode: 'FR', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr', region: 'Europe & North Africa' },
  { code: 'de', shortCode: 'DE', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr', region: 'Europe' },
  { code: 'es', shortCode: 'ES', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr', region: 'Europe & Americas' },
  { code: 'pt', shortCode: 'PT', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹', dir: 'ltr', region: 'Europe' },
  { code: 'it', shortCode: 'IT', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr', region: 'Europe' },
  { code: 'nl', shortCode: 'NL', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱', dir: 'ltr', region: 'Europe' },
  { code: 'sv', shortCode: 'SV', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'no', shortCode: 'NO', name: 'Norwegian', nativeName: 'Norsk', flag: '🇳🇴', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'da', shortCode: 'DA', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'fi', shortCode: 'FI', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'is', shortCode: 'IS', name: 'Icelandic', nativeName: 'Íslenska', flag: '🇮🇸', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'pl', shortCode: 'PL', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱', dir: 'ltr', region: 'Europe & UK/US' },
  { code: 'uk', shortCode: 'UK', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦', dir: 'ltr', region: 'Europe', fallbackCode: 'ru' },
  { code: 'ru', shortCode: 'RU', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr', region: 'Europe & Eurasia' },
  { code: 'be', shortCode: 'BE', name: 'Belarusian', nativeName: 'Беларуская', flag: '🇧🇾', dir: 'ltr', region: 'Europe', fallbackCode: 'ru' },
  { code: 'cs', shortCode: 'CS', name: 'Czech', nativeName: 'Čeština', flag: '🇨🇿', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'sk', shortCode: 'SK', name: 'Slovak', nativeName: 'Slovenčina', flag: '🇸🇰', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'hu', shortCode: 'HU', name: 'Hungarian', nativeName: 'Magyar', flag: '🇭🇺', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'ro', shortCode: 'RO', name: 'Romanian', nativeName: 'Română', flag: '🇷🇴', dir: 'ltr', region: 'Europe & UK/US', fallbackCode: 'en' },
  { code: 'bg', shortCode: 'BG', name: 'Bulgarian', nativeName: 'Български', flag: '🇧🇬', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'sr', shortCode: 'SR', name: 'Serbian', nativeName: 'Српски', flag: '🇷🇸', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'hr', shortCode: 'HR', name: 'Croatian', nativeName: 'Hrvatski', flag: '🇭🇷', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'bs', shortCode: 'BS', name: 'Bosnian', nativeName: 'Bosanski', flag: '🇧🇦', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'sl', shortCode: 'SL', name: 'Slovenian', nativeName: 'Slovenščina', flag: '🇸🇮', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'sq', shortCode: 'SQ', name: 'Albanian', nativeName: 'Shqip', flag: '🇦🇱', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'lt', shortCode: 'LT', name: 'Lithuanian', nativeName: 'Lietuvių', flag: '🇱🇹', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'lv', shortCode: 'LV', name: 'Latvian', nativeName: 'Latviešu', flag: '🇱🇻', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'et', shortCode: 'ET', name: 'Estonian', nativeName: 'Eesti', flag: '🇪🇪', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'ga', shortCode: 'GA', name: 'Irish', nativeName: 'Gaeilge', flag: '🇮🇪', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'cy', shortCode: 'CY', name: 'Welsh', nativeName: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'gd', shortCode: 'GD', name: 'Scottish Gaelic', nativeName: 'Gàidhlig', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'lb', shortCode: 'LB', name: 'Luxembourgish', nativeName: 'Lëtzebuergesch', flag: '🇱🇺', dir: 'ltr', region: 'Europe', fallbackCode: 'fr' },
  { code: 'mt', shortCode: 'MT', name: 'Maltese', nativeName: 'Malti', flag: '🇲🇹', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'ca', shortCode: 'CA', name: 'Catalan', nativeName: 'Català', flag: '🇪🇸', dir: 'ltr', region: 'Europe', fallbackCode: 'es' },
  { code: 'eu', shortCode: 'EU', name: 'Basque', nativeName: 'Euskara', flag: '🇪🇸', dir: 'ltr', region: 'Europe', fallbackCode: 'es' },
  { code: 'gl', shortCode: 'GL', name: 'Galician', nativeName: 'Galego', flag: '🇪🇸', dir: 'ltr', region: 'Europe', fallbackCode: 'es' },
  { code: 'mk', shortCode: 'MK', name: 'Macedonian', nativeName: 'Македонски', flag: '🇲🇰', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },
  { code: 'cnr', shortCode: 'CNR', name: 'Montenegrin', nativeName: 'Crnogorski', flag: '🇲🇪', dir: 'ltr', region: 'Europe', fallbackCode: 'en' },

  // D. UK & US Community Languages
  { code: 'ur', shortCode: 'UR', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', dir: 'rtl', region: 'UK, US & South Asia' },
  { code: 'pa', shortCode: 'PA', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & South Asia', fallbackCode: 'en' },
  { code: 'bn', shortCode: 'BN', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩', dir: 'ltr', region: 'UK, US & Asia', fallbackCode: 'en' },
  { code: 'gu', shortCode: 'GU', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & Asia', fallbackCode: 'en' },
  { code: 'hi', shortCode: 'HI', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & Asia' },
  { code: 'ta', shortCode: 'TA', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & Asia', fallbackCode: 'en' },
  { code: 'te', shortCode: 'TE', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & Asia', fallbackCode: 'en' },
  { code: 'ml', shortCode: 'ML', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', dir: 'ltr', region: 'UK, US & Asia', fallbackCode: 'en' },
  { code: 'zh-CN', shortCode: 'ZH', name: 'Mandarin Chinese (Simplified)', nativeName: '简体中文', flag: '🇨🇳', dir: 'ltr', region: 'Asia & Global' },
  { code: 'zh-TW', shortCode: 'ZHT', name: 'Traditional Chinese', nativeName: '繁體中文', flag: '🇹🇼', dir: 'ltr', region: 'Asia & Global', fallbackCode: 'zh-CN' },
  { code: 'yue', shortCode: 'YUE', name: 'Cantonese', nativeName: '粵語', flag: '🇭🇰', dir: 'ltr', region: 'Asia & UK/US', fallbackCode: 'zh-CN' },
  { code: 'ja', shortCode: 'JA', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr', region: 'Asia & Global' },
  { code: 'ko', shortCode: 'KO', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr', region: 'Asia & Global' },
  { code: 'tl', shortCode: 'TL', name: 'Filipino / Tagalog', nativeName: 'Filipino / Tagalog', flag: '🇵🇭', dir: 'ltr', region: 'Asia & US', fallbackCode: 'en' },
  { code: 'vi', shortCode: 'VI', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr', region: 'Asia & US', fallbackCode: 'en' },
  { code: 'th', shortCode: 'TH', name: 'Thai', nativeName: 'ภาษาไทย', flag: '🇹🇭', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'ht', shortCode: 'HT', name: 'Haitian Creole', nativeName: 'Kreyòl Ayisyen', flag: '🇭🇹', dir: 'ltr', region: 'US & Caribbean', fallbackCode: 'fr' },
  { code: 'so', shortCode: 'SO', name: 'Somali', nativeName: 'Soomaali', flag: '🇸🇴', dir: 'ltr', region: 'Africa & UK/US', fallbackCode: 'en' },

  // E. Moroccan & North African Languages
  { code: 'ary', shortCode: 'ARY', name: 'Moroccan Arabic (Darija)', nativeName: 'الدارجة المغربية', flag: '🇲🇦', dir: 'rtl', region: 'Morocco & North Africa', fallbackCode: 'ar' },
  { code: 'zgh', shortCode: 'ZGH', name: 'Amazigh / Tamazight', nativeName: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', flag: '🇲🇦', dir: 'ltr', region: 'Morocco & North Africa', fallbackCode: 'fr' },
  { code: 'rif', shortCode: 'RIF', name: 'Tarifit', nativeName: 'Tarifit', flag: '🇲🇦', dir: 'ltr', region: 'Morocco & North Africa', fallbackCode: 'fr' },
  { code: 'shi', shortCode: 'SHI', name: 'Tashelhit', nativeName: 'ⵜⴰⵛⵍⵃⵉⵜ', flag: '🇲🇦', dir: 'ltr', region: 'Morocco & North Africa', fallbackCode: 'fr' },
  { code: 'mey', shortCode: 'MEY', name: 'Hassaniya Arabic', nativeName: 'حسانية', flag: '🇲🇷', dir: 'rtl', region: 'North Africa', fallbackCode: 'ar' },

  // F. Asian Languages
  { code: 'id', shortCode: 'ID', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr', region: 'Asia' },
  { code: 'ms', shortCode: 'MS', name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr', region: 'Asia', fallbackCode: 'id' },
  { code: 'ne', shortCode: 'NE', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵', dir: 'ltr', region: 'Asia', fallbackCode: 'hi' },
  { code: 'si', shortCode: 'SI', name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'my', shortCode: 'MY', name: 'Burmese', nativeName: 'မြန်မာဘာသာ', flag: '🇲🇲', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'km', shortCode: 'KM', name: 'Khmer', nativeName: 'ភាសាខ្មែរ', flag: '🇰🇭', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'lo', shortCode: 'LO', name: 'Lao', nativeName: 'ລາວ', flag: '🇱🇦', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'mn', shortCode: 'MN', name: 'Mongolian', nativeName: 'Монгол', flag: '🇲🇳', dir: 'ltr', region: 'Asia', fallbackCode: 'en' },
  { code: 'uz', shortCode: 'UZ', name: 'Uzbek', nativeName: 'Oʻzbekcha', flag: '🇺🇿', dir: 'ltr', region: 'Asia & Eurasia', fallbackCode: 'tr' },
  { code: 'kk', shortCode: 'KK', name: 'Kazakh', nativeName: 'Қазақша', flag: '🇰🇿', dir: 'ltr', region: 'Asia & Eurasia', fallbackCode: 'ru' },
  { code: 'ky', shortCode: 'KY', name: 'Kyrgyz', nativeName: 'Кыргызча', flag: '🇰🇬', dir: 'ltr', region: 'Asia & Eurasia', fallbackCode: 'ru' },
  { code: 'tg', shortCode: 'TG', name: 'Tajik', nativeName: 'Тоҷикӣ', flag: '🇹🇯', dir: 'ltr', region: 'Asia & Eurasia', fallbackCode: 'fa' },
  { code: 'tk', shortCode: 'TK', name: 'Turkmen', nativeName: 'Türkmençe', flag: '🇹🇲', dir: 'ltr', region: 'Asia & Eurasia', fallbackCode: 'tr' },
  { code: 'dv', shortCode: 'DV', name: 'Dhivehi', nativeName: 'ދިވެހި', flag: '🇲🇻', dir: 'rtl', region: 'Asia', fallbackCode: 'en' },
  { code: 'jv', shortCode: 'JV', name: 'Javanese', nativeName: 'Basa Jawa', flag: '🇮🇩', dir: 'ltr', region: 'Asia', fallbackCode: 'id' },
  { code: 'su', shortCode: 'SU', name: 'Sundanese', nativeName: 'Basa Sunda', flag: '🇮🇩', dir: 'ltr', region: 'Asia', fallbackCode: 'id' },

  // G. African Languages
  { code: 'sw', shortCode: 'SW', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'ha', shortCode: 'HA', name: 'Hausa', nativeName: 'Hausa', flag: '🇳🇬', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'yo', shortCode: 'YO', name: 'Yoruba', nativeName: 'Èdè Yorùbá', flag: '🇳🇬', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'ig', shortCode: 'IG', name: 'Igbo', nativeName: 'Asụsụ Igbo', flag: '🇳🇬', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'am', shortCode: 'AM', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'om', shortCode: 'OM', name: 'Oromo', nativeName: 'Afaan Oromoo', flag: '🇪🇹', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'ti', shortCode: 'TI', name: 'Tigrinya', nativeName: 'ትግርኛ', flag: '🇪🇷', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'af', shortCode: 'AF', name: 'Afrikaans', nativeName: 'Afrikaans', flag: '🇿🇦', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'zu', shortCode: 'ZU', name: 'Zulu', nativeName: 'isiZulu', flag: '🇿🇦', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'xh', shortCode: 'XH', name: 'Xhosa', nativeName: 'isiXhosa', flag: '🇿🇦', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'sn', shortCode: 'SN', name: 'Shona', nativeName: 'chiShona', flag: '🇿🇼', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'rw', shortCode: 'RW', name: 'Kinyarwanda', nativeName: 'Kinyarwanda', flag: '🇷🇼', dir: 'ltr', region: 'Africa', fallbackCode: 'en' },
  { code: 'wo', shortCode: 'WO', name: 'Wolof', nativeName: 'Wolof', flag: '🇸🇳', dir: 'ltr', region: 'Africa', fallbackCode: 'fr' },
  { code: 'ln', shortCode: 'LN', name: 'Lingala', nativeName: 'Lingala', flag: '🇨🇩', dir: 'ltr', region: 'Africa', fallbackCode: 'fr' },
  { code: 'mg', shortCode: 'MG', name: 'Malagasy', nativeName: 'Malagasy', flag: '🇲🇬', dir: 'ltr', region: 'Africa', fallbackCode: 'fr' },

  // H. Additional International Languages
  { code: 'pt-BR', shortCode: 'PT-BR', name: 'Brazilian Portuguese', nativeName: 'Português (Brasil)', flag: '🇧🇷', dir: 'ltr', region: 'Americas', fallbackCode: 'pt' },
  { code: 'la', shortCode: 'LA', name: 'Latin', nativeName: 'Latina', flag: '🏛️', dir: 'ltr', region: 'International', fallbackCode: 'en' },
  { code: 'eo', shortCode: 'EO', name: 'Esperanto', nativeName: 'Esperanto', flag: '🌍', dir: 'ltr', region: 'International', fallbackCode: 'en' },
  { code: 'ase', shortCode: 'ASL', name: 'American Sign Language (ASL)', nativeName: 'ASL', flag: '🤟', dir: 'ltr', region: 'International', fallbackCode: 'en' },
  { code: 'ils', shortCode: 'ISL', name: 'International Sign', nativeName: 'International Sign', flag: '👐', dir: 'ltr', region: 'International', fallbackCode: 'en' },
];

export const WORLD_LANGUAGE_MAP = WORLD_LANGUAGES.reduce((acc, lang) => {
  acc[lang.code] = lang;
  return acc;
}, {});

export const SORTED_WORLD_LANGUAGES = [...WORLD_LANGUAGES].sort((a, b) =>
  a.name.localeCompare(b.name, 'en')
);
