import type { APIRoute } from 'astro';
import { ORIGIN } from '../data/site';
import { maerchenConfig } from '../data/maerchen';

interface SitemapEntry {
  path: string;
  changefreq: string;
  priority: string;
}

export const GET: APIRoute = () => {
  const entries: SitemapEntry[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/spielzeit/', changefreq: 'weekly', priority: '0.9' },
    ...(maerchenConfig.enabled
      ? [{ path: '/weihnachtsmaerchen/', changefreq: 'monthly', priority: '0.9' }]
      : []),
    { path: '/verein/', changefreq: 'monthly', priority: '0.7' },
    { path: '/kontakt/', changefreq: 'yearly', priority: '0.6' },
    { path: '/impressum/', changefreq: 'yearly', priority: '0.3' },
    { path: '/datenschutz/', changefreq: 'yearly', priority: '0.3' },
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) =>
        `  <url>\n    <loc>${ORIGIN}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
