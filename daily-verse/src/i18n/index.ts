import { getLocales } from 'expo-localization';
import { en } from './en';

type TranslationRecord = Record<string, string | Record<string, any>>;

const translations: Record<string, TranslationRecord> = {
  en,
};

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return acc[part];
    }
    return path;
  }, obj);
}

export function t(path: string, params?: Record<string, string>): string {
  const locale = getLocales()[0]?.languageCode || 'en';
  const lang = translations[locale] || translations.en;
  let value = getNestedValue(lang, path);

  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      value = value.replace(`{{${key}}}`, val);
    });
  }

  return value;
}

export function getCurrentLanguage(): string {
  return getLocales()[0]?.languageCode || 'en';
}

export function getAvailableLanguages(): { code: string; name: string }[] {
  return [
    { code: 'en', name: 'English' },
  ];
}
