import { getSortedPosts, getPostBySlug } from './blog';

const SITE = 'https://disposemail.xyz';

function decode(s: string): string {
    return s
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

function attr(tag: string, name: string): string {
    const m = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i'));
    return m ? m[1] : '';
}

function abs(url: string): string {
    if (!url) return url;
    if (/^(https?:|mailto:|#)/i.test(url)) return url;
    return SITE + (url.startsWith('/') ? '' : '/') + url;
}

// Small HTML -> Markdown converter for the blog posts' own HTML (headings, paragraphs,
// lists, links, emphasis, figures). Anything it does not know is reduced to plain text.
export function htmlToMarkdown(html: string): string {
    let s = html.replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<!--[\s\S]*?-->/g, '');

    s = s.replace(/<img\b[^>]*>/gi, (tag) => {
        const alt = decode(attr(tag, 'alt'));
        const src = abs(attr(tag, 'src'));
        return src ? `\n\n![${alt}](${src})\n\n` : '';
    });
    s = s.replace(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/gi, (_, t) => `\n\n*${t.trim()}*\n\n`);

    s = s.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, t) => `\n\n\`\`\`\n${decode(t.replace(/<[^>]+>/g, ''))}\n\`\`\`\n\n`);
    s = s.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, t) => `\`${t.replace(/<[^>]+>/g, '')}\``);

    for (let i = 1; i <= 4; i++) {
        s = s.replace(new RegExp(`<h${i}[^>]*>([\\s\\S]*?)</h${i}>`, 'gi'), (_, t) => `\n\n${'#'.repeat(i + 0)} ${t.replace(/<[^>]+>/g, '').trim()}\n\n`);
    }
    s = s.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, a, t) => {
        const href = abs(attr(a, 'href'));
        const text = t.replace(/<[^>]+>/g, '').trim();
        return href && text ? `[${text}](${href})` : text;
    });
    s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**');
    s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, '*$2*');

    s = s.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, body) => {
        let n = 0;
        return '\n\n' + body.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_m: string, t: string) => `${++n}. ${t.replace(/\s+/g, ' ').trim()}\n`) + '\n';
    });
    s = s.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `- ${t.replace(/\s+/g, ' ').trim()}\n`);
    s = s.replace(/<\/?(ul)[^>]*>/gi, '\n');
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '\n\n$1\n\n');
    s = s.replace(/<[^>]+>/g, '');

    return decode(s).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function homepageMarkdown(): string {
    const posts = getSortedPosts('en').slice(0, 10);
    return `# DisposeMail: Free Disposable & Throwaway Email, No Signup

DisposeMail gives you a free temporary email address the moment you open ${SITE}/. No account is needed. Messages (including attachments) appear in real time, and the address and its messages are deleted automatically after one hour. The inbox is receive-only: you cannot send mail from it, and an expired address cannot be recovered. Do not use it for accounts you need to keep, such as banking or work.

**Price:** free. There are no paid plans.

## Free tools

- [Disposable email inbox](${SITE}/)
- [Secure Notes](${SITE}/secure-notes): notes encrypted in your browser (AES-256-GCM) that are destroyed after one read
- [Password and passphrase generator](${SITE}/password-generator)
- [Data breach checker](${SITE}/data-breach-checker)
- [Email DNS and MX lookup](${SITE}/domain-checker)
- [IP address lookup](${SITE}/ip-lookup)
- [UUID generator](${SITE}/uuid-generator)
- [All tools](${SITE}/free-tools)

## Guides

${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug})`).join('\n')}
- [All guides](${SITE}/blog)

## Contact

[support@disposemail.xyz](mailto:support@disposemail.xyz) · [About](${SITE}/about) · [FAQ](${SITE}/faq) · [Privacy](${SITE}/privacy) · [Terms](${SITE}/terms)
`;
}

export function blogIndexMarkdown(): string {
    const posts = getSortedPosts('en');
    return `# DisposeMail Blog: Privacy and Email Guides

${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.excerpt}`).join('\n')}
`;
}

export function postMarkdown(slug: string): string | null {
    const post = getPostBySlug('en', slug);
    if (!post) return null;
    const meta = [`By ${post.author}`, `Published ${post.date}`, post.updated ? `Updated ${post.updated}` : ''].filter(Boolean).join(' · ');
    return `# ${post.title}\n\n${meta}\n\n${htmlToMarkdown(post.content)}\n\nSource: ${SITE}/blog/${post.slug}\n`;
}
