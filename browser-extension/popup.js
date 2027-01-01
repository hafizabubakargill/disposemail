// DisposeMail Popup Script
'use strict';

function sendMsg(action, data = {}) {
    return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage({ action, ...data }, (response) => {
            if (chrome.runtime.lastError) { reject(chrome.runtime.lastError); return; }
            resolve(response);
        });
    });
}

function renderEmail(address, el) {
    if (!address) { el.textContent = 'Generating…'; return; }
    const [user, domain] = address.split('@');
    const part = (cls, text) => Object.assign(document.createElement('span'), { className: cls, textContent: text });
    el.replaceChildren(part('email-username', user), part('email-domain', '@' + domain));
    el.classList.remove('loading');
}

function formatTimeLeft(createdAt) {
    if (!createdAt) return '—';
    const SESSION_MS = 60 * 60 * 1000;
    const elapsed = Date.now() - createdAt;
    const remaining = Math.max(0, SESSION_MS - elapsed);
    if (remaining === 0) return 'Expired';
    const totalSecs = Math.floor(remaining / 1000);
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function timerProgress(createdAt) {
    if (!createdAt) return 100;
    const SESSION_MS = 60 * 60 * 1000;
    const elapsed = Date.now() - createdAt;
    return Math.max(0, Math.min(100, ((SESSION_MS - elapsed) / SESSION_MS) * 100));
}

function renderTools() {
    const section = document.getElementById('history-section');
    if (!section) return;
    section.innerHTML = `
      <div class="tools-grid">
        <a href="https://disposemail.app/test-card-generator" target="_blank" class="tool-btn">💳 Card Gen</a>
        <a href="https://disposemail.app/password-generator" target="_blank" class="tool-btn">🔑 Password</a>
        <a href="https://disposemail.app/uuid-generator" target="_blank" class="tool-btn">⚡ UUID Gen</a>
        <a href="https://disposemail.app/hash-generator" target="_blank" class="tool-btn">#️⃣ Hash Gen</a>
        <a href="https://disposemail.app/jwt-decoder" target="_blank" class="tool-btn">🔐 JWT Decode</a>
        <a href="https://disposemail.app/json-formatter" target="_blank" class="tool-btn">📜 JSON Format</a>
      </div>
      <a href="https://disposemail.app/free-tools" target="_blank" class="view-all-btn">
        ✨ View All 10+ Free Developer Tools →
      </a>
    `;
}

function updateInboxLink(address) {
    const link = document.getElementById('inbox-link');
    link.href = 'https://disposemail.app';
}

let currentAddress = null;
let timerInterval = null;

async function loadAndRender() {
    const displayEl = document.getElementById('email-display');
    const timerText = document.getElementById('timer-text');
    const timerFill = document.getElementById('timer-fill');

    try {
        const { address, createdAt, isPremium } = await sendMsg('getAddress');
        currentAddress = address;
        renderEmail(address, displayEl);
        timerText.textContent = formatTimeLeft(createdAt);
        timerFill.style.width = timerProgress(createdAt) + '%';
        updateInboxLink(address);

        renderTools();

        // Live countdown
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timerText.textContent = formatTimeLeft(createdAt);
            timerFill.style.width = timerProgress(createdAt) + '%';
        }, 1000);
    } catch (err) {
        displayEl.textContent = 'Error loading';
        displayEl.classList.remove('loading');
    }
}

// ─── Copy Button ─────────────────────────────────────────────────────────────
document.getElementById('copy-btn').addEventListener('click', async function () {
    if (!currentAddress) return;
    try { await navigator.clipboard.writeText(currentAddress); } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = currentAddress; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
    }
    const orig = this.innerHTML;
    this.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
    this.classList.add('success');
    setTimeout(() => { this.innerHTML = orig; this.classList.remove('success'); }, 2500);
});

