// Small helpers of the page. Nothing is stored in the browser and nothing is sent, except the
// anonymous counts to GoatCounter once src/config.ts names a site code.

declare global {
  interface Window {
    goatcounter?: { count?: (event: { path: string; title: string; event: true }) => void };
  }
}

// "This page is also available in …", only for visitors whose browser prefers that language.
const hint = document.querySelector<HTMLElement>('[data-language-hint]');
if (hint) {
  const here = document.documentElement.lang;
  const first = navigator.languages.map((l) => l.slice(0, 2)).find((l) => l === here || l === hint.dataset.languageHint);
  hint.hidden = first !== hint.dataset.languageHint;
  addEventListener('scroll', () => (hint.hidden = true), { once: true, passive: true });
}

const statistics = document.querySelector('script[data-goatcounter]') !== null;
const query = new URLSearchParams(location.search);
const source = (query.get('utm_source') ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);

if (statistics) {
  // The source of a visit travels with a change of language; it is not stored.
  if (source) {
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-keep-source]')) a.search = location.search;
  }
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-store-link]')) {
    const store = a.dataset.storeLink!;
    // Google Play shows installs per source by itself when the link carries it.
    if (source && store === 'google-play') {
      const url = new URL(a.href);
      url.searchParams.set('referrer', `utm_source=${source}&utm_medium=website`);
      a.href = url.href;
    }
    a.addEventListener('click', () => {
      const name = [store, a.dataset.place, source || 'direct'].join('-');
      window.goatcounter?.count?.({ path: name, title: name, event: true });
    });
  }
}

// The heart fills while its section passes. Without this script it is simply full.
const stage = document.querySelector<HTMLElement>('[data-heart]');
if (stage && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const tiles = [...stage.querySelectorAll<SVGElement>('[data-juz]')].sort((a, b) => Number(b.dataset.juz) - Number(a.dataset.juz));
  stage.classList.add('moving');
  let asked = false;
  const draw = () => {
    asked = false;
    const box = stage.getBoundingClientRect();
    const way = box.height - innerHeight;
    // From a little before the section stands still to a little before it leaves.
    const share = Math.min(1, Math.max(0, (innerHeight * 0.35 - box.top) / (way + innerHeight * 0.2)));
    const full = Math.round(share * tiles.length);
    tiles.forEach((tile, i) => tile.classList.toggle('on', i < full));
  };
  const ask = () => {
    if (!asked) requestAnimationFrame(draw);
    asked = true;
  };
  new IntersectionObserver(([entry]) => {
    if (entry!.isIntersecting) {
      addEventListener('scroll', ask, { passive: true });
      addEventListener('resize', ask);
      ask();
    } else {
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    }
  }).observe(stage);
}

export {};
