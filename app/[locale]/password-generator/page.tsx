import PasswordGenerator from '@/components/PasswordGenerator';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n-nav';
import { ToolJsonLd } from '@/components/JsonLd';

export default function PasswordGeneratorPage() {
    const t = useTranslations('PasswordGenerator');
    const locale = useLocale();

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 min-h-[80vh] flex flex-col items-center justify-center">
            <ToolJsonLd locale={locale} name="Secure Password Generator" path="/password-generator" description="Generate random passwords and passphrases in your browser with a cryptographically secure random generator." category="SecurityApplication" />
            
            <div className="text-center mb-12 max-w-2xl mx-auto">
                <div className="inline-block px-3 py-1 mb-6 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-black tracking-widest uppercase rounded-full border border-blue-200 dark:border-blue-800/50">
                    Security Tools
                </div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-gray-900 dark:text-white leading-tight">
                    {t('title')}<span className="text-blue-600">.</span>
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg mx-auto mb-8">
                    {t('subtitle')}
                </p>
                <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/20 text-sm text-left flex gap-3 text-orange-800 dark:text-orange-200">
                    <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p>{t('hero_desc')}</p>
                </div>
            </div>

            <div className="w-full">
                <PasswordGenerator />
            </div>

            {locale === 'en' && (
                <section className="w-full max-w-3xl mx-auto mt-20 text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Last reviewed: December 2026</p>
                    <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">What makes a password strong?</h2>
                    <p>Length matters more than clever symbols. Each extra character multiplies the number of guesses an attacker needs, so a random 16-character password is far harder to crack than a short one full of substitutions such as <code>P@ssw0rd!</code>. Predictability is the real weakness: names, dates, keyboard patterns and common words are tried first by cracking tools.</p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Random password or passphrase?</h3>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Random password (16 or more characters):</strong> best for accounts stored in a password manager, where you never type it.</li>
                        <li><strong>Passphrase (five or more words):</strong> best for anything you must remember or type, such as a device login or the master password of your password manager. Words are picked at random from the EFF large word list of 7,776 words, which gives about 12.9 bits of strength per word. Five words is roughly 64 bits and six is roughly 77 bits.</li>
                    </ul>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">How this generator works</h3>
                    <p>Passwords and passphrases are created in your browser using the Web Crypto random generator. Nothing you generate is sent to our server. Words and characters are picked without modulo bias, so every option is equally likely. Closing or reloading the page discards the result, so copy it into your password manager straight away.</p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Habits that protect you more than any generator</h3>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Use a different password for every account, so one breach cannot unlock the others.</li>
                        <li>Keep passwords in a reputable password manager instead of a note or spreadsheet.</li>
                        <li>Turn on two-factor authentication, preferably with an authenticator app or a security key.</li>
                        <li>Change a password when a service reports a breach. You can check an address with our <Link href="/data-breach-checker" className="text-blue-600 dark:text-blue-400 font-semibold underline">data breach checker</Link>.</li>
                        <li>Never share a password in chat. If you must send a one-time secret, use <Link href="/secure-notes" className="text-blue-600 dark:text-blue-400 font-semibold underline">Secure Notes</Link>, which destroys the note after one read.</li>
                    </ul>
                    <p>For a longer walkthrough of entropy and cracking speeds, read our <Link href="/blog/secure-password-generator-guide" className="text-blue-600 dark:text-blue-400 font-semibold underline">secure password generator guide</Link>.</p>
                </section>
            )}

        </div>
    );
}
