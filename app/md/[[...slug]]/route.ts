import { NextRequest } from 'next/server';
import { homepageMarkdown, blogIndexMarkdown, postMarkdown } from '@/lib/markdown';

// Markdown versions of a few public pages, served when a client sends
// "Accept: text/markdown" (middleware rewrites those requests here).
export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug?: string[] }> }) {
    const { slug = [] } = await params;
    let body: string | null = null;
    if (slug.length === 0) body = homepageMarkdown();
    else if (slug.length === 1 && slug[0] === 'blog') body = blogIndexMarkdown();
    else if (slug.length === 2 && slug[0] === 'blog') body = postMarkdown(slug[1]);
    if (body === null) return new Response('Not found', { status: 404 });
    return new Response(body, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Vary': 'Accept',
            'Cache-Control': 'public, max-age=300',
            'X-Robots-Tag': 'noindex',
        },
    });
}
