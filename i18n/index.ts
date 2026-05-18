import en, { Messages } from './locales/en';
import de from './locales/de';
import es from './locales/es';
import fr from './locales/fr';
import ru from './locales/ru';
import ar from './locales/ar';
import uk from './locales/uk';

export type Locale = 'en' | 'de' | 'es' | 'fr' | 'ru' | 'ar' | 'uk';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'de', 'es', 'fr', 'ru', 'ar', 'uk'];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  ru: 'Русский',
  ar: 'العربية',
  uk: 'Українська',
};

export const RTL_LOCALES: Locale[] = ['ar'];

const messages: Record<Locale, Messages> = { en, de, es, fr, ru, ar, uk };

export type MessageKey = keyof Messages;

export function format(
  template: string,
  params?: Record<string, string | number>,
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => {
    const v = params[k];
    return v === undefined || v === null ? `{${k}}` : String(v);
  });
}

export function createT(locale: Locale) {
  const dict = messages[locale] || messages.en;
  return function t(
    key: MessageKey,
    params?: Record<string, string | number>,
  ): string {
    const template = dict[key] ?? messages.en[key] ?? String(key);
    return format(template, params);
  };
}

export type T = ReturnType<typeof createT>;

export function detectDeviceLocale(): Locale {
  try {
    const Localization = require('expo-localization');
    const fn = Localization?.getLocales;
    if (typeof fn === 'function') {
      const list = fn();
      if (Array.isArray(list) && list.length > 0) {
        for (const entry of list) {
          const code = (entry?.languageCode || '').toLowerCase();
          if (SUPPORTED_LOCALES.includes(code as Locale)) {
            return code as Locale;
          }
        }
      }
    }
    const tag = Localization?.locale || Localization?.getLocales?.()?.[0]?.languageTag;
    if (typeof tag === 'string') {
      const code = tag.toLowerCase().split(/[-_]/)[0];
      if (SUPPORTED_LOCALES.includes(code as Locale)) return code as Locale;
    }
  } catch {}
  return 'en';
}

export function resolveLocale(stored: Locale | null): Locale {
  if (stored && SUPPORTED_LOCALES.includes(stored)) return stored;
  return detectDeviceLocale();
}

export function isRTL(locale: Locale): boolean {
  return RTL_LOCALES.includes(locale);
}
