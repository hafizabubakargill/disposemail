const express = require('express');
const next = require('next');
const http = require('http');
const { Server: SocketIOServer } = require('socket.io');
const db = require('./lib/db');
const path = require('path');
const { randomUUID: uuidv4 } = require('crypto');
const fs = require('fs');
const dns = require('dns').promises;
const net = require('net');
const crypto = require('crypto');
const rateLimit = require('express-rate-limit');
const connectDB = require('./lib/mongoose');
const jwt = require('jsonwebtoken');
const sanitizeHtml = require('sanitize-html');
const { getPushTokensForAddress } = require('./lib/push-db');

// Config
const dev = process.env.NODE_ENV !== 'production';
const PORT = process.env.PORT || 3000;
const { cachePublicPages } = require('./lib/page-cache');

// No built-in fallbacks: a missing secret must never become a publicly known one.
// Without WEBHOOK_SECRET every webhook/rescue call is rejected.
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || '';

// Constant-time secret comparison (avoids leaking the secret through response timing)
const secretMatches = (provided) => {
    if (!WEBHOOK_SECRET || typeof provided !== 'string') return false;
    const a = crypto.createHash('sha256').update(provided).digest();
    const b = crypto.createHash('sha256').update(WEBHOOK_SECRET).digest();
    return crypto.timingSafeEqual(a, b);
};

// Rate Limiting Configurations
const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 300, // Limit each IP to 300 API requests per minute
    skip: (req) => req.url.includes('/webhook/email'), // Handled by webhookLimiter
    message: { error: 'Too many requests from this IP, please try again after a minute' },
    standardHeaders: true,
    legacyHeaders: false,
});

const webhookLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 60, // Strictly limit unauthenticated webhook probes
    skip: (req) => !!req.body && secretMatches(req.body.secret), // Never throttle verified Cloudflare Worker emails
    message: { error: 'Webhook rate limit exceeded' }
});

const globalSiteLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 600, // Allow high-concurrency browsing and multi-tab usage during surges
    skip: (req) => req.url.startsWith('/_next/') || req.url.includes('/webhook/email') || req.url.match(/\.(svg|png|jpg|jpeg|ico|json|xsl|txt|xml)$/),
    message: 'We have detected unusual traffic from your network. To prevent abuse, please wait a minute before accessing DisposeMail again.',
    standardHeaders: true,
    legacyHeaders: false,
});


// True for loopback, private, link-local, CGNAT, multicast and other non-public addresses.
function isPrivateAddress(ip) {
    if (net.isIPv4(ip)) {
        const [a, b] = ip.split('.').map(Number);
        return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) ||
            (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
            (a === 192 && b === 168) || (a === 192 && b === 0) || a >= 224;
    }
    const v6 = ip.toLowerCase();
    const mapped = v6.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateAddress(mapped[1]);
    return v6 === '::' || v6 === '::1' || v6.startsWith('fe80') || v6.startsWith('fc') || v6.startsWith('fd') || v6.startsWith('ff');
}

const app = next({ dev });
const handle = app.getRequestHandler();

// If JWT_SECRET is not configured, use a random per-process secret instead of a hardcoded one.
// Sessions then reset on restart, but tokens can never be forged from the public source code.
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(48).toString('hex');
if (!process.env.JWT_SECRET) console.warn('[Security] JWT_SECRET is not set; using a temporary random secret.');

