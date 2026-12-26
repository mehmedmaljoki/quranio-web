// Everything that can change without touching a page. Texts live in src/copy/<language>.json.

/** The site's address, without a slash at the end. A GitHub address with a path works too
 * (https://<user>.github.io/quranio-web): paths, canonical links and the sitemap follow it. */
export const SITE_URL = 'https://quranio.app';

export const APP = {
  name: 'Quranio',
  developer: 'Mehmed Maljoki',
  appStoreId: '6779358433',
  appStoreUrl: 'https://apps.apple.com/app/id6779358433',
  /** Per language, so the store page opens in the visitor's language. */
  appStoreUrlFor: {
    de: 'https://apps.apple.com/at/app/quranio-koran-hifz-mushaf/id6779358433',
  } as Record<string, string>,
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=ai.ijaza.app',
  /** The app's own privacy policy. It stays where the app expects it. */
  privacyUrl: 'https://mehmedmaljoki.github.io/hifz-legal/privacy.html',
} as const;

export const SOCIAL = [
  { name: 'Instagram', url: 'https://www.instagram.com/quranioapp' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@quranioapp' },
  { name: 'YouTube', url: 'https://www.youtube.com/@quranioapp' },
] as const;

/** Shown in the footer and the legal pages. null: the pages show a marked placeholder. */
export const CONTACT_EMAIL: string | null = 'quranio.app@gmail.com';

/** Legal notice (Austria: ECG § 5, MedienG §§ 24, 25). null: a marked placeholder. */
export const PUBLISHER: { name: string | null; address: string | null } = {
  name: 'Mehmed Maljoki',
  address: null,
};

/** GoatCounter's site code (https://<code>.goatcounter.com). null: no statistics, no script,
 * no request, and the privacy page does not mention it. */
export const GOATCOUNTER_CODE: string | null = null;

/** Address the sign-up form is sent to. null: the form is not on the page. */
export const SIGNUP_ACTION: string | null = null;
/** Who sends the messages, as named on the privacy page. Needed once SIGNUP_ACTION is set. */
export const SIGNUP_SERVICE: string | null = null;
