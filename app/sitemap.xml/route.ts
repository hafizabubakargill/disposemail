import { NextResponse } from 'next/server';
import { englishPosts } from '@/lib/blog-data/en';
import { useCases } from '@/lib/use-cases';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 86400;

const BASE_URL = SITE_URL;
// English only until the translated pages are reviewed for quality.
const LOCALES = ['en'];

const STATIC_ROUTES = [
    { path: '', priority: '1.00' },
    { path: '/about', priority: '0.80' },
    { path: '/blog', priority: '0.80' },
    { path: '/free-tools', priority: '0.90' },
    { path: '/ip-lookup', priority: '0.90' },
    { path: '/domain-checker', priority: '0.90' },
    { path: '/disposable-email-checker', priority: '0.90' },
    { path: '/data-breach-checker', priority: '0.90' },
    { path: '/secure-notes', priority: '0.90' },
    { path: '/password-generator', priority: '0.85' },
    { path: '/qr-code-generator', priority: '0.85' },
    { path: '/uuid-generator', priority: '0.85' },
    { path: '/base64', priority: '0.85' },
    { path: '/hash-generator', priority: '0.85' },
    { path: '/jwt-decoder', priority: '0.85' },
    { path: '/url-encoder', priority: '0.85' },
    { path: '/json-formatter', priority: '0.85' },
    { path: '/diff-checker', priority: '0.85' },
    { path: '/regex-tester', priority: '0.85' },
    { path: '/color-converter', priority: '0.85' },
    { path: '/epoch-converter', priority: '0.85' },
    { path: '/extension', priority: '0.85' },
    { path: '/faq', priority: '0.80' },
    { path: '/contact', priority: '0.80' },
    { path: '/privacy', priority: '0.70' },
    { path: '/terms', priority: '0.70' },
    { path: '/sitemap', priority: '0.75' },
];

// Real last-modified dates for pages whose content changed. Unlisted static pages omit <lastmod>
// rather than claiming 'now', because Google ignores lastmod once it proves unreliable.
const STATIC_LASTMOD: Record<string, string> = {
    '/ip-lookup': '2026-11-24',
    '/secure-notes': '2026-11-14',
    '/password-generator': '2026-11-14',
    '/uuid-generator': '2026-11-14',
    '/faq': '2026-11-14',
};
const USE_CASE_LASTMOD = '2026-11-14';
const toIso = (d: string) => {
    const t = new Date(d.length === 10 ? `${d}T00:00:00Z` : `${d} UTC`);
    return isNaN(t.getTime()) ? undefined : t.toISOString();
};

export async function GET() {

    // Collect base relative paths (e.g. '', '/about', '/blog/my-post', '/temp-mail-for-qa')
    const basePaths: { path: string, basePriority: string, lastmod?: string }[] = [];

    // Static Routes
    STATIC_ROUTES.forEach(route => {
        basePaths.push({ path: route.path, basePriority: route.priority, lastmod: STATIC_LASTMOD[route.path] && toIso(STATIC_LASTMOD[route.path]) });
    });

    // Blog Routes
    // Thin posts are noindexed (see blog/[slug]/page.tsx), so keep them out of the sitemap.
    englishPosts.filter(post => post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length >= 300).forEach(post => {
        basePaths.push({ path: `/blog/${post.slug}`, basePriority: '0.64', lastmod: toIso((post as any).updated || post.date) });
    });

    // Use Case Routes (from English use cases as baseline slugs)
    const enCases = useCases.en || [];
    enCases.forEach(uc => {
        basePaths.push({ path: `/${uc.slug}`, basePriority: '0.64', lastmod: toIso(USE_CASE_LASTMOD) });
    });

    const urlEntries: string[] = [];

    // For every base path, generate entries for ALL 5 locales with xhtml:link hreflang annotations
    basePaths.forEach(({ path, basePriority, lastmod }) => {
        const alternateLinks = LOCALES.map(loc => {
            const prefix = loc === 'en' ? '' : `/${loc}`;
            const href = `${BASE_URL}${prefix}${path}`;
            return `  <xhtml:link rel="alternate" hreflang="${loc}" href="${href}" />`;
        });
        alternateLinks.push(`  <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${path}" />`);

        LOCALES.forEach(loc => {
            const prefix = loc === 'en' ? '' : `/${loc}`;
            const canonical = `${BASE_URL}${prefix}${path}`;
            const priority = loc === 'en' ? basePriority : (parseFloat(basePriority) * 0.9).toFixed(2);

            urlEntries.push(`<url>
  <loc>${canonical}</loc>
${alternateLinks.join('\n')}
${lastmod ? `  <lastmod>${lastmod}</lastmod>\n` : ''}  <priority>${priority}</priority>
</url>`);
        });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
      xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:xhtml="http://www.w3.org/1999/xhtml"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries.join('\n')}
</urlset>`;

    return new NextResponse(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
    });
}
