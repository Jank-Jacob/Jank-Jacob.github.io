// Builds sitemap.xml, the list of pages that search engines read.

import type { APIRoute } from 'astro';
import { getProjects, hasPage, url } from '../lib/projects';

// Lists the home page, the About page and every project that has its own page.
export const GET: APIRoute = async ({ site }) => {
  const projects = (await getProjects()).filter(hasPage);
  const paths = ['/', '/about/', ...projects.map((project) => `/projects/${project.id}/`)];
  const entries = paths.map((path) => `  <url><loc>${new URL(url(path), site).href}</loc></url>`);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
