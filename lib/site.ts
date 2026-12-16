// Single place for the public site address, so a future domain change is one edit here.
export const SITE_URL = 'https://disposemail.xyz';

export function pageUrl(locale: string, path: string): string {
    const prefix = locale === 'en' ? '' : `/${locale}`;
    return `${SITE_URL}${prefix}${path === '/' ? '' : path}`;
}
