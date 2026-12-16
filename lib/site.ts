// Single place for the public site address (primary domain). Legacy hosts 301 to it, see server.js.
export const SITE_URL = 'https://disposemail.app';

export function pageUrl(locale: string, path: string): string {
    const prefix = locale === 'en' ? '' : `/${locale}`;
    return `${SITE_URL}${prefix}${path === '/' ? '' : path}`;
}
