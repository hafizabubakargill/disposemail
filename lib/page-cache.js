// Marks anonymous public pages as cacheable by a shared cache (Cloudflare) for a few minutes.
// Anything that could differ between visitors keeps Next's private, no-store headers.
const LOCALES = ['es', 'pt', 'ru', 'zh'];
const PRIVATE_PATH = /^(\/(es|pt|ru|zh|en))?\/(api|api-v1|x-feed|internal|md|secure-notes|_next|socket\.io-live)(\/|$)/;

const cookieValue = (req, name) => (`; ${req.headers.cookie || ''}`.split(`; ${name}=`)[1] || '').split(';')[0];

function isCacheableRequest(req) {
    const url = req.url;
    if (req.method !== 'GET' && req.method !== 'HEAD') return false;
    if (url.includes('?') || url.includes('.') || PRIVATE_PATH.test(url)) return false;
    // The same URL also serves React data and, for agents, Markdown
    if (req.headers.rsc || req.headers['next-router-prefetch'] || (req.headers.accept || '').includes('text/markdown')) return false;

    // A visitor whose saved language differs from the page needs the new cookie
    const pageLocale = LOCALES.find((l) => url === `/${l}` || url.startsWith(`/${l}/`)) || 'en';
    const saved = cookieValue(req, 'NEXT_LOCALE');
    return !saved || saved === pageLocale;
}

function cachePublicPages(req, res, next) {
    if (!isCacheableRequest(req)) return next();
    const writeHead = res.writeHead;
    res.writeHead = function (status, ...args) {
        if (status === 200 && String(res.getHeader('content-type') || '').startsWith('text/html')) {
            // Only the language cookie is dropped; any other cookie keeps the page private
            const cookies = [].concat(res.getHeader('set-cookie') || []);
            if (cookies.every((c) => c.startsWith('NEXT_LOCALE='))) {
                res.removeHeader('set-cookie');
                res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, must-revalidate');
            }
        }
        return writeHead.call(this, status, ...args);
    };
    next();
}

module.exports = { cachePublicPages, isCacheableRequest };
