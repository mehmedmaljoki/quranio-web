# quranio-web

Landing page of the Quran app Quranio. Static, built with [Astro](https://astro.build), no cookies, no requests to other hosts.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # same texts in every language, the verse letter for letter
npm run build     # writes dist/
```

## Where things are

| What | Where |
| --- | --- |
| Texts | `src/copy/<language>.json`, one file per language |
| Legal notice, privacy | `src/legal/<page>.<language>.md` |
| Address of the site, contact, store links, donation link, statistics, sign-up | `src/config.ts` |
| Colours, type, radii | top of `src/styles/global.css` |
| Sections, in order | `src/components/Home.astro` |
| Screenshots | `src/assets/shots/<language>/`, converted to AVIF and WebP by the build |
| Icons and share pictures | `scripts/make-images.mjs` draws them from `public/icon.svg` and the claim; needs `playwright-core` and Chrome |

## Before the site goes online

1. `src/config.ts`: `PUBLISHER.town`, town and country only, never a private street address. Until then the legal pages show marked placeholders and the publish workflow stops.
2. `SITE_URL`: the real address. `https://<user>.github.io/<repository>` works too; paths, canonical links and the sitemap follow it.
3. The screenshots and the store titles in the footer (`footer.official`) are those of app version 6.0.0, so publish once it is in both stores, and compare the titles.
4. Settings > Pages: source "GitHub Actions", then the custom domain and "Enforce HTTPS". Then Actions > Publish > Run workflow.

## Files the app reads

The app gets these from this site, so their addresses must never change once an app version uses them:

| File | What for |
| --- | --- |
| `/app-privacy/`, `/de/app-datenschutz/`, `/bs/app-privatnost/`, `/tr/uygulama-gizliligi/`, `/ar/app-privacy/` | privacy policy of the app, linked from the app and both stores (`src/legal/app.<language>.md`) |
| `/app-version.json` | notice about a new version. After every release set `latest` once both stores show it. `minimum` forces an update, so only for a broken version |
| `/search-index/*.db` | prepared search per translation. A new index version adds files; the old ones stay |
| `/mutun/<tuhfa\|jazariyya\|shatibiyya>/NNN.mp3` | recitations of the Mutūn by Ayman Suwayd (used with permission), about 200 MB. The app cuts verses out of them by the millisecond: never re-encode or replace a file, a new recording gets a new folder. GitHub Pages allows 1 GB per site and about 100 GB of traffic a month |

## Statistics (off)

`DONATE` in `src/config.ts` (address and name of the service) switches on the donate button and its paragraph on the privacy page. Without it the section `#support` shows the purchase in the app and the ways without money.

`GOATCOUNTER_CODE` in `src/config.ts` switches on [GoatCounter](https://www.goatcounter.com) (no cookies) and its paragraph on the privacy page. Clicks are counted as `<store>-<place>-<source>`, for example `google-play-hero-instagram`. The source comes from the link: `?utm_source=instagram`, `tiktok` or `youtube`.

## Email sign-up (off)

`SIGNUP_ACTION` (the form address of the service) and `SIGNUP_SERVICE` (its name) switch on the form and its privacy paragraph. The service must confirm addresses by email (double opt-in) and put an unsubscribe link in every message.

## Add a language

1. `src/copy/<code>.json`, translated from `en.json`. While you work, missing texts appear in English; `npm run check` lists them.
2. `src/legal/imprint.<code>.md` and `privacy.<code>.md`; without them the English text shows.
3. `src/assets/shots/<code>/`; without them the English pictures show.
4. `published: true` in `src/i18n.ts`, and the language in `astro.config.mjs` for the sitemap.

`PREVIEW_ALL=1 npm run build` also builds unpublished languages. Arabic runs from right to left and has its own font, Noto Naskh Arabic.

## Links that open the app

`public/.well-known/` is prepared for `/open/*`. Replace `APPLE_TEAM_ID` and `PLAY_APP_SIGNING_SHA256_FINGERPRINT` (Play Console > App integrity > App signing key). They work only once an app version declares this domain. After publishing, check the content type of `apple-app-site-association`: Apple asks for `application/json`.

## Credits

Fraunces, Inter and Amiri Quran: SIL Open Font License 1.1. Verse 54:17: Saheeh International (English), Frank Bubenheim and Nadeem Elyas (German). The store badges are Apple's and Google's official files, unchanged apart from the trimmed empty margin of Google's. App icon, screenshots and texts: all rights reserved.