app.prepare().then(async () => {
    // 1. Connect to MongoDB (Wait until connected so early requests don't crash)
    try {
        await connectDB();
    } catch (err) {
        console.error('Initial DB connection failed:', err.message);
    }

    const server = express();
    
    // SEC-FIX: Trust Cloudflare proxies so express-rate-limit 
    // doesn't block all global traffic as a single IP address
    server.set('trust proxy', 1);

    const httpServer = http.createServer(server);

    // Apply Global Site Limiter to everything
    server.use(globalSiteLimiter);

    // Domain move: legacy hosts 301 to CANONICAL_HOST (default disposemail.app; set CANONICAL_HOST=off to disable).
    // Machine endpoints stay reachable on the old host so the Cloudflare email worker, the
    // browser extension and live sockets keep working during the transition.
    const CANONICAL_HOST = (process.env.CANONICAL_HOST || 'disposemail.app').toLowerCase().replace(/^off$/, '');
    const LEGACY_HOSTS = new Set(['disposemail.xyz', 'www.disposemail.xyz', 'disposemail.co', 'www.disposemail.co', 'www.' + CANONICAL_HOST]);
    const KEEP_ON_LEGACY = /^\/(api|api-v1|x-feed|internal|socket\.io-live|\.well-known)(\/|\?|$)/;
    server.use((req, res, next) => {
        if (!CANONICAL_HOST) return next();
        const host = (req.headers.host || '').toLowerCase().replace(/:\d+$/, '');
        if (host !== CANONICAL_HOST && LEGACY_HOSTS.has(host) && !KEEP_ON_LEGACY.test(req.url)) {
            return res.redirect(301, 'https://' + CANONICAL_HOST + req.url);
        }
        next();
    });

    // SEO: Redirect www to non-www
    server.use((req, res, next) => {
        if (req.headers.host && req.headers.host.startsWith('www.')) {
            const cleanHost = req.headers.host.substring(4);
            return res.redirect(301, 'https://' + cleanHost + req.url);
        }
        next();
    });

    // SEO: Redirect all alternate sitemap URLs to official /sitemap.xml
    server.get(['/sitemap_index.xml', '/sitemap-index.xml', '/sitemap1.xml', '/sitemap_index.xml.gz'], (req, res) => {
        return res.redirect(301, 'https://disposemail.app/sitemap.xml');
    });

    server.use(cachePublicPages);

    // --- 1. CORE API WRAPPER ---
    server.use((req, res, next) => {
        // Secure Version Tracker
        res.setHeader('X-Server-Version', '1.0.12-SECURE');

        // Anti-Cache Headers for all API routes
        if (req.url.startsWith('/api') || req.url.startsWith('/x-feed')) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
        }

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        if (req.method === 'OPTIONS') return res.sendStatus(200);
        next();
    });

    // --- 2. PRIORITY FLAT ROUTES (No Routers) ---

    // Explicit Manifest
    const serveManifest = (req, res) => {
        const manifest = {
            "name": "DisposeMail", "short_name": "DisposeMail",
            "start_url": "/", "display": "standalone",
            "background_color": "#0a0a0a", "theme_color": "#2563eb",
            "icons": [{ "src": "/icon.svg", "sizes": "any", "type": "image/svg+xml" }]
        };
        res.setHeader('Content-Type', 'application/manifest+json');
        res.status(200).send(JSON.stringify(manifest));
    };
    server.get('/manifest.json', serveManifest);
    server.get('/site.webmanifest', serveManifest);

    // Flat API Handlers
    const getStatus = (req, res) => res.json({ status: 'running', version: '1.0.12-SECURE' });

    const getEmails = async (req, res) => {
        const address = req.query.address;
        if (!address) return res.status(400).json({ error: 'Missing address' });
        // Note: Auth for REST is handled by the random address itself (unguessable).
        // JWT is enforced on WebSockets where the real eavesdropping threat exists.
        const emails = await db.getEmailsForAddress(address.toLowerCase());
        res.json(emails);
    };

    const handleRead = async (req, res) => {
        const id = req.body.id || req.query.id;
        await db.markEmailAsRead(id);
        res.json({ success: true });
    };

    const handleWebhook = async (req, res) => {
        console.log(`[WEBHOOK] Incoming request at ${new Date().toISOString()}`);
        const { id, to, from, subject, text, html, raw, secret } = req.body;

        if (!secretMatches(secret)) {
            console.error('[WEBHOOK] AUTH FAILURE');
            return res.status(401).json({ error: 'Auth failed' });
        }

        if (typeof to !== 'string' || !to) return res.status(400).json({ error: 'Missing recipient' });

        console.log(`[WEBHOOK] Incoming message ID=${id}`);

        // Use provided ID or generate new one (Idempotency)
        const finalId = id || uuidv4();
        let finalHtml = html || '';
        let finalText = text || '';
        let finalSubject = subject || '(No Subject)';
        let attachments = [];

        // IF RAW MIME IS PROVIDED, PARSE IT PROPERLY
        if (raw) {
            console.log(`[WEBHOOK] Parsing Raw MIME (${raw.length} bytes)`);
            try {
                const { simpleParser } = require('mailparser');
                const parsed = await simpleParser(raw);
                finalHtml = parsed.html || parsed.textAsHtml || '';
                finalText = parsed.text || '';
                finalSubject = parsed.subject || finalSubject;
                attachments = (parsed.attachments || []).map(att => ({
                    filename: att.filename || 'attachment.dat',
                    contentType: att.contentType,
                    size: att.size,
                    checksum: att.checksum
                }));
            } catch (err) {
                console.error('[WEBHOOK] MIME Parsing Error:', err);
            }
        }

        const saved = await db.saveEmail({
            id: finalId,
            address: to.toLowerCase(),
            from_address: from,
            subject: finalSubject,
            text: finalText,
            html: sanitizeHtml(finalHtml),
            raw: raw,
            attachments: attachments,
            received_at: Date.now()
        });

        // Null guard: if save failed, use the raw data for socket emit (strip oversized raw > 150KB from WebSocket frame)
        const baseEmit = saved || { id: finalId, address: to.toLowerCase(), from_address: from, subject: finalSubject, text: finalText, is_read: false, received_at: Date.now() };
        const emailToEmit = { ...baseEmit };
        if (emailToEmit.raw && emailToEmit.raw.length > 150 * 1024) {
            delete emailToEmit.raw;
        }
        console.log(`[WEBHOOK] Email ${emailToEmit.id} stored`);
        io.to(to.toLowerCase()).emit('new-email', emailToEmit);
        sendNewMailPush(to.toLowerCase(), from, finalSubject);
        res.json({ success: true, id: emailToEmit.id });
    };

    // --- PUSH NOTIFICATIONS (mobile app) ---
    // Fire-and-forget: must never block or fail the webhook response.
    async function sendNewMailPush(address, fromAddress, subject) {
        try {
            const tokens = await getPushTokensForAddress(address);
            if (!tokens.length) return;

            const messages = tokens.map((to) => ({
                to,
                sound: 'default',
                title: `New mail from ${fromAddress}`,
                body: subject || '(No Subject)',
                data: { address },
            }));

            await fetch('https://exp.host/--/api/v2/push/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(messages),
            });
        } catch (err) {
            console.error('[Push] Failed to send new-mail push:', err.message);
        }
    }

    // --- SESSION GENERATION (NEW) ---
    server.post('/api/session/generate', express.json(), (req, res) => {
        const { email } = req.body || {};
        if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email)) {
            return res.status(400).json({ error: 'Valid email required' });
        }
        
        const token = jwt.sign({ email: email.toLowerCase() }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    });

    // Binding to ALL possible prefixes
    const prefixes = ['/api', '/api-v1', '/x-feed', '/internal'];
    prefixes.forEach(p => {
        server.use(`${p}/`, apiLimiter); // Apply general API rate limiting

        server.get(`${p}/status`, getStatus);
        server.get(`${p}/emails`, getEmails);
        server.all(`${p}/emails/read`, express.json(), handleRead);
        server.all(`${p}/emails/unread`, express.json(), async (req, res) => {
            await db.markEmailAsUnread(req.body.id || req.query.id);
            res.json({ success: true });
        });
        server.delete(`${p}/emails/delete`, express.json(), async (req, res) => {
            const success = await db.deleteEmailById(req.body.id);
            res.json({ success });
        });
        server.delete(`${p}/emails/burn`, express.json(), async (req, res) => {
            const address = (req.body.address || req.query.address || '').toLowerCase();
            if (!address) return res.status(400).json({ error: 'Address required' });
            const success = await db.deleteEmailsForAddress(address);
            res.json({ success });
        });
        server.post(`${p}/webhook/email`, express.json({ limit: '10mb' }), webhookLimiter, handleWebhook);

        server.get(`${p}/emails/attachment`, async (req, res) => {
            const { id, checksum } = req.query;
            if (!id || !checksum) return res.status(400).send('Missing params');

            const email = await db.getEmailById(id);
            if (!email || !email.raw) return res.status(404).send('Email/Raw source not found');

            try {
                const { simpleParser } = require('mailparser');
                const parsed = await simpleParser(email.raw);
                const attachment = parsed.attachments.find(a => a.checksum === checksum);

                if (!attachment) return res.status(404).send('Attachment not found');

                // Standardized headers for reliable binary streaming
                res.attachment(attachment.filename || 'attachment');
                res.setHeader('Content-Type', attachment.contentType || 'application/octet-stream');
                res.setHeader('Content-Length', attachment.size);
                res.send(attachment.content);
            } catch (err) {
                console.error('Attachment download error:', err);
                res.status(500).send('Internal Server Error');
            }
        });

        // --- 4.5 IMAGE PROXY (Anti-Tracking) ---
        server.get(`${p}/proxy-image`, async (req, res) => {
            const { url } = req.query;
            if (!url || typeof url !== 'string') return res.status(400).send('Missing image URL');

            try {
                // 1. Strict Protocol Check
                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                    return res.status(400).send('Invalid URL protocol. Only http and https are allowed.');
                }

                // 2. Resolve the host and refuse anything that points at a private/internal address (SSRF).
                //    Redirects are followed manually so every hop is re-checked.
                let currentUrl = new URL(url);
                let proxyReq;
                for (let hop = 0; hop <= 3; hop++) {
                    if (currentUrl.protocol !== 'http:' && currentUrl.protocol !== 'https:') {
                        return res.status(400).send('Invalid URL protocol.');
                    }
                    const host = currentUrl.hostname.replace(/^\[|\]$/g, '').toLowerCase();
                    const addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true });
                    if (!addrs.length || addrs.some(a => isPrivateAddress(a.address))) {
                        console.warn('[ImageProxy] BLOCKED request to private or unresolvable host');
                        return res.status(403).send('Forbidden: Internal or private network addresses are not allowed.');
                    }

                    proxyReq = await fetch(currentUrl, {
                        method: 'GET',
                        redirect: 'manual',
                        headers: {
                            'User-Agent': 'Mozilla/5.0 (compatible; ImageProxy/1.1; +https://disposemail.app)',
                            'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8'
                        },
                        signal: AbortSignal.timeout(5000)
                    });

                    if (proxyReq.status >= 300 && proxyReq.status < 400 && proxyReq.headers.get('location')) {
                        currentUrl = new URL(proxyReq.headers.get('location'), currentUrl);
                        continue;
                    }
                    break;
                }
                if (!proxyReq || (proxyReq.status >= 300 && proxyReq.status < 400)) {
                    return res.status(502).send('Too many redirects');
                }

                if (!proxyReq.ok) {
                    return res.status(proxyReq.status).send('External image fetch failed');
                }

                // 4. Content-Type Validation (Prevent CSRF-like attacks/Amplification)
                const contentType = proxyReq.headers.get('content-type') || '';
                if (!contentType.toLowerCase().startsWith('image/')) {
                    console.error('[ImageProxy] Rejected non-image content type:', contentType);
                    return res.status(400).send('Invalid response content-type: must be an image.');
                }

                res.setHeader('Content-Type', contentType);
                // Cache perfectly for 1 hour to reduce server load
                res.setHeader('Cache-Control', 'public, max-age=3600');

                // 5. Stream the response directly to the client (using Buffer safely)
                const declared = Number(proxyReq.headers.get('content-length') || 0);
                if (declared > 5 * 1024 * 1024) return res.status(413).send('Image too large');
                const arrayBuffer = await proxyReq.arrayBuffer();
                if (arrayBuffer.byteLength > 5 * 1024 * 1024) return res.status(413).send('Image too large');
                res.send(Buffer.from(arrayBuffer));
            } catch (err) {
                console.error('[ImageProxy] Fetch error:', err.message);
                res.status(500).send('Proxy Error');
            }
        });

        // Rescue Endpoint (Phase 14)
        server.post(`${p}/rescue`, express.json(), async (req, res) => {
            const { emails, secret } = req.body;
            if (!secretMatches(secret)) return res.status(401).json({ error: 'Auth failed' });
            if (!Array.isArray(emails)) return res.status(400).json({ error: 'emails must be an array' });

            const { simpleParser } = require('mailparser');

            const results = [];
            for (const e of emails) {
                let finalHtml = e.html || '';
                let finalText = e.text || '';
                let finalSubject = e.subject || '(No Subject)';
                let attachments = [];

                if (e.raw) {
                    try {
                        const parsed = await simpleParser(e.raw);
                        finalHtml = parsed.html || parsed.textAsHtml || '';
                        finalText = parsed.text || '';
                        finalSubject = parsed.subject || finalSubject;
                        attachments = (parsed.attachments || []).map(att => ({
                            filename: att.filename || 'attachment.dat',
                            contentType: att.contentType,
                            size: att.size,
                            checksum: att.checksum
                        }));
                    } catch (err) {
                        console.error('Rescue MIME Error:', err);
                    }
                }

                const data = {
                    ...e,
                    id: e.id || uuidv4(),
                    received_at: e.timestamp || Date.now(),
                    html: finalHtml,
                    text: finalText,
                    subject: finalSubject,
                    raw: e.raw,
                    attachments: attachments
                };
                results.push(await db.saveEmail(data));
            }
            res.json({ success: true, count: results.length });
        });
    });

    // --- 5. CLEANUP (Every 5 Minutes) ---
    setInterval(() => {
        try {
            db.cleanupOldEmails();
        } catch (err) {
            console.error("[DB] Error during periodic cleanup:", err.message);
        }
    }, 5 * 60 * 1000);

    // --- 6. AUTO INDEXER (Every 12 Hours) ---
    // Runs purely in the background to slowly drip URLs to Google
    setInterval(() => {
        try {
            const runIndexer = require('./scripts/auto_indexer');
            runIndexer();
        } catch (err) {
            console.error("[AutoIndexer] Failed to execute:", err.message);
        }
    }, 12 * 60 * 60 * 1000);

    // Run indexer once 1 minute after server start
    setTimeout(() => {
        try {
            const runIndexer = require('./scripts/auto_indexer');
            runIndexer();
        } catch (err) {
            console.error("[AutoIndexer] Failed to execute initial run:", err.message);
        }
    }, 60 * 1000);

    // --- 3. SOCKET.IO ---
    const io = new SocketIOServer(httpServer, {
        path: '/socket.io-live',
        pingTimeout: 120000,
        pingInterval: 30000,
        cors: { origin: "*" }
    });

    // Basic WebSocket connection rate limiter
    const connectionLimits = new Map();
    setInterval(() => connectionLimits.clear(), 60000); // Clear every minute

    // Token Ownership Map for Socket Rooms (Anti-Eavesdropping)
    const roomTokens = new Map();
    // Periodically purge room tokens to prevent memory leaks in production
    setInterval(() => {
        if (roomTokens.size > 50000) roomTokens.clear();
    }, 24 * 60 * 60 * 1000); 

    io.on('connection', (socket) => {
        // SEC-FIX: Read true IP behind Cloudflare/Nginx instead of the proxy server's IP
        const ip = socket.handshake.headers['cf-connecting-ip'] || 
                   (socket.handshake.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() || 
                   socket.handshake.address || 
                   socket.conn.remoteAddress || 
                   'unknown';
                  
        const currentCount = connectionLimits.get(ip) || 0;

        if (currentCount > 30) {
            console.warn(`[Socket.io] Blocked connection from ${ip} (Rate Limit)`);
            socket.disconnect(true);
            return;
        }

        connectionLimits.set(ip, currentCount + 1);

        socket.on('join-room', (data) => {
            if (!data) return;
            const email = typeof data === 'string' ? data.toLowerCase() : data.email?.toLowerCase();
            const token = typeof data === 'object' ? data.token : null;

            if (!email || !token) {
                console.warn(`[Socket.io] Join attempt Refused: Missing Email or Token`);
                return;
            }

            // SEC-FIX: Cryptographic JWT Verification for Socket Rooms
            try {
                const decoded = jwt.verify(token, JWT_SECRET);
                if (decoded.email !== email) {
                    console.warn('[Socket.io] SEC-ALERT: token/email mismatch');
                    return;
                }
                
                socket.join(email);
                console.log('[Socket.io] Verified owner joined a room');
            } catch (err) {
                console.warn('[Socket.io] SEC-ALERT: invalid JWT');
            }
        });
    });

    // --- 4. NEXT.JS CATCH-ALL ---
    server.all('*', (req, res) => {
        // Whitelist all Next.js App Router API routes (app/api/*)
        // Add new routes here as they are created
        const nextJsApiRoutes = ['/api/contact', '/api/ip', '/api/breach', '/api/notes', '/api/diag', '/api/session', '/api/push'];
        
        if (nextJsApiRoutes.some(route => req.url.startsWith(route))) {
            return handle(req, res);
        }

        if (req.url.startsWith('/api/') || req.url.startsWith('/x-feed/')) {
            return res.status(404).json({ error: 'Endpoint Not Found', path: req.url, note: "Nuclear Catch-all" });
        }
        return handle(req, res);
    });

    httpServer.listen(PORT, '0.0.0.0', () => {
        console.log(`> Nuclear Ready on port ${PORT}`);
        if (!WEBHOOK_SECRET) {
            console.warn('[Security] WEBHOOK_SECRET is not set: incoming email webhooks will be rejected until it is configured.');
        }
    });
});
