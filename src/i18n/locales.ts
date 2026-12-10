export interface Locale {
  code: string;
  name: string;
  og: string;
  dir: 'ltr' | 'rtl';
}

// Default locale: en (no URL prefix). Others use /<code>/.
export const locales: Locale[] = [
  { code: 'en', name: 'English', og: 'en_US', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', og: 'hi_IN', dir: 'ltr' },
  { code: 'es', name: 'Español', og: 'es_ES', dir: 'ltr' },
  { code: 'ru', name: 'Русский', og: 'ru_RU', dir: 'ltr' },
  { code: 'fr', name: 'Français', og: 'fr_FR', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', og: 'de_DE', dir: 'ltr' },
  { code: 'it', name: 'Italiano', og: 'it_IT', dir: 'ltr' },
  { code: 'pt', name: 'Português', og: 'pt_BR', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা', og: 'bn_BD', dir: 'ltr' },
  { code: 'ja', name: '日本語', og: 'ja_JP', dir: 'ltr' },
  { code: 'ko', name: '한국어', og: 'ko_KR', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', og: 'ms_MY', dir: 'ltr' },
  { code: 'pl', name: 'Polski', og: 'pl_PL', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', og: 'id_ID', dir: 'ltr' },
  { code: 'ar', name: 'العربية', og: 'ar_AR', dir: 'rtl' },
  { code: 'bg', name: 'Български', og: 'bg_BG', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', og: 'tr_TR', dir: 'ltr' },
  { code: 'sv', name: 'Svenska', og: 'sv_SE', dir: 'ltr' },
];

export const localeCodes = locales.map((l) => l.code);
export const getLocale = (code: string) => locales.find((l) => l.code === code)!;
