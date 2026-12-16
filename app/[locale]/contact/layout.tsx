import type { Metadata } from 'next';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { pageUrl, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Contact and Support',
    description: 'Contact the DisposeMail team for support, privacy inquiries, or partnership opportunities. We reply to support requests by email.',
    openGraph: {
        title: 'Contact DisposeMail',
        description: 'Reach out to DisposeMail for support, privacy inquiries, or any questions about our free disposable email service.',
        url: 'https://disposemail.app/contact',
        type: 'website',
    },
};

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    return (
        <>
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'ContactPage',
                name: 'Contact DisposeMail',
                url: pageUrl(locale, '/contact'),
                isPartOf: { '@type': 'WebSite', name: 'DisposeMail', url: SITE_URL },
                mainEntity: {
                    '@type': 'Organization',
                    name: 'DisposeMail',
                    url: SITE_URL,
                    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@disposemail.xyz' },
                },
            }} />
            <JsonLd data={breadcrumbLd(locale, [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
            {children}
        </>
    );
}
