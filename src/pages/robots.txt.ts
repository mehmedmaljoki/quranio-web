import { absolute, asset } from '../i18n';

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute(asset('sitemap-index.xml'))}\n`);
