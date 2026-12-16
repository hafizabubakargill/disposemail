import { pageUrl, SITE_URL } from '@/lib/site';

// Renders one JSON-LD block. "<" is escaped so content can never close the script tag.
export function JsonLd({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}

export function breadcrumbLd(locale: string, crumbs: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: pageUrl(locale, c.path),
        })),
    };
}

// Structured data for a free, in-browser tool page: a WebApplication plus a breadcrumb trail.
export function ToolJsonLd({
    locale, name, path, description, category = 'UtilitiesApplication',
}: { locale: string; name: string; path: string; description: string; category?: string }) {
    return (
        <>
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'WebApplication',
                    name,
                    url: pageUrl(locale, path),
                    description,
                    applicationCategory: category,
                    operatingSystem: 'Any (web browser)',
                    isAccessibleForFree: true,
                    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
                    publisher: { '@type': 'Organization', name: 'DisposeMail', url: SITE_URL },
                }}
            />
            <JsonLd data={breadcrumbLd(locale, [
                { name: 'Home', path: '/' },
                { name: 'Free Tools', path: '/free-tools' },
                { name, path },
            ])} />
        </>
    );
}
