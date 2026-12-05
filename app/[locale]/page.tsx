import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n-nav";
import { tr } from "@/lib/tr";
import HomeLive from "@/components/HomeLive";
import { getSortedPosts } from "@/lib/blog";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const tf = await getTranslations('Features');
    const tfaq = await getTranslations('FAQ');
    const ts = await getTranslations('Steps');
    const tuc = await getTranslations('UseCases');
    const twhy = await getTranslations('Why');
    const tb = await getTranslations('Blog');
    const tht = await getTranslations('HomeTools');
    const thf = await getTranslations('HomeFeaturedTools');

    return (
        <div className="w-full">
            <HomeLive />

            {/* --- WHAT IS A THROWAWAY EMAIL --- */}
            <section className="w-full max-w-3xl mx-auto px-6 py-16 border-t border-gray-100 dark:border-[#222] text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                <h2 className="text-3xl font-black tracking-tighter text-gray-900 dark:text-white">{tr(locale, 'What is a throwaway email address?')}</h2>
                <p>{tr(locale, 'A throwaway (disposable or temporary) email address is an inbox you can use without signing up and then discard. DisposeMail creates one the moment you open the page. Anything sent to it appears here in real time, including attachments, and the address and its messages are deleted automatically after one hour.')}</p>
                <p>{tr(locale, 'People use a throwaway address to keep their real inbox out of marketing lists, to download a one-off file, to receive a single verification code, or to test a signup flow they are building. It is receive-only, so you cannot send mail from it, and it cannot be recovered after it expires. Do not use it for accounts you will need later, such as banking or work.')}</p>
                <p>
                    {tr(locale, 'Looking for something else?')}{' '}
                    <Link href="/domain-checker" className="text-blue-600 dark:text-blue-400 font-semibold underline">{tr(locale, 'Email DNS and MX lookup')}</Link>
                    {' · '}
                    <Link href="/data-breach-checker" className="text-blue-600 dark:text-blue-400 font-semibold underline">{tr(locale, 'Data breach checker')}</Link>
                </p>
                <p>
                    {tr(locale, 'Questions or feedback?')}{' '}
                    <a href="mailto:support@disposemail.xyz" className="text-blue-600 dark:text-blue-400 font-semibold underline">support@disposemail.xyz</a>
                </p>
            </section>

            {/* --- AD VALUE: FEATURES GRID --- */}
            <div className="w-full max-w-5xl mx-auto px-6 py-20 border-t border-gray-100 dark:border-[#222]">
                <h2 className="text-3xl font-black tracking-tighter text-center mb-12 text-gray-900 dark:text-white">{tf('title')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-3xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-[#222]">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-4 text-white">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg mb-2">{tf('sockets_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{tf('sockets_desc')}</p>
                    </div>
                    <div className="p-6 rounded-3xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-[#222]">
                        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mb-4 text-white">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg mb-2">{tf('tls_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{tf('tls_desc')}</p>
                    </div>
                    <div className="p-6 rounded-3xl bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-[#222]">
                        <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mb-4 text-white">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        </div>
                        <h3 className="font-bold text-lg mb-2">{tf('domain_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{tf('domain_desc')}</p>
                    </div>
                </div>
            </div>

            {/* --- ADSENSE COMPLIANCE CONTENT --- */}
            <div className="w-full max-w-5xl mx-auto px-6 py-20 border-t border-gray-100 dark:border-[#222]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Why DisposeMail? */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-black tracking-tighter text-gray-900 dark:text-gray-100">
                            {tf('secure_life')}<span className="text-blue-700 dark:text-blue-400">.</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                            {tf('secure_desc')}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="p-4 rounded-2xl bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700">
                                <h3 className="font-bold text-blue-700 dark:text-blue-400 mb-1">{tf('privacy_first')}</h3>
                                <p className="text-[11px] text-gray-700 dark:text-gray-300 uppercase font-black">{tf('no_logs')}</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700">
                                <h3 className="font-bold text-green-900 dark:text-green-300 mb-1">{tf('zero_cost')}</h3>
                                <p className="text-xs text-center font-bold text-green-800 dark:text-green-200">{tf('free_forever')}</p>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Quick Links */}
                    <div className="space-y-8">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 uppercase tracking-widest text-[11px]">{tfaq('homepage_faq')}</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">{tfaq('q1')}</h4>
                                <p className="text-sm text-gray-500">{tfaq('a1')}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">{tfaq('q2')}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{tfaq('a2')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How it Works / Steps */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50/50 dark:bg-[#111] border border-gray-100 dark:border-[#222]">
                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-black mb-6 shadow-xl shadow-blue-600/20">1</div>
                        <h3 className="font-bold text-lg mb-2">{ts('step1_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{ts('step1_desc')}</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50/50 dark:bg-[#111] border border-gray-100 dark:border-[#222]">
                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-black mb-6 shadow-xl shadow-blue-600/20">2</div>
                        <h3 className="font-bold text-lg mb-2">{ts('step2_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{ts('step2_desc')}</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-gray-50/50 dark:bg-[#111] border border-gray-100 dark:border-[#222]">
                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-black mb-6 shadow-xl shadow-blue-600/20">3</div>
                        <h3 className="font-bold text-lg mb-2">{ts('step3_title')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{ts('step3_desc')}</p>
                    </div>
                </div>
            </div>

            {/* --- FREE TOOLS PREVIEW --- */}
            <div className="w-full py-24 px-6 border-t border-gray-100 dark:border-[#1a1a1a]">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-xl text-left">
                            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 text-gray-900 dark:text-white">{tht('title')}</h2>
                            <p className="text-gray-700 dark:text-gray-400">{tht('subtitle')}</p>
                        </div>
                        <Link href="/free-tools" className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-[#111] text-gray-900 dark:text-gray-100 font-bold hover:bg-blue-600 hover:text-white transition-all uppercase tracking-widest text-[11px]">
                            {tht('view_all')}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* 3 Featured Tools */}
                        <Link href="/secure-notes" className="group p-8 rounded-3xl bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 hover:border-orange-500/50 transition-all hover:shadow-xl">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">🔥</div>
                            <h3 className="font-black text-xl text-gray-900 dark:text-white mb-2">{thf('tool1_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{thf('tool1_desc')}</p>
                        </Link>
                        
                        <Link href="/data-breach-checker" className="group p-8 rounded-3xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 hover:border-red-500/50 transition-all hover:shadow-xl">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">🛡️</div>
                            <h3 className="font-black text-xl text-gray-900 dark:text-white mb-2">{thf('tool2_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{thf('tool2_desc')}</p>
                        </Link>
                        
                        <Link href="/password-generator" className="group p-8 rounded-3xl bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 hover:border-indigo-500/50 transition-all hover:shadow-xl">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform">🔐</div>
                            <h3 className="font-black text-xl text-gray-900 dark:text-white mb-2">{thf('tool3_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{thf('tool3_desc')}</p>
                        </Link>
                    </div>
                </div>
            </div>

            {/* --- AD VALUE: USE CASES --- */}
            <div className="w-full py-20 px-6 border-t border-gray-100 dark:border-[#222]">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-black tracking-tighter mb-8 text-center text-gray-900 dark:text-white uppercase">Common Use Cases</h2>
                    <div className="space-y-4">
                        <details className="group p-4 bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-[#222] open:bg-blue-50 dark:open:bg-blue-900/10 transition-colors">
                            <summary className="font-bold cursor-pointer list-none flex justify-between items-center bg-transparent text-gray-900 dark:text-gray-100">
                                <span>{tuc('case1_title')}</span>
                                <span className="transition-transform group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">
                                {tuc('case1_desc')}
                            </p>
                        </details>
                        <details className="group p-4 bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-[#222] open:bg-blue-50 dark:open:bg-blue-900/10 transition-colors">
                            <summary className="font-bold cursor-pointer list-none flex justify-between items-center bg-transparent text-gray-900 dark:text-gray-100">
                                <span>{tuc('case2_title')}</span>
                                <span className="transition-transform group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">
                                {tuc('case2_desc')}
                            </p>
                        </details>
                        <details className="group p-4 bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-[#222] open:bg-blue-50 dark:open:bg-blue-900/10 transition-colors">
                            <summary className="font-bold cursor-pointer list-none flex justify-between items-center bg-transparent text-gray-900 dark:text-gray-100">
                                <span>{tuc('case3_title')}</span>
                                <span className="transition-transform group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">
                                {tuc('case3_desc')}
                            </p>
                        </details>
                    </div>
                </div>
            </div>

            {/* --- EXTRA VALUE SECTION FOR ADSENSE --- */}
            <div className="w-full py-24 px-6 border-y border-gray-100 dark:border-[#111]">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 text-gray-900 dark:text-white">{twhy('title')}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">{twhy('subtitle')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="p-8 rounded-[32px] bg-white dark:bg-[#111] border border-gray-100 dark:border-[#222] hover:scale-[1.02] transition-transform">
                            <div className="w-12 h-12 bg-blue-600/10 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </div>
                            <h3 className="font-black text-lg mb-3">{twhy('item1_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{twhy('item1_desc')}</p>
                        </div>
                        <div className="p-8 rounded-[32px] bg-white dark:bg-[#111] border border-gray-100 dark:border-[#222] hover:scale-[1.02] transition-transform">
                            <div className="w-12 h-12 bg-purple-600/10 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                            </div>
                            <h3 className="font-black text-lg mb-3">{twhy('item2_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{twhy('item2_desc')}</p>
                        </div>
                        <div className="p-8 rounded-[32px] bg-white dark:bg-[#111] border border-gray-100 dark:border-[#222] hover:scale-[1.02] transition-transform">
                            <div className="w-12 h-12 bg-green-600/10 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            </div>
                            <h3 className="font-black text-lg mb-3">{twhy('item3_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{twhy('item3_desc')}</p>
                        </div>
                        <div className="p-8 rounded-[32px] bg-white dark:bg-[#111] border border-gray-100 dark:border-[#222] hover:scale-[1.02] transition-transform">
                            <div className="w-12 h-12 bg-orange-600/10 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                            </div>
                            <h3 className="font-black text-lg mb-3">{twhy('item4_title')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{twhy('item4_desc')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- LATEST FROM BLOG --- */}
            <div className="w-full py-24 px-6 border-t border-gray-100 dark:border-[#1a1a1a]">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
                        <div className="max-w-xl text-left">
                            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 text-gray-900 dark:text-white">{tb('title')}</h2>
                            <p className="text-gray-700 dark:text-gray-400">{tb('subtitle')}</p>
                        </div>
                        <Link href="/blog" className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-[#111] text-gray-900 dark:text-gray-100 font-bold hover:bg-blue-600 hover:text-white transition-all uppercase tracking-widest text-[11px]">
                            {tb('view_all')}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {getSortedPosts(locale).slice(0, 6).map((post) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group p-0 rounded-[32px] bg-gray-50/50 dark:bg-[#111] border border-gray-100 dark:border-[#222] hover:border-blue-500/30 transition-all hover:shadow-xl overflow-hidden"
                            >
                                <div className="h-44 w-full overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-8">
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-[11px] text-blue-600 dark:text-blue-400 font-black uppercase tracking-widest">{post.category}</span>
                                        <span className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">{post.date}</span>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors mb-4 line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <div className="flex items-center text-blue-600 dark:text-blue-400 text-[11px] font-black uppercase tracking-widest mt-auto">
                                        {tb('read_more')} <svg className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* More guides: plain text links so every updated guide is reachable from the homepage */}
                    {(() => {
                        const all = getSortedPosts(locale);
                        const shown = new Set(all.slice(0, 6).map((p) => p.slug));
                        const more = all.filter((p) => !shown.has(p.slug)).slice(0, 16);
                        if (more.length === 0) return null;
                        return (
                            <nav aria-label={tr(locale, 'More guides')} className="mt-14">
                                <h3 className="text-xl font-black tracking-tight mb-5 text-gray-900 dark:text-white">{tr(locale, 'More guides')}</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                                    {more.map((post) => (
                                        <li key={post.slug}>
                                            <Link href={`/blog/${post.slug}`} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                                                {post.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        );
                    })()}
                </div>
            </div>

            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": "DisposeMail",
                        "url": "https://disposemail.xyz",
                        "applicationCategory": "UtilitiesApplication",
                        "operatingSystem": "Any (web browser)",
                        "description": "Free disposable email inbox with no signup. Messages and the address are deleted automatically after one hour.",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
                        "publisher": { "@type": "Organization", "name": "DisposeMail", "url": "https://disposemail.xyz" }
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        "name": "DisposeMail",
                        "url": "https://disposemail.xyz",
                        "description": "Secure Disposable Email Generator and Free Privacy Tools."
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "name": "DisposeMail",
                        "url": "https://disposemail.xyz",
                        "logo": "https://disposemail.xyz/logo.svg",
                        "email": "support@disposemail.xyz",
                        "founder": { "@type": "Person", "name": "Hafiz Abubakar Gill" },
                        "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "email": "support@disposemail.xyz" },
                        "sameAs": [
                            "https://www.instagram.com/dispose_mail",
                            "https://alternativeto.net/software/disposemail/about/",
                            "https://www.saashub.com/disposemail-xyz",
                            "https://chromewebstore.google.com/detail/disposemail-%E2%80%94-instant-tem/pfeljfajppgglbddgknmpgaioimijfjo"
                        ]
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is a disposable email address?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "A disposable email address is a temporary email address that expires after a short period, so you can receive a message without giving out your real address."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Are the emails completely anonymous?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "You do not need an account to use DisposeMail. Like any website it still receives your IP address when you connect, so it is private from the sites you sign up to, not anonymous from us or your network."
                                }
                            }
                        ]
                    })
                }}
            />
        </div>
    );
}

