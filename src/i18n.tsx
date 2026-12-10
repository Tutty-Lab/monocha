import { createContext, useContext } from 'react';

/** German lives at the site root, English under /en/, Vietnamese under /vi/. */
export type Lang = 'de' | 'en' | 'vi';
export const langs: Lang[] = ['de', 'en', 'vi'];
export const langNames: Record<Lang, string> = { de: 'Deutsch', en: 'English', vi: 'Tiếng Việt' };
export const ogLocales: Record<Lang, string> = { de: 'de_DE', en: 'en_US', vi: 'vi_VN' };

/** Legal pages exist in German only; links to them never get a language prefix. */
const germanOnly = ['/impressum/', '/datenschutz/'];
export const isGermanOnly = (base: string) => germanOnly.some(path => base.startsWith(path));

/** '/en/matcha/' → { lang: 'en', base: '/matcha/' }; German paths have no prefix. */
export function splitPath(path: string): { lang: Lang; base: string } {
  const match = path.match(/^\/(en|vi)(\/.*)?$/);
  if (!match) return { lang: 'de', base: path };
  return { lang: match[1] as Lang, base: match[2] || '/' };
}

/** The address of a base path ('/matcha/', '/speisekarte/#sushi') in a language. */
export function localize(lang: Lang, base: string) {
  return lang === 'de' || isGermanOnly(base) ? base : `/${lang}${base}`;
}

export const LangContext = createContext<Lang>('de');
export const useLang = () => useContext(LangContext);
/** Returns a function that turns a base path into the current language's address. */
export function useLink() {
  const lang = useLang();
  return (base: string) => localize(lang, base);
}

/** Menu prices are written the German way ("4,00 / 5,00 €"); English puts the sign first ("€4.00 / €5.00"). */
export const formatPrice = (lang: Lang, price: string) => lang === 'en' ? price.replace(/\s*€/g, '').replace(/(\d+),(\d{2})/g, '€$1.$2') : price;
