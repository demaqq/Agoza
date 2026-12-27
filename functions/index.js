/**
 * Agoza Cloud Functions.
 *
 * geminiProxy: calls Gemini with a server-side key so the key never ships in
 * the website's JavaScript.
 *
 * Setup (once):
 *   cd functions && npm install
 *   firebase functions:secrets:set GEMINI_API_KEY
 *   firebase deploy --only functions
 * When asked for ALLOWED_ORIGINS, enter the site's addresses, comma separated,
 * e.g. https://agoza.et,https://www.agoza.et
 * Then set VITE_AI_PROXY_URL in the website's .env to the function's URL.
 *
 * Cloud Functions need Firebase's pay-as-you-go (Blaze) plan.
 */
import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret, defineString } from 'firebase-functions/params';
import { handle, parseOrigins } from './aiProxy.js';

const GEMINI_API_KEY = defineSecret('GEMINI_API_KEY');
const ALLOWED_ORIGINS = defineString('ALLOWED_ORIGINS', {
  description: 'Website addresses allowed to call the AI proxy, comma separated',
});

export const geminiProxy = onRequest(
  { region: 'europe-west1', secrets: [GEMINI_API_KEY], maxInstances: 5, timeoutSeconds: 30, memory: '256MiB' },
  async (req, res) => {
    const out = await handle(
      { method: req.method, headers: req.headers, body: req.body, ip: req.ip },
      { apiKey: GEMINI_API_KEY.value(), allowedOrigins: parseOrigins(ALLOWED_ORIGINS.value()) }
    );
    res.set(out.headers);
    if (out.status === 204) return void res.status(204).send('');
    res.status(out.status).json(out.body);
  }
);
