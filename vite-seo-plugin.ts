/**
 * Build-time SEO for Agoza.
 *
 * - Fills __SITE_URL__ in index.html with VITE_APP_URL (e.g. https://agoza.et).
 *   When VITE_APP_URL is missing or not an http(s) address, the tags that need an
 *   absolute address (canonical, hreflang, og:url, og:image, the JSON-LD block) are
 *   left out rather than published with a placeholder.
 * - Writes robots.txt, pointing at /sitemap.xml when the address is known. The
 *   sitemap itself is made on request by functions/seoPages.js from the live ads.
 */
import type { Plugin } from 'vite';

const TOKEN = '__SITE_URL__';

/** A usable site address without a trailing slash, or '' when none is set. */
export function siteUrlFrom(value: string | undefined): string {
  if (!value) return '';
  try {
    const u = new URL(value.trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    return u.origin;
  } catch {
    return '';
  }
}

export function resolveSiteUrl(html: string, siteUrl: string): string {
  if (siteUrl) return html.split(TOKEN).join(siteUrl);
  return html
    .replace(/[ \t]*<script\b[^>]*>(?:(?!<\/script>)[\s\S])*__SITE_URL__[\s\S]*?<\/script>\n?/g, '')
    .replace(/[ \t]*<(?:link|meta)\b[^>]*__SITE_URL__[^>]*>\n?/g, '');
}

export function robotsTxt(siteUrl: string): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (siteUrl) lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
  return lines.join('\n') + '\n';
}

export function agozaSeo(): Plugin {
  let siteUrl = '';
  let warned = false;
  return {
    name: 'agoza-seo',
    configResolved(config) {
      siteUrl = siteUrlFrom(config.env.VITE_APP_URL);
      if (!siteUrl && config.command === 'build' && !warned) {
        warned = true;
        config.logger.warn(
          '[agoza-seo] VITE_APP_URL is not set to the site address (e.g. https://agoza.et): ' +
            'canonical, hreflang, og:url and the sitemap line are left out of this build.'
        );
      }
    },
    transformIndexHtml(html) {
      return resolveSiteUrl(html, siteUrl);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(siteUrl) });
    },
  };
}
