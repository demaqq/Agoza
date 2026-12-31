/**
 * Request handling for the Gemini proxy, kept free of Firebase imports so it
 * can be tested with plain Node (`npm test`).
 *
 * The browser sends { prompt, systemPrompt?, temperature?, maxOutputTokens? }.
 * The Gemini API key stays on the server; the model and limits are fixed here.
 */

export const MODEL = 'gemini-2.5-flash';
export const MAX_PROMPT_CHARS = 4000;
export const MAX_SYSTEM_CHARS = 1000;
export const MAX_OUTPUT_TOKENS = 1024;
export const RATE_LIMIT = { windowMs: 60_000, max: 20 };

const hits = new Map(); // ip -> { start, count } (per function instance)

export function rateLimited(ip, now = Date.now()) {
  const h = hits.get(ip);
  if (!h || now - h.start > RATE_LIMIT.windowMs) {
    hits.set(ip, { start: now, count: 1 });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  h.count += 1;
  return h.count > RATE_LIMIT.max;
}

export function parseOrigins(value) {
  return String(value || '')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
}

export function validate(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request body.' };
  const { prompt, systemPrompt, temperature, maxOutputTokens } = body;
  if (typeof prompt !== 'string' || !prompt.trim()) return { error: 'prompt is required.' };
  if (prompt.length > MAX_PROMPT_CHARS) return { error: 'prompt is too long.' };
  if (systemPrompt != null && (typeof systemPrompt !== 'string' || systemPrompt.length > MAX_SYSTEM_CHARS))
    return { error: 'systemPrompt is invalid.' };
  const t = typeof temperature === 'number' && temperature >= 0 && temperature <= 1 ? temperature : 0.7;
  const m = Number.isInteger(maxOutputTokens) && maxOutputTokens > 0 ? Math.min(maxOutputTokens, MAX_OUTPUT_TOKENS) : 512;
  return { value: { prompt, systemPrompt: systemPrompt || undefined, temperature: t, maxOutputTokens: m } };
}

/**
 * @param {{method:string, headers:Record<string,string|undefined>, body:any, ip?:string}} req
 * @param {{apiKey:string, allowedOrigins:string[], fetchImpl?:typeof fetch}} deps
 * @returns {Promise<{status:number, headers:Record<string,string>, body:any}>}
 */
export async function handle(req, deps) {
  const origin = (req.headers.origin || '').replace(/\/$/, '');
  const allowed = deps.allowedOrigins.includes(origin);
  const headers = { Vary: 'Origin' };
  if (allowed) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '3600';
  }
  if (!allowed) return { status: 403, headers, body: { error: 'Origin not allowed.' } };
  if (req.method === 'OPTIONS') return { status: 204, headers, body: '' };
  if (req.method !== 'POST') return { status: 405, headers, body: { error: 'Use POST.' } };
  if (rateLimited(req.ip || 'unknown')) return { status: 429, headers, body: { error: 'Too many requests. Try again in a minute.' } };

  const v = validate(req.body);
  if (v.error) return { status: 400, headers, body: { error: v.error } };
  const { prompt, systemPrompt, temperature, maxOutputTokens } = v.value;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature, maxOutputTokens },
  };
  if (systemPrompt) payload.systemInstruction = { parts: [{ text: systemPrompt }] };

  const doFetch = deps.fetchImpl || fetch;
  let res;
  try {
    res = await doFetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': deps.apiKey },
      body: JSON.stringify(payload),
    });
  } catch {
    return { status: 502, headers, body: { error: 'AI service unreachable.' } };
  }
  if (!res.ok) return { status: 502, headers, body: { error: `AI service error (${res.status}).` } };
  let data;
  try {
    data = await res.json();
  } catch {
    return { status: 502, headers, body: { error: 'AI service sent an unreadable reply.' } };
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return { status: 200, headers, body: { text } };
}
