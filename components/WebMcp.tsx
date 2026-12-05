'use client';

import { useEffect } from 'react';

// Registers a few stateless, client-side tools for in-browser AI agents through WebMCP
// (navigator.modelContext). Nothing here reads the visitor's inbox or sends data anywhere.
type ModelContext = {
    registerTool: (tool: {
        name: string;
        description: string;
        inputSchema: object;
        execute: (input: Record<string, unknown>) => Promise<{ content: { type: 'text'; text: string }[] }>;
    }) => unknown;
};

const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] });

function randomIndex(max: number): number {
    const limit = Math.floor(0x100000000 / max) * max;
    const buf = new Uint32Array(1);
    do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
}

export function WebMcp() {
    useEffect(() => {
        const mc = (navigator as unknown as { modelContext?: ModelContext }).modelContext;
        if (!mc || typeof mc.registerTool !== 'function') return;
        try {
            mc.registerTool({
                name: 'list_disposemail_tools',
                description: 'List the free tools on DisposeMail with their URLs. The disposable email inbox is on the homepage and is free; there are no paid plans.',
                inputSchema: { type: 'object', properties: {} },
                execute: async () => text(JSON.stringify([
                    { name: 'Disposable email inbox (deleted after one hour, receive-only)', url: location.origin + '/' },
                    { name: 'Secure Notes (encrypted in the browser, destroyed after one read)', url: location.origin + '/secure-notes' },
                    { name: 'Password and passphrase generator', url: location.origin + '/password-generator' },
                    { name: 'Data breach checker', url: location.origin + '/data-breach-checker' },
                    { name: 'Email DNS and MX lookup', url: location.origin + '/domain-checker' },
                    { name: 'IP address lookup', url: location.origin + '/ip-lookup' },
                    { name: 'UUID generator', url: location.origin + '/uuid-generator' },
                ])),
            });
            mc.registerTool({
                name: 'generate_uuid_v4',
                description: 'Generate a random version 4 UUID in the browser.',
                inputSchema: { type: 'object', properties: {} },
                execute: async () => text(crypto.randomUUID()),
            });
            mc.registerTool({
                name: 'generate_password',
                description: 'Generate a random password in the browser with a cryptographically secure generator. Nothing is sent to a server.',
                inputSchema: {
                    type: 'object',
                    properties: { length: { type: 'integer', minimum: 8, maximum: 128, description: 'Password length (default 20)' } },
                },
                execute: async (input) => {
                    const n = Math.min(128, Math.max(8, Number(input?.length) || 20));
                    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+';
                    let out = '';
                    for (let i = 0; i < n; i++) out += chars[randomIndex(chars.length)];
                    return text(out);
                },
            });
        } catch {
            /* WebMCP is optional; ignore registration errors */
        }
    }, []);
    return null;
}
