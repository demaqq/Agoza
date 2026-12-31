import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle, validate, parseOrigins, RATE_LIMIT } from '../aiProxy.js';

const origin = 'https://agoza.example';
const deps = (fetchImpl) => ({ apiKey: 'k', allowedOrigins: [origin], fetchImpl });
const ok = async () => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: 'hi' }] } }] }) });
let ipN = 0;
const req = (over = {}) => ({ method: 'POST', headers: { origin }, body: { prompt: 'p' }, ip: `ip${ipN++}`, ...over });

test('rejects other origins', async () => {
  const r = await handle(req({ headers: { origin: 'https://evil.example' } }), deps(ok));
  assert.equal(r.status, 403);
  assert.equal(r.headers['Access-Control-Allow-Origin'], undefined);
});

test('answers preflight', async () => {
  const r = await handle(req({ method: 'OPTIONS' }), deps(ok));
  assert.equal(r.status, 204);
  assert.equal(r.headers['Access-Control-Allow-Origin'], origin);
});

test('returns text and keeps the key in a header, not the URL', async () => {
  let seen;
  const f = async (url, init) => { seen = { url, init }; return ok(); };
  const r = await handle(req(), deps(f));
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { text: 'hi' });
  assert.ok(!seen.url.includes('key='));
  assert.equal(seen.init.headers['x-goog-api-key'], 'k');
});

test('caps output tokens and checks input', () => {
  assert.equal(validate({ prompt: 'x', maxOutputTokens: 99999 }).value.maxOutputTokens, 1024);
  assert.ok(validate({ prompt: '' }).error);
  assert.ok(validate({ prompt: 'x'.repeat(5000) }).error);
  assert.ok(validate({ prompt: 'x', systemPrompt: 5 }).error);
});

test('rate limits one address', async () => {
  const ip = 'same';
  let last;
  for (let i = 0; i <= RATE_LIMIT.max; i++) last = await handle(req({ ip }), deps(ok));
  assert.equal(last.status, 429);
});

test('hides upstream error text', async () => {
  const r = await handle(req(), deps(async () => ({ ok: false, status: 400, text: async () => 'secret detail' })));
  assert.equal(r.status, 502);
  assert.ok(!JSON.stringify(r.body).includes('secret'));
});

test('parses origins', () => {
  assert.deepEqual(parseOrigins(' https://a.et/, https://b.et ,'), ['https://a.et', 'https://b.et']);
});
