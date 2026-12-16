import SecureNotesCreator from '@/components/SecureNotesCreator';
import { Shield, Lock } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { tr } from '@/lib/tr';
import { getLocale } from 'next-intl/server';
import { ToolJsonLd } from '@/components/JsonLd';
import { Link } from '@/i18n-nav';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const resolvedParams = await params;
    const t = await getTranslations({ locale: resolvedParams.locale, namespace: 'SecureNotes' });
    
    return {
        title: t('metaTitle') || 'Secure Notes (Burn-After-Reading) | DisposeMail',
        description: t('metaDesc') || 'Create end-to-end encrypted notes that automatically self-destruct from the server the instant they are read.',
    };
}

export default async function SecureNotesPage() {
    const locale = await getLocale();
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-[80vh] flex flex-col items-center justify-center">
            <ToolJsonLd locale={locale} name="Secure Notes" path="/secure-notes" description="Create a note that is encrypted in your browser and destroyed after one read." category="SecurityApplication" />
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                
                <div className="text-center mb-12 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-sm font-medium mb-6">
                        <Shield className="w-4 h-4" /> {tr(locale, "End-to-End Encrypted")}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white">
                        Secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">Notes</span>
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        {tr(locale, "Create passwords, secrets, or messages that automatically self-destruct the absolute millisecond they are read. Completely secure, strictly one-time view.")}
                    </p>
                </div>

                <div className="w-full flex justify-center mb-24">
                    <SecureNotesCreator />
                </div>

                {/* SEO & Explanation Content */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
                    <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none backdrop-blur-sm transition-colors">
                        <div className="w-12 h-12 bg-rose-100 dark:bg-rose-500/20 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-rose-600 dark:text-rose-400 font-bold text-xl">1</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{tr(locale, "Burn After Reading")}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {tr(locale, "When the recipient opens your link and clicks Reveal, the server hands over the encrypted note and deletes its record in the same step, so the link works only once.")}
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-xl dark:shadow-none backdrop-blur-sm transition-colors">
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                            <Lock className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{tr(locale, "Mathematical Privacy")}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {tr(locale, "Your browser encrypts the note before it is sent, and the key stays in the part of the link after the # sign, which is never sent to the server. We only ever store ciphertext, so we cannot read your note, and it is deleted after one view or after 24 hours.")}
                        </p>
                    </div>
                </div>

                {locale === 'en' && (
                    <section className="max-w-3xl w-full mt-20 text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Last reviewed: December 2026</p>
                        <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">How Secure Notes works, step by step</h2>
                        <ol className="list-decimal pl-6 space-y-2">
                            <li>You type a note. Your browser creates a random 256-bit key and encrypts the text with AES-256-GCM before anything leaves your device.</li>
                            <li>Only the encrypted text is sent to our server and stored. The server never receives the key.</li>
                            <li>You get a link ending in <code>#</code> followed by the key. Browsers do not send the part after the <code>#</code> to servers, so the key stays between you and the person you share the link with.</li>
                            <li>When the recipient opens the link, they click Reveal. The server returns the encrypted text and deletes it in the same step, and the recipient&apos;s browser decrypts it locally.</li>
                        </ol>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Good uses</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Sending a temporary password, Wi-Fi code or API key without leaving it in a chat history.</li>
                            <li>Passing a one-time recovery code to a colleague or family member.</li>
                            <li>Sharing a short private message you do not want to keep.</li>
                        </ul>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Limits you should know about</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Anyone with the full link can read the note once.</strong> Send the link over a channel you trust, and tell the recipient to open it promptly.</li>
                            <li><strong>Unread notes expire after 24 hours</strong> and are deleted automatically.</li>
                            <li><strong>A note cannot be recovered after it is read or expires,</strong> so do not use this as storage.</li>
                            <li><strong>It cannot protect a compromised device.</strong> Malware or a shoulder-surfer on the recipient&apos;s screen can still see the text.</li>
                            <li>The link opens a page that waits for a click before revealing, so message previews and link scanners do not use up the note.</li>
                        </ul>
                        <p>Need a strong secret to send? Create one with the <Link href="/password-generator" className="text-blue-600 dark:text-blue-400 font-semibold underline">password generator</Link>, then share it here.</p>
                    </section>
                )}

            </div>
        </div>
    );
}
