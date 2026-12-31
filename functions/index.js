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
 * seoPages: the ad pages (/item/<id>), their preview images and /sitemap.xml for
 * search engines and link previews (see seoPages.js). Firebase Hosting sends those
 * paths here (firebase.json), so deploy functions before or with hosting:
 *   firebase deploy --only functions,hosting
 * When asked for SITE_URL, enter the site's main address, e.g. https://agoza.et
 *
 * Cloud Functions need Firebase's pay-as-you-go (Blaze) plan.
 */
import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret, defineString } from 'firebase-functions/params';
import { handle, parseOrigins } from './aiProxy.js';
import { handle as handleSeo } from './seoPages.js';

const GEMINI_API_KEY = defineSecret('GEMINI_API_KEY');
const ALLOWED_ORIGINS = defineString('ALLOWED_ORIGINS', {
  description: 'Website addresses allowed to call the AI proxy, comma separated',
});
const SITE_URL = defineString('SITE_URL', {
  description: "The site's main address for search engines and link previews, e.g. https://agoza.et",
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

export const seoPages = onRequest(
  { region: 'europe-west1', maxInstances: 5, timeoutSeconds: 15, memory: '256MiB' },
  async (req, res) => {
    const out = await handleSeo(
      { method: req.method, path: req.path, query: req.query },
      { siteUrl: SITE_URL.value(), projectId: process.env.GCLOUD_PROJECT || '' }
    );
    res.set(out.headers);
    res.status(out.status).send(out.body);
  }
);
