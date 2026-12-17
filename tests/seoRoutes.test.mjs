import { test } from 'node:test';
import assert from 'node:assert/strict';
import robots from '../src/app/robots.ts';
import sitemap from '../src/app/sitemap.ts';

test('robots.ts: permite rastreo público, bloquea /admin y /api y apunta al sitemap', () => {
  const cfg = robots();
  const rule = Array.isArray(cfg.rules) ? cfg.rules[0] : cfg.rules;
  assert.equal(rule.allow, '/');
  assert.ok(Array.isArray(rule.disallow));
  assert.ok(rule.disallow.includes('/admin'));
  assert.ok(rule.disallow.includes('/api'));
  assert.equal(cfg.sitemap, 'https://esperanzalaguna.com/sitemap.xml');
});

test('sitemap.ts: genera rutas estáticas y productos publicados dinámicos', async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify([
        { id: 'prod-1', updatedAt: '2026-12-01T00:00:00Z', isPublished: true },
        { id: 'prod-hidden', isPublished: false },
      ]),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );

  try {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    assert.ok(urls.includes('https://esperanzalaguna.com'));
    assert.ok(urls.includes('https://esperanzalaguna.com/catalogo'));
    assert.ok(urls.includes('https://esperanzalaguna.com/products/prod-1'));
    assert.ok(!urls.includes('https://esperanzalaguna.com/products/prod-hidden'));
  } finally {
    globalThis.fetch = origFetch;
  }
});