// ─── Refresh Button ───────────────────────────────────────────────────────────
document.getElementById('refresh-btn').addEventListener('click', async function () {
    const displayEl = document.getElementById('email-display');
    displayEl.classList.add('loading');
    this.disabled = true;
    const orig = this.innerHTML;
    this.textContent = 'Generating…';

    try {
        const { address } = await sendMsg('generateNew');
        currentAddress = address;
        renderEmail(address, displayEl);
        clearInbox();
        document.getElementById('timer-text').textContent = '59:59';
        document.getElementById('timer-fill').style.width = '100%';
        updateInboxLink(address);
        document.getElementById('qr-box').classList.remove('active');
        renderTools();
        loadAndRender();
    } catch (err) {
        displayEl.textContent = 'Error'; displayEl.classList.remove('loading');
    } finally {
        this.disabled = false;
        this.innerHTML = orig;
    }
});

// ─── Scan QR Button ───────────────────────────────────────────────────────────
document.getElementById('qr-btn').addEventListener('click', function () {
    if (!currentAddress) return;
    const box = document.getElementById('qr-box');
    const img = document.getElementById('qr-img');
    if (box.classList.contains('active')) {
        box.classList.remove('active');
    } else {
        // Drawn locally so the address never leaves the browser.
        QRCode.toDataURL('mailto:' + currentAddress, { width: 160, margin: 1 }).then((url) => { img.src = url; });
        box.classList.add('active');
    }
});

// ─── Incoming mail ────────────────────────────────────────────────────────────
// Polled only while the popup is open. Everything from an email is set as text, never HTML.
const INBOX_URL = 'https://disposemail.app/api/emails?address=';
let shownMail = '';

function mailRow(email) {
    const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text });
    const info = el('div', 'mail-info', '');
    info.append(el('div', 'mail-from', email.from_address || 'Unknown sender'), el('div', 'mail-subject', email.subject || '(No subject)'));
    const row = el('div', 'mail', '');
    row.append(info);
    const code = extractCode(email);
    if (code) {
        const button = el('button', 'mail-code', code);
        button.title = 'Copy code';
        button.addEventListener('click', async () => {
            await navigator.clipboard.writeText(code);
            button.textContent = 'Copied';
            setTimeout(() => { button.textContent = code; }, 1500);
            countUse();
        });
        row.append(button);
    }
    return row;
}

async function checkInbox() {
    const address = currentAddress;
    if (!address) return;
    const status = document.getElementById('inbox-status');
    try {
        const res = await fetch(INBOX_URL + encodeURIComponent(address), { cache: 'no-store' });
        if (!res.ok) throw new Error(res.status);
        const emails = (await res.json()).slice(0, 3);
        if (address !== currentAddress) return; // the address changed while we waited
        status.textContent = emails.length ? '' : 'Waiting for mail to this address…';
        const key = address + emails.map((e) => e.id).join();
        if (key === shownMail) return;
        shownMail = key;
        document.getElementById('inbox-list').replaceChildren(...emails.map(mailRow));
    } catch (e) {
        status.textContent = "Couldn't check for mail. Open the full inbox below.";
    }
}

function clearInbox() {
    shownMail = '';
    document.getElementById('inbox-list').replaceChildren();
    document.getElementById('inbox-status').textContent = 'Checking…';
}

// ─── Rating request ───────────────────────────────────────────────────────────
// Asked once, after the extension has been used a few times. The same question for everyone.
function showRatingIfDue() {
    chrome.storage.local.get(['uses', 'ratingDone'], ({ uses, ratingDone }) => {
        document.getElementById('rate-box').hidden = ratingDone || (uses || 0) < 3;
    });
}

function countUse() {
    chrome.storage.local.get(['uses'], ({ uses }) => chrome.storage.local.set({ uses: (uses || 0) + 1 }, showRatingIfDue));
}

for (const id of ['rate-link', 'rate-dismiss']) {
    document.getElementById(id).addEventListener('click', () => {
        chrome.storage.local.set({ ratingDone: true });
        document.getElementById('rate-box').hidden = true;
    });
}

// Theme Switcher
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
    if (localStorage.getItem('dm_theme') === 'light') {
        document.body.classList.add('light-mode');
        themeBtn.textContent = '🌙';
    } else {
        themeBtn.textContent = '☀️';
    }
    themeBtn.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('dm_theme', isLight ? 'light' : 'dark');
        themeBtn.textContent = isLight ? '🌙' : '☀️';
    });
}

loadAndRender().then(checkInbox);
setInterval(checkInbox, 5000);
showRatingIfDue();
