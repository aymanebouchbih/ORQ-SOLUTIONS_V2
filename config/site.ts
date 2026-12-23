export const routes = {
  fr: { home: '', expertise: 'expertises', about: 'a-propos', contact: 'contact', legal: 'mentions-legales', privacy: 'confidentialite' },
  en: { home: '', expertise: 'expertise', about: 'about', contact: 'contact', legal: 'legal-notice', privacy: 'privacy' },
} as const;
export type Locale = keyof typeof routes;
export type Page = keyof typeof routes.fr;
export const locales = Object.keys(routes) as Locale[];
export const pages = Object.keys(routes.fr) as Page[];
export const email = 'office@orqsolutions.com';
export const siteUrl = new URL(process.env.SITE_URL || 'https://orqsolutions.com');
export const isPublic = process.env.SITE_PUBLIC === 'true';
export const url = (locale: Locale, page: Page = 'home') => '/' + [locale, routes[locale][page]].filter(Boolean).join('/') + '/';
export const isLocale = (value: string): value is Locale => Object.hasOwn(routes, value);
export const getPage = (locale: Locale, parts: string[] = []) => pages.find(page => routes[locale][page] === parts.join('/'));
export const alternate = (locale: Locale): Locale => locale === 'fr' ? 'en' : 'fr';
export const categoryValues=['ai','software','transformation','data','other'] as const;
