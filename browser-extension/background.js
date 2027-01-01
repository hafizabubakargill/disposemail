// DisposeMail Browser Extension – Background Service Worker

const BASE_DOMAINS = [
    'disposemail.online',
    'woomail.online',
    'abmail.online',
    'twomail.online',
    'chio-online.us.com',
    'snapinbox.space',
    'lamenteesmaravillosa.us.com',
    'dropinbox.space',
    'disposemail.space',
    'inveromail.info',
    'groundtips.com',
    'nivoramail.pro',
    'avelixmail.pro',
    'oryvomail.pro',
    'noviqmail.pro',
    'noemi.co.com'
];

function generateAddress() {
    const base = BASE_DOMAINS[Math.floor(Math.random() * BASE_DOMAINS.length)];
    const sub = Math.random().toString(36).substring(2, 6);
    const userPart = Math.random().toString(36).substring(2, 10);
    return `${userPart}@${sub}.${base}`;
}

// On install, generate a first address
chrome.runtime.onInstalled.addListener(({ reason }) => {
    // This also fires on every update, which must not replace the user's address.
    if (reason !== 'install') return;
    const address = generateAddress();
    chrome.storage.local.set({
        currentAddress: address,
        addressHistory: [address],
        createdAt: Date.now(),
        isPremium: false, // default free tier
    });
});

// Makes an address the current one, so the popup watches the inbox that was just used.
function useAddress(address, data) {
    const history = (data.addressHistory || []).filter((a) => a !== address);
    history.unshift(address);
    return { currentAddress: address, addressHistory: history.slice(0, 10), createdAt: Date.now() };
}

// One address per website, kept only in this browser. The site name comes from the sender,
// never from the message, and the oldest entries are dropped beyond 200 sites.
function siteAddress(sender, fresh, sendResponse) {
    const host = new URL(sender.url).hostname.replace(/^www\./, '');
    chrome.storage.local.get(['currentAddress', 'siteAddresses', 'addressHistory', 'uses'], (data) => {
        const sites = data.siteAddresses || {};
        const ownSite = /^disposemail\.(app|xyz)$/.test(host);
        const address = ownSite && !fresh && data.currentAddress
            ? data.currentAddress
            : (!fresh && sites[host]) || generateAddress();
        delete sites[host];
        sites[host] = address;
        for (const old of Object.keys(sites).slice(0, -200)) delete sites[old];
        chrome.storage.local.set(
            { ...useAddress(address, data), siteAddresses: sites, uses: (data.uses || 0) + (fresh ? 0 : 1) },
            () => sendResponse({ address })
        );
    });
}

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getAddress') {
        chrome.storage.local.get(['currentAddress', 'createdAt', 'isPremium'], (data) => {
            sendResponse({
                address: data.currentAddress || generateAddress(),
                createdAt: data.createdAt,
                isPremium: data.isPremium || false,
            });
        });
        return true;
    }

    if (request.action === 'getSiteAddress' || request.action === 'newSiteAddress') {
        siteAddress(sender, request.action === 'newSiteAddress', sendResponse);
        return true;
    }

    if (request.action === 'generateNew') {
        const newAddress = generateAddress();
        chrome.storage.local.get(['addressHistory', 'isPremium'], (data) => {
            const history = data.addressHistory || [];
            history.unshift(newAddress);
            if (history.length > 10) history.pop();
            chrome.storage.local.set({
                currentAddress: newAddress,
                addressHistory: history,
                createdAt: Date.now(),
            });
            sendResponse({ address: newAddress });
        });
        return true;
    }

    if (request.action === 'setAddressFromWebsite') {
        // The value comes from page storage: accept only something shaped like an address.
        if (!/^[a-z0-9._+-]{1,64}@[a-z0-9.-]{3,190}$/i.test(request.address || '')) {
            sendResponse({ success: false });
            return true;
        }
        chrome.storage.local.get(['currentAddress', 'addressHistory'], (data) => {
            if (data.currentAddress !== request.address) {
                const history = data.addressHistory || [];
                history.unshift(request.address);
                if (history.length > 10) history.pop();
                chrome.storage.local.set({
                    currentAddress: request.address,
                    addressHistory: history,
                    createdAt: request.createdAt || Date.now(),
                });
            }
            sendResponse({ success: true });
        });
        return true;
    }

    if (request.action === 'getHistory') {
        chrome.storage.local.get(['addressHistory', 'isPremium'], (data) => {
            sendResponse({
                history: data.addressHistory || [],
                isPremium: data.isPremium || false,
            });
        });
        return true;
    }

    if (request.action === 'setAddress') {
        chrome.storage.local.set({ currentAddress: request.address });
        sendResponse({ success: true });
        return true;
    }
});
