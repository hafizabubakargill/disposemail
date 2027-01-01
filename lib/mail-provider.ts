// Names the company behind a domain's MX records. Matching is by hostname suffix.
const PROVIDERS: [string[], string][] = [
    [['google.com', 'googlemail.com'], 'Google (Gmail or Google Workspace)'],
    [['outlook.com', 'mx.microsoft'], 'Microsoft (Outlook or Microsoft 365)'],
    [['zoho.com', 'zoho.eu', 'zoho.in'], 'Zoho Mail'],
    [['protonmail.ch'], 'Proton Mail'],
    [['icloud.com'], 'Apple iCloud Mail'],
    [['yahoodns.net'], 'Yahoo Mail'],
    [['messagingengine.com'], 'Fastmail'],
    [['secureserver.net'], 'GoDaddy'],
    [['hostinger.com'], 'Hostinger Email'],
    [['titan.email'], 'Titan Email'],
    [['privateemail.com'], 'Namecheap Private Email'],
    [['yandex.net', 'yandex.ru'], 'Yandex Mail'],
    [['qq.com'], 'Tencent Mail'],
    [['mail.ru'], 'Mail.ru'],
    [['mx.cloudflare.net'], 'Cloudflare Email Routing (forwarding)'],
    [['pphosted.com', 'ppe-hosted.com'], 'Proofpoint (mail filtering in front of the mailbox)'],
    [['mimecast.com'], 'Mimecast (mail filtering in front of the mailbox)'],
    [['amazonaws.com'], 'Amazon SES'],
    [['mailgun.org'], 'Mailgun'],
];

export function mailProvider(exchange: string): string | null {
    const host = exchange.toLowerCase().replace(/\.$/, '');
    const found = PROVIDERS.find(([suffixes]) => suffixes.some((s) => host === s || host.endsWith('.' + s)));
    return found ? found[1] : null;
}
