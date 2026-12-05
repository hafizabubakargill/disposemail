import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Script from "next/script";
import { headers } from "next/headers";
import { tr } from "@/lib/tr";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { Analytics } from "@/components/Analytics";
import { WebMcp } from "@/components/WebMcp";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

const inter = Inter({
    subsets: ["latin"],
    display: 'swap',
    variable: '--font-inter',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const baseUrl = "https://disposemail.xyz";
    const rawPath = (await headers()).get('x-pathname') || '/';
    const stripped = rawPath.replace(/^\/(en|es|pt|ru|zh)(?=\/|$)/, '');
    const rest = stripped === '/' ? '' : stripped.replace(/\/$/, '');
    const urlFor = (loc: string) => `${baseUrl}${loc === 'en' ? '' : `/${loc}`}${rest}` || baseUrl;
    const canonical = urlFor(locale);

    return {
        title: {
            default: tr(locale, "Free Disposable & Throwaway Email, No Signup | DisposeMail"),
            template: "%s | DisposeMail"
        },
        description: tr(locale, "DisposeMail (dispose mail) gives you a free throwaway email address instantly, with no signup. Read incoming messages in real time; the inbox deletes itself after one hour."),
        authors: [{ name: "DisposeMail Team" }],
        creator: "DisposeMail",
        openGraph: {
            type: "website",
            locale: locale === 'zh' ? 'zh_CN' : locale === 'en' ? 'en_US' : `${locale}_${locale.toUpperCase()}`,
            url: canonical,
            title: tr(locale, "Free Disposable & Throwaway Email, No Signup | DisposeMail"),
            description: tr(locale, "DisposeMail (dispose mail) gives you a free throwaway email address instantly, with no signup. Read incoming messages in real time; the inbox deletes itself after one hour."),
            siteName: "DisposeMail",
        },
        twitter: {
            card: "summary_large_image",
            title: tr(locale, "Free Disposable & Throwaway Email, No Signup | DisposeMail"),
            description: tr(locale, "DisposeMail (dispose mail) gives you a free throwaway email address instantly, with no signup. Read incoming messages in real time; the inbox deletes itself after one hour."),
        },
        robots: {
            index: true,
            follow: true,
        },
        alternates: {
            canonical: canonical,
            languages: {
                'en': urlFor('en'),
                'es': urlFor('es'),
                'pt': urlFor('pt'),
                'ru': urlFor('ru'),
                'zh': urlFor('zh'),
                'x-default': urlFor('en'),
            },
        }
    };
}

export default async function RootLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning>
            <head>

                <link rel="icon" href="/icon.svg" type="image/svg+xml" />
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#0a0a0a" />
                <meta name="google-adsense-account" content="ca-pub-5210079727285405" />

                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                <meta name="mobile-web-app-capable" content="yes" />
            </head>
            <body className={`${inter.className} ${inter.variable} min-h-screen bg-background text-foreground overflow-x-hidden antialiased selection:bg-blue-500/30 font-sans flex flex-col`}>
                {/* Background Grid & Noise Effects (Global) */}
                <div className="fixed inset-0 bg-[url('/noise.svg')] opacity-5 pointer-events-none z-0"></div>
                <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-0"></div>

                {/* Google AdSense */}
                <Script
                    async
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5210079727285405"
                    crossOrigin="anonymous"
                    strategy="afterInteractive"
                />

                {/* Consent Mode v2: everything starts denied; the banner (or a saved choice) updates it */}
                <Script id="consent-default" strategy="beforeInteractive">
                    {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{var c=JSON.parse(localStorage.getItem('disposemail_consent')||'null');if(!c&&localStorage.getItem('disposemail_cookie_consent')==='true')c={analytics:true,ads:true};
if(c){gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:c.ads?'granted':'denied',ad_user_data:c.ads?'granted':'denied',ad_personalization:c.ads?'granted':'denied'});}}catch(e){}`}
                </Script>

                <Analytics />
                <WebMcp />

                <NextIntlClientProvider messages={messages}>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="light"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <div className="flex flex-col min-h-screen relative z-10 w-full">
                            <Navbar />
                            <main className="flex-1 w-full">
                                {children}
                            </main>
                            <Footer />
                            <CookieConsent />
                        </div>
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
