// Finds the verification code in an email. Returns null rather than guessing: a number
// only counts when a word such as "code" or "OTP" appears near it.
(function (root) {
    const KEYWORD = /code|otp|pin\b|passcode|verif|confirm|one[- ]time|c[oó]digo|код|验证码|校验码/i;
    // 123456, 123-456, 123 456, or an upper-case mix of letters and digits such as A7K9Q2
    const CANDIDATE = /(?<![\w.,\/#$€£-])(\d{3}[- ]\d{3}|\d{4,8}|(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{5,8})(?![\w\/%-]|[.,]\d)/g;
    const REACH = 80;

    function plainText(html) {
        return String(html || '')
            .replace(/<(style|script|head)\b[\s\S]*?<\/\1>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&');
    }

    function extractCode(email) {
        const body = email.text && email.text.trim() ? email.text : plainText(email.html);
        const content = `${email.subject || ''}\n${body}`
            .replace(/https?:\/\/\S+/g, ' ')
            .replace(/\s+/g, ' ')
            .slice(0, 5000);

        let best = null;
        for (const match of content.matchAll(CANDIDATE)) {
            const before = content.slice(Math.max(0, match.index - REACH), match.index);
            const after = content.slice(match.index + match[0].length, match.index + match[0].length + REACH);
            // A copyright sign starts the footer: a keyword above it says nothing about numbers below
            const nearby = before.slice(before.lastIndexOf('©') + 1);
            const leading = [...nearby.matchAll(new RegExp(KEYWORD.source, 'gi'))].pop();
            const trailing = after.match(KEYWORD);
            if (!leading && !trailing) continue;
            if (/(©|\(c\)|copyright)\s*$/i.test(before)) continue;
            // "© 2027" and similar are years unless the keyword sits right beside them
            const distance = Math.min(leading ? nearby.length - leading.index : REACH, trailing ? trailing.index + 1 : REACH);
            if (/^(19|20)\d\d$/.test(match[0]) && distance > 20) continue;
            if (!best || distance < best.distance) best = { code: match[0], distance };
        }
        return best ? best.code.replace(/[- ]/g, '') : null;
    }

    root.extractCode = extractCode;
    if (typeof module !== 'undefined') module.exports = { extractCode };
})(typeof globalThis !== 'undefined' ? globalThis : this);
