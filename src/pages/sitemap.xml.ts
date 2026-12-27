import type { APIRoute } from 'astro';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { inoxProducts } from '../data/inoxProducts';

const SITE_URL = 'https://modularnisistemi.com';

const routeSourceFiles: Record<string, string[]> = {
  '/': ['src/pages/index.astro'],
  '/proizvodi/': ['src/pages/proizvodi/index.astro'],
  '/inox-sistemi-odvodnjavanja/': [
    'src/pages/inox-sistemi-odvodnjavanja/index.astro',
    'src/data/inoxProducts.ts',
  ],
  '/modularne-celicne-podkonstrukcije/': [
    'src/pages/modularne-celicne-podkonstrukcije/index.astro',
  ],
  '/fire-pit-grill/': ['src/pages/fire-pit-grill/index.astro'],
  '/uv-c-sistemi/': [
    'src/pages/uv-c-sistemi/index.astro',
    'src/data/uvcSystems.ts',
  ],
  '/projektovanje-i-3d-modelovanje/': [
    'src/pages/projektovanje-i-3d-modelovanje.astro',
    'src/data/caseStudies3d.ts',
  ],
  '/tehnicka-priprema-nabavke/': ['src/pages/tehnicka-priprema-nabavke.astro'],
  '/galerija/': ['src/pages/galerija.astro'],
  '/o-nama/': ['src/pages/o-nama.astro'],
  '/partneri/': ['src/pages/partneri.astro'],
  '/kontakt/': ['src/pages/kontakt.astro'],
  '/posaljite-upit/': ['src/pages/posaljite-upit.astro'],
};

const staticRoutes = Object.keys(routeSourceFiles);

function resolveLastMod(files: string[], fallbackDate: string): string {
  let latestMs = 0;
  for (const relFile of files) {
    try {
      const mtimeMs = statSync(resolve(process.cwd(), relFile)).mtimeMs;
      if (mtimeMs > latestMs) latestMs = mtimeMs;
    } catch {
      // Fallback ako fajl nije dostupan u runtime okruženju.
    }
  }
  return latestMs > 0
    ? new Date(latestMs).toISOString().split('T')[0]
    : fallbackDate;
}

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().split('T')[0];

  const dynamicInoxRoutes = inoxProducts.map(
    (product) => `/inox-sistemi-odvodnjavanja/${product.slug}/`
  );

  const inoxTemplateFiles = [
    'src/components/InoxProductPage.astro',
    'src/data/inoxProducts.ts',
  ];

  const allUrls = Array.from(
    new Set([...staticRoutes, ...dynamicInoxRoutes])
  );

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map((path) => {
    const files = routeSourceFiles[path] ?? inoxTemplateFiles;
    const lastmod = resolveLastMod(files, today);
    return `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
