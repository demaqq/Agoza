/**
 * Translations for the subscription plans (plan cards, checkout, FAQ).
 * English comes from `data/plansData.ts` and `PLANS_UI.en`; other languages
 * override field by field and fall back to English when something is missing.
 */
import type { Language, SubscriptionPlan } from '../types';
import { deepMerge, type DeepPartial } from './ui';
import { getLoadedLocale } from './locales';

export interface PlansUi {
  modalTitle: string; modalSub: string;
  pageBadge: string; pageTitle: string; pageSub: string;
  currentLabel: string; currentActive: string;
  checkoutTitle: string; amountDue: string; perMonth: string; cancel: string;
  payLabel: string; instant: string; cbeApp: string; card: string; awashApp: string;
  accountLabel: string; accountPlaceholder: string;
  processing: string; activate: string; activated: string;
  recommended: string; fullFeatures: string; freeForever: string;
  unlimited: string; listings: string; photos: string; feeFree: string;
  labelListings: string; labelPhotos: string; labelFee: string; labelBoost: string;
  featuresIncluded: string; currentBtn: string;
  upgradePro: string; upgradeStarter: string; switchFree: string;
  matrixTitle: string; matrixSub: string; colFeature: string;
  rowListings: string; rowPhotos: string; rowBadge: string; rowFee: string; rowBoost: string; rowSupport: string;
  footerPay: string; close: string; demo: string;
  faqTitle: string; q1: string; a1: string; q2: string; a2: string; q3: string; a3: string;
  guaranteeTitle: string; guaranteeBody: string; postAd: string; back: string;
  comingSoon: string; comingSoonNote: string;
}

export interface PlanText {
  name: string; headline: string; badge: string; visibilityBoost: string; supportLevel: string; features: string[];
}

const ui_en: PlansUi = {
  modalTitle: 'Seller plans & pricing', modalSub: 'Simple monthly plans for sellers and merchants across Ethiopia.',
  pageBadge: 'Plans & pricing', pageTitle: 'Choose the plan that fits your business',
  pageSub: 'From occasional sellers to high-volume merchants, pick a monthly plan and switch whenever you like.',
  currentLabel: 'Your current plan:', currentActive: '{plan} plan',
  checkoutTitle: 'Upgrade to {name}', amountDue: 'Amount due:', perMonth: '/ month', cancel: 'Cancel',
  payLabel: 'Choose a payment method', instant: 'Instant', cbeApp: 'CBE app', card: 'Visa / Mastercard', awashApp: 'Awash app',
  accountLabel: 'Phone number or wallet account', accountPlaceholder: '+251 9… / 09…',
  processing: 'Processing payment via {method}…', activate: 'Activate {name} · {price}', activated: 'Plan activated: {name}',
  recommended: 'Recommended', fullFeatures: 'Full features', freeForever: 'free forever',
  unlimited: 'Unlimited', listings: '{count} listings', photos: '{count} photos', feeFree: '0% free',
  labelListings: 'Listings', labelPhotos: 'Photos', labelFee: 'Protection fee', labelBoost: 'Visibility',
  featuresIncluded: 'What\'s included:', currentBtn: 'Your current plan',
  upgradePro: 'Upgrade to Pro ({price}/mo)', upgradeStarter: 'Upgrade to Starter ({price}/mo)', switchFree: 'Switch to Free',
  matrixTitle: 'Compare plans', matrixSub: 'Free, Starter and Pro side by side.', colFeature: 'Feature',
  rowListings: 'Active listings', rowPhotos: 'Photos per item', rowBadge: 'Seller badge', rowFee: 'Protection fee', rowBoost: 'Visibility', rowSupport: 'Support',
  footerPay: 'Pay with Telebirr, CBE Birr, Chapa or Awash Bank. Switch or cancel any time.', close: 'Close',
  demo: 'Demo mode: plans activate instantly and no real payment is taken.',
  faqTitle: 'Frequently asked questions',
  q1: 'Can I upgrade or downgrade any time?', a1: 'Yes. You can switch between Free, Starter and Pro at any time. Changes apply immediately.',
  q2: 'How are my photos protected?', a2: 'Every photo you upload is stamped with the Agoza mark, so buyers can see the item clearly while your pictures stay yours.',
  q3: 'How do I pay with Telebirr or CBE Birr?', a3: 'Enter your phone number or wallet ID and confirm. Your plan is activated once the payment is confirmed.',
  comingSoon: "Coming soon", comingSoonNote: "Paid plans are coming soon. For now, every seller uses the Free plan.",
  guaranteeTitle: "Safe trading", guaranteeBody: "Meet at a public place and check the item before you pay. Agoza does not hold payments yet.",
  postAd: '+ Post an ad now', back: 'Back to marketplace',
};





export const PLANS_UI: { en: PlansUi } = { en: ui_en };

export function getPlanText(plan: SubscriptionPlan, lang: Language): PlanText {
  const base: PlanText = {
    name: plan.name, headline: plan.headline, badge: plan.badge,
    visibilityBoost: plan.visibilityBoost, supportLevel: plan.supportLevel,
    features: plan.features.map((f) => f.text),
  };
  if (lang === 'en') return base;
  const o = getLoadedLocale(lang)?.planText[plan.id];
  if (!o) return base;
  const features = o.features && o.features.length === base.features.length ? (o.features as string[]) : base.features;
  return { ...base, ...(o as Partial<PlanText>), features };
}

export function getPlansUi(lang: Language): PlansUi {
  const pack = lang === 'en' ? undefined : getLoadedLocale(lang);
  return pack ? deepMerge(PLANS_UI.en, pack.plansUi) : PLANS_UI.en;
}
