import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';

const intlMiddleware = createMiddleware({
    locales: ['en', 'es', 'pt', 'ru', 'zh'],
    defaultLocale: 'en',
    localePrefix: 'as-needed'
});

// Pages that have a Markdown version (see app/md). Only English, unprefixed URLs.
const MARKDOWN_PATH = /^\/(blog(\/[a-z0-9-]+)?)?\/?$/;

export default function middleware(request: NextRequest) {
    if (
        request.method === 'GET' &&
        (request.headers.get('accept') || '').includes('text/markdown') &&
        MARKDOWN_PATH.test(request.nextUrl.pathname)
    ) {
        const url = request.nextUrl.clone();
        url.pathname = '/md' + (request.nextUrl.pathname === '/' ? '' : request.nextUrl.pathname.replace(/\/$/, ''));
        return NextResponse.rewrite(url);
    }
    const response = intlMiddleware(request);
    // Expose the requested path to server components so the root layout can build
    // a correct per-page canonical / hreflang set (see app/[locale]/layout.tsx).
    const existing = response.headers.get('x-middleware-override-headers');
    response.headers.set('x-middleware-override-headers', existing ? `${existing},x-pathname` : 'x-pathname');
    response.headers.set('x-middleware-request-x-pathname', request.nextUrl.pathname);
    return response;
}

export const config = {
    matcher: ['/((?!api/|_next|_vercel|.*\\..*).*)']
};
