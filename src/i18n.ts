import { SITE_URL } from './config';
import en from './copy/en.json';

export type Copy = typeof en;

export interface Language {
  code: string;
  label: string;
  dir: 'ltr' | 'rtl';
  /** Only published languages get pages, language links, hreflang and sitemap entries. */
  published: boolean;
  /** Address parts of the legal pages. */
  imprint: string;
  privacy: string;
  /** The app's privacy policy. The stores and the app link to it: never change a published one. */
  app: string;
}

/** English lives at the root, every other language under its code. To add one: its
 * src/copy/<code>.json, its legal texts in src/legal/, then published: true. */
export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English', dir: 'ltr', published: true, imprint: 'imprint', privacy: 'privacy', app: 'app-privacy' },
  { code: 'de', label: 'Deutsch', dir: 'ltr', published: true, imprint: 'impressum', privacy: 'datenschutz', app: 'app-datenschutz' },
  { code: 'bs', label: 'Bosanski', dir: 'ltr', published: true, imprint: 'impressum', privacy: 'privatnost', app: 'app-privatnost' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr', published: true, imprint: 'kunye', privacy: 'gizlilik', app: 'uygulama-gizliligi' },
  { code: 'ms', label: 'Bahasa Melayu', dir: 'ltr', published: false, imprint: 'imprint', privacy: 'privasi', app: 'app-privasi' },
  { code: 'ar', label: 'العربية', dir: 'rtl', published: true, imprint: 'imprint', privacy: 'privacy', app: 'app-privacy' },
];

/** `PREVIEW_ALL=1 npm run build` also builds the unpublished languages, to look at them. */
const previewAll = process.env.PREVIEW_ALL === '1';
export const SHOWN = LANGUAGES.filter((l) => l.published || previewAll);

const files = import.meta.glob<Partial<Copy>>('./copy/*.json', { eager: true, import: 'default' });

/** A language's texts; what is missing falls back to English. */
export function copyFor(code: string): Copy {
  return merge(en, files[`./copy/${code}.json`] ?? {}) as Copy;
}

function merge(base: unknown, over: unknown): unknown {
  if (over === undefined) return base;
  if (isObject(base) && isObject(over)) {
    return Object.fromEntries(
      Object.keys(base).map((k) => [k, merge(base[k], (over as Record<string, unknown>)[k])]),
    );
  }
  return over;
}
const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const base = new URL(SITE_URL).pathname.replace(/\/$/, '');

export type PageKind = 'home' | 'imprint' | 'privacy' | 'app';

/** Path below the site's address, without slashes around it. */
export function slugFor(lang: Language, page: PageKind): string {
  return [lang.code === 'en' ? '' : lang.code, page === 'home' ? '' : lang[page]]
    .filter(Boolean)
    .join('/');
}
export function hrefFor(lang: Language, page: PageKind = 'home'): string {
  const slug = slugFor(lang, page);
  return `${base}/${slug ? `${slug}/` : ''}`;
}
export const absolute = (path: string) => new URL(path, SITE_URL).href;
/** A file from public/. */
export const asset = (path: string) => `${base}/${path}`;
