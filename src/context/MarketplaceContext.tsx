import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Collectible,
  CollectibleCategory,
  Currency,
  Language,
  Theme,
  ItemRarity,
  HistoricalEraPeriod,
  TradeOffer,
  EscrowTransaction,
  ChatThread,
  ChatMessage,
  ActivityItem,
  AlertNotification,
  AlertSettings,
  SellerReview,
  PlanTier,
  SubscriptionPlan,
  UserAccount,
} from '../types';
import { getPlanById } from '../data/plansData';
import { PAYMENTS_ENABLED } from '../config/features';
import {
  INITIAL_COLLECTIBLES,
  INITIAL_OFFERS,
  INITIAL_ESCROW_ORDERS,
  INITIAL_CHAT_THREADS,
  INITIAL_ACTIVITIES,
  INITIAL_ALERTS,
  INITIAL_REVIEWS,
} from '../data/mockData';
import { getTranslations, fmt, Translations } from '../i18n/translations';
import { initialLanguage, isLocaleReady, loadLocale } from '../i18n/locales';
import { checkSafetyCompliance } from '../utils/safetyFilter';
import { aiScreenListing } from '../services/aiSafetyFilter';
import {
  signupUser,
  loginUser,
  logoutUser,
  fetchUserAccount,
  subscribeToAuth,
} from '../firebase/authLazy';
import { isFirebaseEnabled } from '../firebase/config';
import * as remote from '../firebase/firestore';
import { resizeDataUrl } from '../utils/imageRepetitionDetector';
import { linkedListingId, urlForListing } from '../utils/listingUrl';

/**
 * Live mode: Firebase is configured, so listings, offers, deals, chats and reviews
 * come from Firestore and are shared between users. Otherwise the app is a demo
 * that runs on sample data kept in this browser.
 */
const LIVE = isFirebaseEnabled;
const LISTINGS_KEY = LIVE ? 'agoza_listings_live' : 'agoza_ecommerce_v6';
/** Only enough for a fast first paint; the live feed replaces it. */
const LIVE_CACHE_SIZE = 30;

/** Read + JSON.parse a localStorage key; corrupt or missing data falls back safely. */
function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return (parsed ?? fallback) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota exceeded / private mode — non-fatal */
  }
}

/** Shared or private records: Firestore owns them in live mode, this browser in demo mode. */
const loadDemo = <T,>(key: string, demo: T[]): T[] => (LIVE ? [] : loadJSON<T[]>(key, demo));
const saveDemo = (key: string, value: unknown) => {
  if (!LIVE) saveJSON(key, value);
};

/** A stored chat as one participant sees it. */
function toThread(c: remote.RemoteChat, uid: string): ChatThread {
  const iAmBuyer = c.buyerId === uid;
  return {
    id: c.id,
    buyerId: c.buyerId,
    sellerId: c.sellerId,
    collectibleId: c.collectibleId,
    collectibleTitle: c.collectibleTitle,
    collectibleImage: c.collectibleImage,
    collectiblePriceETB: c.collectiblePriceETB,
    sellerName: iAmBuyer ? c.sellerName : c.buyerName,
    sellerAvatar: iAmBuyer ? c.sellerAvatar : c.buyerAvatar,
    lastMessage: c.lastMessage,
    lastTimestamp: c.lastTimestamp,
    unreadCount: c.unread?.[uid] || 0,
    messages: c.messages.map((m) => (m.senderId === uid ? { ...m, senderId: 'buyer-me', senderName: 'You' } : m)),
  };
}

const isOpenDeal = (o: EscrowTransaction) => o.status !== 'funds-released' && o.status !== 'cancelled';

/** Fire-and-forget Firestore write that never produces an unhandled rejection. */
function persist(label: string, op: () => Promise<unknown>): void {
  op().catch((e) => console.warn(`[firestore] ${label} failed:`, e));
}


export interface FilterState {
  category: CollectibleCategory;
  subcategory: string;
  searchQuery: string;
  condition: string;
  rarity: ItemRarity | 'all';
  eraPeriod: HistoricalEraPeriod;
  openToTradeOnly: boolean;
  verifiedSellersOnly: boolean;
  location: string;
  city: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'latest' | 'price-asc' | 'price-desc' | 'most-popular';
}

interface DuplicateCheckResult {
  isDuplicate: boolean;
  isAllowedWithDifferentImage?: boolean;
  reason?: string;
}

interface MarketplaceContextType {
  collectibles: Collectible[];
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (priceETB: number) => string;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: Translations;
  selectedCollectible: Collectible | null;
  setSelectedCollectible: (c: Collectible | null) => void;
  watchlist: string[];
  toggleWatchlist: (id: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
activeView: 'marketplace' | 'user-dashboard' | 'admin-dashboard';
setActiveView: (view: 'marketplace' | 'user-dashboard' | 'admin-dashboard') => void;
  
  // Modals & Drawers
  isListModalOpen: boolean;
  setIsListModalOpen: (open: boolean) => void;
  isPlansModalOpen: boolean;
  setIsPlansModalOpen: (open: boolean) => void;
  isOfferModalOpen: boolean;
  setIsOfferModalOpen: (open: boolean) => void;
  isSwapModalOpen: boolean;
  setIsSwapModalOpen: (open: boolean) => void;
  isEscrowModalOpen: boolean;
  setIsEscrowModalOpen: (open: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isActivityFeedOpen: boolean;
  setIsActivityFeedOpen: (open: boolean) => void;
  isAlertsOpen: boolean;
  setIsAlertsOpen: (open: boolean) => void;
  isMobileCategoriesOpen: boolean;
  setIsMobileCategoriesOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'signin' | 'signup';
  setAuthModalMode: (mode: 'signin' | 'signup') => void;
  authReady: boolean;
  activeChatThreadId: string | null;
  setActiveChatThreadId: (id: string | null) => void;

  // User Authentication & Location
  currentUser: UserAccount | null;
  signup: (data: Omit<UserAccount, 'id' | 'plan' | 'createdAt' | 'verified'> & { password: string }) => Promise<{ success: boolean; error?: string }>;
  login: (emailOrPhone: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void> | void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  isAdmin: boolean;

  // Subscription Plans
  userPlan: PlanTier;
  setUserPlan: (plan: PlanTier) => void;
  activePlanDetails: SubscriptionPlan;
  subscribeToPlan: (planId: PlanTier, paymentMethod?: string) => { success: boolean; message: string };

  
  // Repetition & Safety Handlers
  checkDuplicateListing: (title: string, imageUrl: string) => DuplicateCheckResult;
  checkImageDuplicate: (imageUrl: string) => { isDuplicate: boolean; matchedItemTitle?: string };

  // Reviews & Seller Trust
  reviews: SellerReview[];
  addReview: (review: Omit<SellerReview, 'id' | 'date'>) => void;
  /** Whether the current user may review this seller (live mode: after a completed deal, once per deal). */
  canReviewSeller: (sellerId: string) => boolean;
  getSellerReviews: (sellerId: string) => SellerReview[];
  /** Average of real reviews (0 when there are none; show "no rating yet"). */
  getSellerTrustScore: (sellerId: string) => { score: number; reviewCount: number };

  // Data actions
  addCollectible: (item: Omit<Collectible, 'id' | 'likesCount' | 'viewsCount' | 'listedAt' | 'status'>) => Promise<{ success: boolean; id?: string; error?: string }>;
  updateCollectiblePrice: (id: string, newPriceETB: number) => void;
  /** True when Firebase is on and data is shared between users. */
  live: boolean;
  /** The first live feed has not arrived yet and nothing is cached. */
  listingsLoading: boolean;
  isOwnListing: (item: Collectible) => boolean;
  /** The current user is the one holding this item in an open deal. */
  isReservedByMe: (itemId: string) => boolean;
  /** Resolves false when the offer could not be sent. */
  submitOffer: (offer: Omit<TradeOffer, 'id' | 'status' | 'createdAt'>) => Promise<boolean>;
  updateOfferStatus: (offerId: string, status: 'accepted' | 'declined' | 'countered', counterAmount?: number) => void;
  /** Returns the new order's id and inspection code, or null if the item is no longer available. */
  createEscrowOrder: (order: Omit<EscrowTransaction, 'id' | 'createdAt' | 'status' | 'inspectionCode'>) => Promise<{ id: string; inspectionCode: string } | null>;
  /** Buyer confirms the item: the seller is paid and the item is sold. Resolves false on failure. */
  completeEscrowInspection: (orderId: string) => Promise<boolean>;
  /** Cancels an open deal and makes the item available again. Resolves false on failure. */
  cancelEscrow: (orderId: string) => Promise<boolean>;
  sendMessage: (threadId: string, text: string, offerDetails?: ChatMessage['offerDetails']) => void;
  openChatForCollectible: (item: Collectible) => void;

  // Admin moderation actions
  approveListing: (id: string) => void;
  rejectListing: (id: string, reason: string) => void;
  flagListing: (id: string, reason: string) => void;
  deleteListing: (id: string) => void;
  markAsSold: (id: string) => void;
  
  // Alerts and Activity Feed
  activityFeed: ActivityItem[];
  alertNotifications: AlertNotification[];
  alertSettings: AlertSettings;
  updateAlertSettings: (newSettings: Partial<AlertSettings>) => void;
  sendAlert: (channel: 'sms' | 'email', title: string, body: string, metadata?: AlertNotification['metadata']) => void;

  // Collections
  tradeOffers: TradeOffer[];
  escrowOrders: EscrowTransaction[];
  chatThreads: ChatThread[];
  userListings: Collectible[];
}

const ETB_TO_USD_RATE = 135;

const defaultFilters: FilterState = {
  category: 'all',
  subcategory: 'all',
  searchQuery: '',
  condition: 'all',
  rarity: 'all',
  eraPeriod: 'all',
  openToTradeOnly: false,
  verifiedSellersOnly: false,
  location: 'all',
  city: 'all',
  minPrice: 0,
  maxPrice: 0,
  sortBy: 'latest',
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collectibles, setCollectibles] = useState<Collectible[]>(() => {
    if (LIVE) return loadJSON<Collectible[]>(LISTINGS_KEY, []);
    try {
      // Purge old relic versions
      localStorage.removeItem('agoza_collectibles');
      localStorage.removeItem('agoza_collectibles_v2');
      localStorage.removeItem('agoza_alerts');
      localStorage.removeItem('agoza_collectibles_v3');
      localStorage.removeItem('agoza_collectibles_v4');
      localStorage.removeItem('agoza_collectibles_v5');

      const saved = localStorage.getItem('agoza_ecommerce_v6');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure no legacy relic IDs like ad-art-01 exist in cache
        const hasRelics = parsed.some((item: any) =>
          item.id?.startsWith('ad-art')
        );
        if (!hasRelics && Array.isArray(parsed) && parsed.length > 0) {
          // Refresh catalogue fields of the seeded demo listings (fixes cached copies
          // that carried subcategory ids which don't exist in the category list).
          const seed = new Map(INITIAL_COLLECTIBLES.map((c) => [c.id, c]));
          return parsed.map((item: Collectible) => {
            const fresh = seed.get(item.id);
            return fresh
              ? { ...item, category: fresh.category, subcategory: fresh.subcategory, seller: { ...item.seller, phone: fresh.seller.phone } }
              : item;
          });
        }
      }
    } catch (e) {
      console.warn('Failed to parse cached items:', e);
    }
    // Always seed fresh modern P2P ecommerce items
    saveJSON('agoza_ecommerce_v6', INITIAL_COLLECTIBLES);
    return INITIAL_COLLECTIBLES;
  });
  const collectiblesRef = React.useRef(collectibles);
  collectiblesRef.current = collectibles;
  const [listingsLoading, setListingsLoading] = useState(LIVE && collectibles.length === 0);

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signup');
  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return localStorage.getItem('agoza_selected_city') || 'Addis Ababa';
  });

  // Persist local preferences (theme, currency, language, city) regardless of auth
  useEffect(() => {
    localStorage.setItem('agoza_selected_city', selectedCity);
  }, [selectedCity]);

  // Bootstrap Firebase auth state and sync user profile from Firestore
  useEffect(() => {
    let cancelled = false;
    const unsub = subscribeToAuth(async (fbUser) => {
      if (cancelled) return;
      if (!fbUser) {
        setCurrentUser(null);
        setAuthReady(true);
        return;
      }
      try {
        const profile = await fetchUserAccount(fbUser.uid);
        if (profile && !cancelled) {
          setCurrentUser(profile);
        } else if (!cancelled) {
          // Fallback: build a minimal account from the Firebase user itself
          setCurrentUser({
            id: fbUser.uid,
            name: fbUser.displayName || 'Trader',
            email: fbUser.email || '',
            phone: (fbUser as any).phoneNumber || '',
            city: selectedCity || 'Addis Ababa',
            telegramUsername: '',
            plan: 'free',
            createdAt: new Date().toISOString().split('T')[0],
            verified: false, // only an admin can verify a seller
            isAdmin: false, // granted only through users/{uid} (see firestore.rules)
          });
        }
      } catch (e) {
        console.warn('Failed to fetch user profile:', e);
      }
      if (!cancelled) setAuthReady(true);
    });
    return () => {
      cancelled = true;
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signup = async (data: Omit<UserAccount, 'id' | 'plan' | 'createdAt' | 'verified'> & { password: string }) => {
    const result = await signupUser({
      name: data.name,
      email: data.email,
      phone: data.phone,
      city: data.city,
      telegramUsername: data.telegramUsername,
      password: data.password,
    });
    if (result.success) {
      setIsAuthModalOpen(false);
    }
    return result;
  };

  const login = async (emailOrPhone: string, password: string) => {
    // Accounts are email-based; the old phone fallback (`<phone>@trader.et`) could never match.
    const email = emailOrPhone.trim();
    if (!email.includes('@')) {
      return { success: false, error: getTranslations(language).auth.errEmail };
    }
    const result = await loginUser(email, password);
    if (result.success) {
      setIsAuthModalOpen(false);
    }
    return result;
  };

  const logout = async () => {
    await logoutUser();
    setCurrentUser(null);
    // Don't leave one person's private data for the next one on a shared device.
    setTradeOffers([]);
    setEscrowOrders([]);
    setChatThreads([]);
    setActivityFeed([]);
    setAlertNotifications([]);
    setWatchlist([]);
    setActiveChatThreadId(null);
    setAlertSettings((prev) => ({ ...prev, phoneNumber: '', emailAddress: '' }));
  };

  const me = currentUser?.id;
  const isOwnListing = (item: Collectible) => item.seller.id === (LIVE ? me : me || 'usr-me');

  /** Live mode needs an account to post, buy, offer or chat: asks for one and returns false. */
  const requireAccount = (): boolean => {
    if (!LIVE || currentUser) return true;
    setAuthModalMode('signin');
    setIsAuthModalOpen(true);
    return false;
  };

  const [currency, setCurrency] = useState<Currency>(() => {
    return localStorage.getItem('agoza_currency') === 'USD' ? 'USD' : 'ETB';
  });

  const [language, setLanguageState] = useState<Language>(initialLanguage);
  // Bumped when a language pack finishes downloading so `t` re-reads the tables.
  const [, setLocaleVersion] = useState(0);

  // Switch only once the language pack is available, so the UI never flashes English.
  const requestedLang = React.useRef<Language>(language);
  const setLanguage = (lang: Language) => {
    requestedLang.current = lang;
    if (isLocaleReady(lang)) {
      setLanguageState(lang);
      return;
    }
    loadLocale(lang).then(() => {
      // Ignore a download that lost the race to a newer choice, or that failed.
      if (requestedLang.current !== lang || !isLocaleReady(lang)) return;
      setLanguageState(lang);
      setLocaleVersion((v) => v + 1);
    });
  };

  useEffect(() => {
    if (!isLocaleReady(language)) loadLocale(language).then(() => setLocaleVersion((v) => v + 1));
  }, [language]);

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('agoza_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const [watchlist, setWatchlist] = useState<string[]>(() => loadJSON('agoza_watchlist', []));
  const [tradeOffers, setTradeOffers] = useState<TradeOffer[]>(() => loadDemo('agoza_offers', INITIAL_OFFERS));
  const [escrowOrders, setEscrowOrders] = useState<EscrowTransaction[]>(() => loadDemo('agoza_escrow', INITIAL_ESCROW_ORDERS));
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(() => loadDemo('agoza_chats_v2', INITIAL_CHAT_THREADS));
  const [activityFeed, setActivityFeed] = useState<ActivityItem[]>(() => loadDemo('agoza_activity', INITIAL_ACTIVITIES));
  const [alertNotifications, setAlertNotifications] = useState<AlertNotification[]>(() => {
    // v2: older builds cached alerts seeded with real contact details; that key is abandoned.
    const saved = loadDemo<AlertNotification>('agoza_alerts_v2', INITIAL_ALERTS);
    return Array.isArray(saved) ? saved : INITIAL_ALERTS;
  });

  const [alertSettings, setAlertSettings] = useState<AlertSettings>(() =>
    loadJSON<AlertSettings>('agoza_alert_settings', {
      enableSms: true,
      enableEmail: true,
      phoneNumber: '',
      emailAddress: '',
      notifyOnOffers: true,
      notifyOnEscrow: true,
      notifyOnSwaps: true,
    })
  );

  const [reviews, setReviews] = useState<SellerReview[]>(() => loadDemo('agoza_reviews', INITIAL_REVIEWS));

  useEffect(() => {
    saveDemo('agoza_reviews', reviews);
  }, [reviews]);

  // Fill empty alert contact details from the signed-in account.
  useEffect(() => {
    if (!currentUser) return;
    setAlertSettings((prev) => ({
      ...prev,
      phoneNumber: prev.phoneNumber || currentUser.phone,
      emailAddress: prev.emailAddress || currentUser.email,
    }));
  }, [currentUser]);

  /** A completed purchase from this seller that the current user hasn't reviewed yet. */
  const reviewableDeal = (sellerId: string) =>
    escrowOrders.find(
      (o) =>
        o.sellerId === sellerId &&
        o.status === 'funds-released' &&
        (!LIVE || o.buyerId === me) &&
        !reviews.some((r) => r.orderId === o.id)
    );

  // Live mode: only buyers who completed a deal can review, once per deal (see firestore.rules).
  const canReviewSeller = (sellerId: string) => !LIVE || Boolean(reviewableDeal(sellerId));

  const addReview = (review: Omit<SellerReview, 'id' | 'date'>) => {
    if (!requireAccount()) return;
    const deal = reviewableDeal(review.sellerId);
    if (LIVE && !deal) return;
    const newReview: SellerReview = {
      ...review,
      // One review per deal: the id is tied to the deal, so a second one is refused.
      id: LIVE && deal ? `rev-${deal.id}` : `rev-${crypto.randomUUID()}`,
      date: new Date().toISOString(),
      reviewerId: me,
      verifiedPurchase: Boolean(deal),
      ...(deal ? { orderId: deal.id } : {}),
    };
    setReviews((prev) => [newReview, ...prev]);
    if (LIVE) {
      remote.saveReview(newReview).catch((e) => {
        console.warn('[firestore] saveReview failed:', e);
        setReviews((prev) => prev.filter((r) => r.id !== newReview.id));
      });
    }
  };

  const getSellerReviews = (sellerId: string): SellerReview[] => {
    return reviews.filter((r) => r.sellerId === sellerId);
  };

  const getSellerTrustScore = (sellerId: string) => {
    const sellerReviews = getSellerReviews(sellerId);
    if (sellerReviews.length === 0) return { score: 0, reviewCount: 0 };
    const avgRating = sellerReviews.reduce((sum, r) => sum + r.rating, 0) / sellerReviews.length;
    return { score: Math.min(100, Math.round(avgRating * 20)), reviewCount: sellerReviews.length };
  };

  // Sync user-specific preferences (watchlist + alert settings) to Firestore
  // Only after the saved copy has been read, or a slow connection would overwrite it.
  const [settingsLoadedFor, setSettingsLoadedFor] = useState<string | null>(null);
  useEffect(() => {
    if (!currentUser || !authReady || settingsLoadedFor !== currentUser.id) return;
    let cancelled = false;
    const uid = currentUser.id;
    const timer = setTimeout(async () => {
      try {
        await remote.saveUserSettings(uid, { watchlist, alertSettings });
      } catch (e) {
        console.warn('[firestore] failed to sync user settings:', e);
      }
      if (cancelled) return;
    }, 800);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, authReady, watchlist, alertSettings, settingsLoadedFor]);

  // Pull user settings from Firestore on login (cross-device sync)
  useEffect(() => {
    if (!currentUser || !authReady) return;
    let cancelled = false;
    (async () => {
      try {
        const settings = await remote.fetchUserSettings(currentUser.id);
        if (settings && !cancelled) {
          // Keep what was saved before signing in.
          const saved = settings.watchlist;
          if (saved) setWatchlist((prev) => [...new Set([...saved, ...prev])]);
          if (settings.alertSettings) setAlertSettings(settings.alertSettings);
        }
        if (!cancelled) setSettingsLoadedFor(currentUser.id);
      } catch (e) {
        console.warn('[firestore] failed to fetch user settings:', e);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?.id, authReady]);

  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [activeView, setActiveView] = useState<'marketplace' | 'user-dashboard' | 'admin-dashboard'>('marketplace');
  const [selectedCollectible, setSelectedCollectible] = useState<Collectible | null>(null);

  // Modals & Drawers
  const [isListModalOpen, setListModalShown] = useState(false);
  const [isPlansModalOpen, setIsPlansModalOpen] = useState(false);
  const [isOfferModalOpen, setOfferModalShown] = useState(false);
  const [isSwapModalOpen, setSwapModalShown] = useState(false);
  const [isEscrowModalOpen, setEscrowModalShown] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isActivityFeedOpen, setIsActivityFeedOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const gated = (show: (open: boolean) => void) => (open: boolean) => {
    if (!open || requireAccount()) show(open);
  };
  const setIsListModalOpen = gated(setListModalShown);
  const setIsOfferModalOpen = gated(setOfferModalShown);
  const setIsSwapModalOpen = gated(setSwapModalShown);
  const setIsEscrowModalOpen = gated(setEscrowModalShown);

  const [activeChatThreadId, setActiveChatThreadId] = useState<string | null>(null);

  // Which conversation is on screen right now (read inside delayed callbacks).
  const viewingThreadRef = React.useRef<string | null>(null);
  viewingThreadRef.current = isChatOpen ? activeChatThreadId : null;

  // Opening a conversation marks it read.
  useEffect(() => {
    if (!isChatOpen || !activeChatThreadId) return;
    const open = chatThreads.find((th) => th.id === activeChatThreadId);
    if (!open || open.unreadCount === 0) return;
    if (LIVE && me) persist('markThreadRead', () => remote.markThreadRead(open.id, me));
    setChatThreads((prev) =>
      prev.some((th) => th.id === activeChatThreadId && th.unreadCount > 0)
        ? prev.map((th) => (th.id === activeChatThreadId ? { ...th, unreadCount: 0 } : th))
        : prev
    );
  }, [isChatOpen, activeChatThreadId, chatThreads]);

  // Opening the alerts drawer marks every alert read.
  useEffect(() => {
    if (!isAlertsOpen) return;
    setAlertNotifications((prev) =>
      prev.some((a) => a.status !== 'read') ? prev.map((a) => ({ ...a, status: 'read' as const })) : prev
    );
  }, [isAlertsOpen, alertNotifications]);

  // User Subscription Plan State
  const [userPlan, setUserPlan] = useState<PlanTier>(() => {
    const saved = localStorage.getItem('agoza_user_plan');
    // Paid plans can't be active until real payments exist.
    if (PAYMENTS_ENABLED && (saved === 'starter' || saved === 'pro')) return saved as PlanTier;
    return 'free';
  });

  useEffect(() => {
    localStorage.setItem('agoza_user_plan', userPlan);
  }, [userPlan]);

  const activePlanDetails = getPlanById(userPlan);

  // Sync theme with HTML class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('agoza_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // ---- Live data (Firestore) ----
  const feedRef = React.useRef<Collectible[] | null>(null);
  const ownRef = React.useRef<Collectible[]>([]);
  /** Listings opened by link that are older than the feed window. */
  const linkedRef = React.useRef<Collectible[]>([]);
  const publishListings = () => {
    const byId = new Map([...linkedRef.current, ...(feedRef.current || []), ...ownRef.current].map((c) => [c.id, c]));
    setCollectibles(
      [...byId.values()]
        .filter((c) => (c.status as string) !== 'deleted')
        .sort((a, b) => b.listedAt.localeCompare(a.listedAt))
    );
  };

  useEffect(() => {
    if (!LIVE) return;
    // Don't show "loading" forever when offline.
    const giveUp = setTimeout(() => setListingsLoading(false), 10_000);
    const stop = remote.subscribeToListings((items) => {
      feedRef.current = items;
      publishListings();
      setListingsLoading(false);
    });
    return () => {
      clearTimeout(giveUp);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const codesRef = React.useRef(new Map<string, string>());
  useEffect(() => {
    if (!LIVE || !me) return;
    const withCodes = (orders: EscrowTransaction[]) =>
      orders.map((o) => ({ ...o, inspectionCode: codesRef.current.get(o.id) || '' }));
    const stops = [
      remote.subscribeToOwnListings(me, (items) => {
        ownRef.current = items;
        if (feedRef.current) publishListings();
      }),
      remote.subscribeToOffers(me, setTradeOffers),
      remote.subscribeToEscrow(me, (orders) => {
        setEscrowOrders(withCodes(orders));
        orders
          .filter((o) => o.buyerId === me && !codesRef.current.has(o.id))
          .forEach((o) =>
            remote
              .fetchInspectionCode(o.id)
              .then((code) => {
                if (!code) return;
                codesRef.current.set(o.id, code);
                setEscrowOrders(withCodes);
              })
              .catch((e) => console.warn('[firestore] inspection code failed:', e))
          );
      }),
      remote.subscribeToChats(me, (chats) =>
        setChatThreads((prev) => {
          const known = new Set(chats.map((c) => c.id));
          return [...prev.filter((th) => th.draft && !known.has(th.id)), ...chats.map((c) => toThread(c, me))];
        })
      ),
    ];
    return () => {
      stops.forEach((stop) => stop());
      ownRef.current = [];
      codesRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  // Deep link: open /item/<id> (or the older ?item=<id>) once, as soon as that listing is known.
  const linkedId = React.useRef(linkedListingId(window.location));
  useEffect(() => {
    const found = linkedId.current && collectibles.find((c) => c.id === linkedId.current);
    if (!found) return;
    linkedId.current = null;
    setSelectedCollectible(found);
  }, [collectibles]);
  useEffect(() => {
    const id = linkedId.current;
    if (!LIVE || !id) return;
    remote
      .fetchListing(id)
      .then((item) => {
        if (!item || (item.status as string) === 'deleted' || item.moderationStatus === 'flagged') return;
        linkedRef.current = [item];
        publishListings();
      })
      .catch((e) => console.warn('[firestore] linked listing failed:', e));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The live feed carries thumbnails; load full photos and reviews for the open listing.
  const openId = selectedCollectible?.id;
  const openSellerId = selectedCollectible?.seller.id;
  useEffect(() => {
    if (!LIVE || !openId || !openSellerId) return;
    let cancelled = false;
    remote
      .fetchListingPhotos(openId)
      .then((photos) => {
        if (cancelled || photos.length === 0) return;
        setSelectedCollectible((prev) =>
          prev?.id === openId ? { ...prev, imageUrl: photos[0], additionalImages: photos.slice(1) } : prev
        );
      })
      .catch((e) => console.warn('[firestore] photos failed:', e));
    remote
      .fetchSellerReviews(openSellerId)
      .then((items) => {
        if (!cancelled) setReviews((prev) => [...items, ...prev.filter((r) => r.sellerId !== openSellerId)]);
      })
      .catch((e) => console.warn('[firestore] reviews failed:', e));
    return () => {
      cancelled = true;
    };
  }, [openId, openSellerId]);

  // Keep the address bar on the open ad (/item/<id>), so a copied or shared link opens it.
  const selectedId = selectedCollectible?.id ?? null;
  useEffect(() => {
    if (selectedId) linkedId.current = null; // the visitor moved on; don't pop the linked ad open later
    else if (linkedId.current) return; // the linked ad is still loading: keep its address
    try {
      const next = urlForListing(window.location.href, selectedId);
      if (next !== window.location.href) window.history.replaceState({}, '', next);
    } catch (e) {
      console.warn('URL history sync skipped:', e);
    }
  }, [selectedId]);

  // Persistence
  useEffect(() => {
    saveJSON(LISTINGS_KEY, LIVE ? collectibles.slice(0, LIVE_CACHE_SIZE) : collectibles);
  }, [collectibles]);

  useEffect(() => {
    localStorage.setItem('agoza_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('agoza_language', language);
  }, [language]);

  useEffect(() => {
    saveJSON('agoza_watchlist', watchlist);
  }, [watchlist]);

  useEffect(() => {
    saveDemo('agoza_offers', tradeOffers);
  }, [tradeOffers]);

  useEffect(() => {
    saveDemo('agoza_escrow', escrowOrders);
  }, [escrowOrders]);

  useEffect(() => {
    saveDemo('agoza_chats_v2', chatThreads);
  }, [chatThreads]);

  useEffect(() => {
    saveDemo('agoza_activity', activityFeed);
  }, [activityFeed]);

  useEffect(() => {
    saveDemo('agoza_alerts_v2', alertNotifications);
  }, [alertNotifications]);

  useEffect(() => {
    saveJSON('agoza_alert_settings', alertSettings);
  }, [alertSettings]);

  const t = getTranslations(language);

  // Keep <html lang> in sync so screen readers and fonts pick the right script.
  useEffect(() => {
    document.documentElement.lang = language;
    // A ?lang= in the address wins on reload, so it follows the visitor's own choice.
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has('lang') && u.searchParams.get('lang') !== language) {
        if (language === 'en') u.searchParams.delete('lang');
        else u.searchParams.set('lang', language);
        window.history.replaceState({}, '', u.toString());
      }
    } catch {
      /* address bar not writable here */
    }
  }, [language]);

  const formatPrice = (priceETB: number) => {
    const safe = Number.isFinite(priceETB) ? priceETB : 0;
    if (currency === 'USD') {
      const usd = Math.round(safe / ETB_TO_USD_RATE);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `${Math.round(safe).toLocaleString('en-US')} Br`;
  };

  const toggleWatchlist = (id: string) => {
    // Compute from current state outside the updater so the like-count side
    // effect runs exactly once (updaters may be invoked twice in StrictMode).
    const wasSaved = watchlist.includes(id);
    setWatchlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    if (LIVE) return; // shared counters can't be changed by visitors
    setCollectibles((cols) =>
      cols.map((c) => (c.id === id ? { ...c, likesCount: Math.max(0, c.likesCount + (wasSaved ? -1 : 1)) } : c))
    );
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  // Repetition Handler: Same item cannot be posted with the same photo,
  // but CAN be posted if a different image is used.
  const checkDuplicateListing = (title: string, imageUrl: string): DuplicateCheckResult => {
    const cleanTitle = title.trim().toLowerCase();
    const cleanImg = imageUrl.trim();

    if (!cleanTitle) return { isDuplicate: false };

    const matchingItem = collectibles.find((c) => {
      const existingTitle = c.title.trim().toLowerCase();
      return existingTitle === cleanTitle;
    });

    if (matchingItem) {
      if (matchingItem.imageUrl.trim() === cleanImg) {
        return {
          isDuplicate: true,
          reason: t.duplicateWarning,
        };
      } else {
        return {
          isDuplicate: false,
          isAllowedWithDifferentImage: true,
          reason: 'Photo verified: Distinct photo detected for this item. Approved to post.',
        };
      }
    }

    return { isDuplicate: false };
  };

  const checkImageDuplicate = (imageUrl: string): { isDuplicate: boolean; matchedItemTitle?: string } => {
    if (!imageUrl) return { isDuplicate: false };
    const cleanImg = imageUrl.trim();
    const match = collectibles.find(
      (c) => c.imageUrl.trim() === cleanImg || c.additionalImages?.some((img) => img.trim() === cleanImg)
    );
    if (match) {
      return {
        isDuplicate: true,
        matchedItemTitle: match.title,
      };
    }
    return { isDuplicate: false };
  };

  const updateAlertSettings = (newSettings: Partial<AlertSettings>) => {
    setAlertSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const sendAlert = (
    channel: 'sms' | 'email',
    title: string,
    body: string,
    metadata?: AlertNotification['metadata']
  ) => {
    const recipient = channel === 'sms' ? alertSettings.phoneNumber : alertSettings.emailAddress;
    const newAlert: AlertNotification = {
      id: `alt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      channel,
      recipient,
      title,
      body,
      timestamp: new Date().toISOString(),
      status: 'delivered',
      metadata,
    };
    setAlertNotifications((prev) => [newAlert, ...prev]);
  };

  const subscribeToPlan = (planId: PlanTier, paymentMethod: string = 'Telebirr') => {
    const targetPlan = getPlanById(planId);
    if (!PAYMENTS_ENABLED && targetPlan.priceETB > 0) {
      return { success: false, message: 'Paid plans are coming soon.' };
    }
    setUserPlan(planId);

    // Activity feed
    const activity: ActivityItem = {
      id: `act-${Date.now()}`,
      type: 'listing',
      actorName: 'You (Trader)',
      actionText: `subscribed to ${targetPlan.name} (${targetPlan.priceETB === 0 ? 'Free' : formatPrice(targetPlan.priceETB) + '/mo'})`,
      targetTitle: `${targetPlan.name} Membership`,
      location: 'Addis Ababa',
      timestamp: new Date().toISOString(),
      iconType: 'shield',
    };
    setActivityFeed((prev) => [activity, ...prev]);

    // Send Alert Notification
    if (alertSettings.enableSms) {
      sendAlert(
        'sms',
        `Agoza Plan Activated: ${targetPlan.name}`,
        `Your subscription to ${targetPlan.name} is confirmed via ${paymentMethod}. Active perks: ${targetPlan.visibilityBoost}, ${targetPlan.badge} privileges.`,
        { amountETB: targetPlan.priceETB }
      );
    }
    if (alertSettings.enableEmail) {
      sendAlert(
        'email',
        `Subscription Receipt: ${targetPlan.name}`,
        `Thank you for subscribing to Agoza ${targetPlan.name} via ${paymentMethod}. You now enjoy ${targetPlan.maxListings} listings, ${targetPlan.maxPhotosPerListing} photos, and ${targetPlan.commissionEscrowRate}% protection fees.`,
        { amountETB: targetPlan.priceETB }
      );
    }

    return {
      success: true,
      message: `Successfully upgraded to ${targetPlan.name}!`,
    };
  };

  const addCollectible = async (
    item: Omit<Collectible, 'id' | 'likesCount' | 'viewsCount' | 'listedAt' | 'status'>
  ) => {
    if (!requireAccount()) return { success: false, error: t.live.saveFailed };
    // 1. Prohibited Items / Harmful Items / Drug Safety Check (local fast path)
    const safetyCheck = checkSafetyCompliance(item.title, item.description);
    if (!safetyCheck.isSafe) {
      return { success: false, error: t.prohibitedItemWarning };
    }

    // 1b. AI-powered safety screen (best-effort secondary gate)
    try {
      const aiVerdict = await aiScreenListing(item.title, item.description);
      if (!aiVerdict.safe && aiVerdict.confidence >= 0.8) {
        return {
          success: false,
          error: t.postErr.aiRejected,
        };
      }
    } catch (e) {
      // AI screen failure is non-fatal; local filter governs.
      console.warn('[aiSafety] screen skipped:', e);
    }

    // 2. Repetition & Duplicate Image Check
    const dupCheck = checkDuplicateListing(item.title, item.imageUrl);
    if (dupCheck.isDuplicate) {
      return { success: false, error: dupCheck.reason || t.duplicateWarning };
    }

    const newItem: Collectible = {
      ...item,
      id: LIVE ? `ad-${crypto.randomUUID()}` : `ad-${Date.now()}`,
      likesCount: 0,
      viewsCount: 0,
      listedAt: new Date().toISOString(),
      status: 'active',
      moderationStatus: 'approved',
    };
    if (LIVE) {
      try {
        await remote.createListing(newItem, await resizeDataUrl(newItem.imageUrl, 480));
      } catch (e) {
        console.warn('[firestore] createListing failed:', e);
        return { success: false, error: t.live.saveFailed };
      }
    } else {
      setCollectibles((prev) => [newItem, ...prev]);
    }

    // Push to Activity Feed
    const activity: ActivityItem = {
      id: `act-${Date.now()}`,
      type: 'listing',
      actorName: 'You (Trader)',
      actionText: 'posted new classified ad',
      targetTitle: item.title,
      location: item.seller.location,
      timestamp: new Date().toISOString(),
      iconType: 'plus',
    };
    setActivityFeed((prev) => [activity, ...prev]);

    // Alert dispatch
    const posted = fmt(t.live.postedBody, { title: item.title, price: formatPrice(item.priceETB) });
    if (alertSettings.enableSms) sendAlert('sms', t.live.postedTitle, posted);
    if (alertSettings.enableEmail) sendAlert('email', t.live.postedTitle, posted);

    return { success: true, id: newItem.id };
  };

  const updateCollectiblePrice = (id: string, newPriceETB: number) => {
    setCollectibles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, priceETB: newPriceETB } : c))
    );
    persist('updatePrice', () => remote.updateListing(id, { priceETB: newPriceETB }));
  };

  const submitOffer = async (offer: Omit<TradeOffer, 'id' | 'status' | 'createdAt'>): Promise<boolean> => {
    if (!requireAccount()) return false;
    const targetCol = collectiblesRef.current.find((c) => c.id === offer.collectibleId);
    if (!targetCol || targetCol.status !== 'active' || isOwnListing(targetCol)) return false;
    const newOffer: TradeOffer = {
      ...offer,
      id: LIVE ? `off-${crypto.randomUUID()}` : `off-${Date.now()}`,
      buyerId: me || 'buyer-me',
      sellerId: targetCol.seller.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    if (LIVE) {
      try {
        await remote.saveOffer(newOffer);
      } catch (e) {
        console.warn('[firestore] saveOffer failed:', e);
        return false;
      }
    } else {
      setTradeOffers((prev) => [newOffer, ...prev]);
    }

    {
      // The offer modal already writes a localized message that states the amount,
      // so the chat shows that message once (previously it was prefixed with an
      // English 'Cash Offer: …' that repeated the same amount).
      const offerText = offer.message;

      const activity: ActivityItem = {
        id: `act-${Date.now()}`,
        type: offer.type === 'cash-offer' ? 'offer' : 'swap',
        actorName: offer.buyerName,
        actionText: offer.type === 'cash-offer' ? `submitted offer of ${formatPrice(offer.offerAmountETB || 0)} for` : `proposed swap for`,
        targetTitle: targetCol.title,
        amountETB: offer.offerAmountETB,
        timestamp: new Date().toISOString(),
        iconType: offer.type === 'cash-offer' ? 'tag' : 'refresh',
      };
      setActivityFeed((prev) => [activity, ...prev]);

      if (alertSettings.enableSms && alertSettings.notifyOnOffers) {
        sendAlert('sms', 'Agoza Offer Sent', `Offer of ${formatPrice(offer.offerAmountETB || targetCol.priceETB)} transmitted to ${targetCol.seller.name}.`);
      }
      if (alertSettings.enableEmail && alertSettings.notifyOnOffers) {
        sendAlert('email', 'Offer Confirmation', `Your offer on "${targetCol.title}" is pending seller review.`);
      }

      const thread = findThread(targetCol) || newThread(targetCol);
      deliverMessage(thread, offerText, {
        type: offer.type === 'cash-offer' ? 'cash' : 'swap',
        amountETB: offer.offerAmountETB,
        ...(offer.offeredItemTitle ? { itemName: offer.offeredItemTitle } : {}),
      });
      setActiveChatThreadId(thread.id);
    }
    return true;
  };

  const updateOfferStatus = (offerId: string, status: 'accepted' | 'declined' | 'countered', counterAmount?: number) => {
    setTradeOffers((prev) =>
      prev.map((off) =>
        off.id === offerId
          ? {
              ...off,
              status,
              ...(counterAmount ? { counterAmountETB: counterAmount } : {}),
            }
          : off
      )
    );

    const offer = tradeOffers.find((o) => o.id === offerId);
    if (offer && alertSettings.enableSms) {
      sendAlert('sms', `Agoza Offer ${status.toUpperCase()}`, `The offer on "${offer.collectibleTitle}" was marked as ${status}.`);
    }

    persist('updateOfferStatus', () => remote.updateOfferStatus(offerId, status, counterAmount));
  };

  const createEscrowOrder = async (
    order: Omit<EscrowTransaction, 'id' | 'createdAt' | 'status' | 'inspectionCode'>
  ): Promise<{ id: string; inspectionCode: string } | null> => {
    if (!requireAccount()) return null;
    // One buyer at a time: an item that is reserved (in escrow) or sold can't be bought again.
    // Read the live list through a ref: this function can be called from a delayed callback
    // created before the item changed state.
    const target = collectiblesRef.current.find((c) => c.id === order.collectibleId);
    if (!target || target.status !== 'active' || isOwnListing(target)) return null;
    if (!LIVE) collectiblesRef.current = collectiblesRef.current.map((c) =>
      c.id === order.collectibleId ? { ...c, status: 'in-escrow' as const } : c
    );

    const code = `AGOZA-${1000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9000)}-SEC`;
    const newOrder: EscrowTransaction = {
      ...order,
      // The list copy holds a small thumbnail in live mode, not the full photo.
      collectibleImage: target.imageUrl,
      priceETB: target.priceETB,
      buyerId: me || 'buyer-me',
      id: LIVE ? `esc-${crypto.randomUUID()}` : `esc-${Date.now()}`,
      status: 'funds-in-escrow',
      inspectionCode: code,
      createdAt: new Date().toISOString(),
    };
    if (LIVE) {
      codesRef.current.set(newOrder.id, code);
      if (!(await remote.reserveListing(newOrder))) return null;
    } else {
      setEscrowOrders((prev) => [newOrder, ...prev]);
      setCollectibles((prev) =>
        prev.map((c) => (c.id === order.collectibleId ? { ...c, status: 'in-escrow' } : c))
      );
    }

    // Agoza holds no money: a deal is a reservation, paid to the seller in person.
    const activity: ActivityItem = {
      id: `act-${Date.now()}`,
      type: 'escrow',
      actorName: 'You (Buyer)',
      actionText: 'reserved',
      targetTitle: order.collectibleTitle,
      location: order.selectedHub,
      amountETB: order.priceETB,
      timestamp: new Date().toISOString(),
      iconType: 'shield',
    };
    setActivityFeed((prev) => [activity, ...prev]);

    const reservedBody = `${fmt(t.escrow.doneBody, { name: target.seller.name })} ${t.escrow.codeNote}`;
    if (alertSettings.enableSms && alertSettings.notifyOnEscrow) {
      sendAlert('sms', t.escrow.doneTitle, reservedBody, { orderId: newOrder.id, code, amountETB: order.priceETB });
    }
    if (alertSettings.enableEmail && alertSettings.notifyOnEscrow) {
      sendAlert('email', t.escrow.doneTitle, reservedBody, { orderId: newOrder.id, code, amountETB: order.priceETB });
    }

    return { id: newOrder.id, inspectionCode: code };
  };

  /** Close an open deal both locally and, in live mode, for the other person. */
  const closeDeal = async (order: EscrowTransaction, status: 'funds-released' | 'cancelled'): Promise<boolean> => {
    if (LIVE) {
      try {
        await remote.closeEscrow(order, status);
        return true;
      } catch (e) {
        console.warn('[firestore] closeEscrow failed:', e);
        return false;
      }
    }
    setEscrowOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status } : o)));
    const itemStatus = status === 'cancelled' ? 'active' : 'sold';
    setCollectibles((prev) => prev.map((c) => (c.id === order.collectibleId ? { ...c, status: itemStatus } : c)));
    return true;
  };

  const cancelEscrow = async (orderId: string): Promise<boolean> => {
    const order = escrowOrders.find((o) => o.id === orderId);
    if (!order || !isOpenDeal(order)) return false;
    return closeDeal(order, 'cancelled');
  };

  const isReservedByMe = (itemId: string) =>
    escrowOrders.some((o) => o.collectibleId === itemId && isOpenDeal(o) && o.buyerId === (me || 'buyer-me'));

  const completeEscrowInspection = async (orderId: string): Promise<boolean> => {
    const order = escrowOrders.find((o) => o.id === orderId);
    if (!order || !isOpenDeal(order)) return false;
    if (!(await closeDeal(order, 'funds-released'))) return false;

    if (order) {
      const activity: ActivityItem = {
        id: `act-${Date.now()}`,
        type: 'inspection',
        actorName: 'You (Buyer)',
        actionText: 'confirmed receiving',
        targetTitle: order.collectibleTitle,
        location: order.selectedHub,
        amountETB: order.priceETB,
        timestamp: new Date().toISOString(),
        iconType: 'check',
      };
      setActivityFeed((prev) => [activity, ...prev]);

      if (alertSettings.enableSms) {
        sendAlert('sms', t.dash.dealDone, fmt(t.dash.released, { title: order.collectibleTitle }));
      }
    }
    return true;
  };

  const findThread = (item: Collectible) =>
    chatThreads.find((th) => th.collectibleId === item.id && (!LIVE || th.buyerId === me));

  const newThread = (item: Collectible): ChatThread => ({
    id: LIVE ? `chat-${item.id}-${me}` : `chat-${item.id}`,
    collectibleId: item.id,
    collectibleTitle: item.title,
    collectibleImage: collectiblesRef.current.find((c) => c.id === item.id)?.imageUrl || item.imageUrl,
    collectiblePriceETB: item.priceETB,
    sellerName: item.seller.name,
    sellerAvatar: item.seller.avatar,
    lastMessage: '',
    lastTimestamp: new Date().toISOString(),
    unreadCount: 0,
    messages: [],
    ...(LIVE ? { buyerId: me, sellerId: item.seller.id, draft: true } : {}),
  });

  /** Chats whose first message is on its way; later messages wait for it. */
  const creatingRef = React.useRef(new Map<string, Promise<void>>());

  const deliverLive = async (thread: ChatThread, msg: ChatMessage) => {
    if (!currentUser || !thread.sellerId || !thread.buyerId) return;
    const recipient = thread.buyerId === currentUser.id ? thread.sellerId : thread.buyerId;
    const pending = creatingRef.current.get(thread.id);
    if (!thread.draft || pending) {
      await pending;
      await remote.addMessageToThread(thread.id, msg, recipient);
      return;
    }
    const creating = remote
      .createChat({
        id: thread.id,
        participantIds: [thread.buyerId, thread.sellerId],
        buyerId: thread.buyerId,
        sellerId: thread.sellerId,
        buyerName: currentUser.name,
        buyerAvatar: currentUser.avatar || '',
        sellerName: thread.sellerName,
        sellerAvatar: thread.sellerAvatar,
        collectibleId: thread.collectibleId,
        collectibleTitle: thread.collectibleTitle,
        collectibleImage: thread.collectibleImage,
        collectiblePriceETB: thread.collectiblePriceETB,
        lastMessage: msg.text,
        lastTimestamp: msg.timestamp,
        unread: { [thread.sellerId]: 1, [thread.buyerId]: 0 },
        messages: [msg],
      })
      // The chat may already exist (started on another device).
      .catch(() => remote.addMessageToThread(thread.id, msg, recipient));
    creatingRef.current.set(thread.id, creating);
    await creating;
  };

  const deliverMessage = (thread: ChatThread, text: string, offerDetails?: ChatMessage['offerDetails']) => {
    const newMsg: ChatMessage = {
      id: `msg-${crypto.randomUUID()}`,
      senderId: LIVE ? me || '' : 'buyer-me',
      senderName: LIVE ? currentUser?.name || '' : 'You',
      text,
      timestamp: new Date().toISOString(),
      isOfferCard: Boolean(offerDetails),
      ...(offerDetails ? { offerDetails } : {}),
    };
    if (LIVE) {
      persist('sendMessage', () => deliverLive(thread, newMsg));
      return;
    }

    const threadId = thread.id;
    setChatThreads((prev) => {
      const current = prev.find((th) => th.id === threadId) || thread;
      const updated = {
        ...current,
        lastMessage: text,
        lastTimestamp: newMsg.timestamp,
        messages: [...current.messages, newMsg],
      };
      return prev.some((th) => th.id === threadId)
        ? prev.map((th) => (th.id === threadId ? updated : th))
        : [updated, ...prev];
    });

    setTimeout(() => {
      // Simulated seller reply (demo mode only).
      const responses = [
        "Selam! Yes, the item is available with complete papers. Can you meet at Bole Morning Star Hub?",
        "Amesegenalehu! That's a fair proposal. Let's arrange safe hub handoff so both sides are secured.",
        "Yes, original customs clearance and warranty are ready. What time works best for you?",
        "Thank you for contacting! Feel free to call or WhatsApp me at my verified number.",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      setChatThreads((prev) =>
        prev.map((thread) => {
          if (thread.id === threadId) {
            const replyMsg: ChatMessage = {
              id: `msg-${crypto.randomUUID()}`,
              senderId: 'seller',
              senderName: thread.sellerName,
              text: randomResponse,
              timestamp: new Date().toISOString(),
            };
            return {
              ...thread,
              lastMessage: randomResponse,
              lastTimestamp: new Date().toISOString(),
              messages: [...thread.messages, replyMsg],
              // Unread unless the buyer is looking at this conversation right now.
              unreadCount: viewingThreadRef.current === threadId ? 0 : (thread.unreadCount || 0) + 1,
            };
          }
          return thread;
        })
      );
    }, 1200);
  };

  const sendMessage = (threadId: string, text: string, offerDetails?: ChatMessage['offerDetails']) => {
    const thread = chatThreads.find((th) => th.id === threadId);
    if (thread) deliverMessage(thread, text, offerDetails);
  };

  const openChatForCollectible = (item: Collectible) => {
    if (isOwnListing(item) || !requireAccount()) return;
    let thread = findThread(item);
    if (!thread) {
      thread = newThread(item);
      if (!LIVE) {
        thread.lastMessage = 'Conversation started';
        thread.messages = [
          {
            id: `m-init-${Date.now()}`,
            senderId: item.seller.id,
            senderName: item.seller.name,
            text: `Selam! Thanks for inquiring about "${item.title}". I'm available for questions, price bargaining, or safe hub inspection.`,
            timestamp: new Date().toISOString(),
          },
        ];
      }
      const created = thread;
      setChatThreads((prev) => [created, ...prev]);
    }
    setActiveChatThreadId(thread.id);
    setIsChatOpen(true);
  };

  // Admin moderation actions
  const approveListing = (id: string) => {
    setCollectibles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, moderationStatus: 'approved', flagReason: undefined } : c))
    );
    persist('approveListing', () => remote.updateListing(id, { moderationStatus: 'approved', flagReason: undefined }));
  };

  const rejectListing = (id: string, reason: string) => {
    setCollectibles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, moderationStatus: 'flagged', flagReason: reason } : c))
    );
    persist('rejectListing', () => remote.updateListing(id, { moderationStatus: 'flagged', flagReason: reason }));
  };

  const flagListing = (id: string, reason: string) => {
    setCollectibles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, moderationStatus: 'flagged', flagReason: reason } : c))
    );
    persist('flagListing', () => remote.updateListing(id, { moderationStatus: 'flagged', flagReason: reason }));
  };

  const deleteListing = (id: string) => {
    setCollectibles((prev) => prev.filter((c) => c.id !== id));
    persist('deleteListing', () => remote.deleteListingDoc(id));
  };

  const markAsSold = (id: string) => {
    setCollectibles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'sold' } : c))
    );
    persist('markAsSold', () => remote.updateListing(id, { status: 'sold' }));
  };

  const userListings = collectibles.filter(isOwnListing);

  const isAdmin = Boolean(currentUser?.isAdmin);

  return (
    <MarketplaceContext.Provider
      value={{
        collectibles,
        currency,
        setCurrency,
        formatPrice,
        language,
        setLanguage,
        theme,
        toggleTheme,
        t,
        selectedCollectible,
        setSelectedCollectible,
        watchlist,
        toggleWatchlist,
        filters,
        setFilters,
        resetFilters,
        activeView,
        setActiveView,
        isListModalOpen,
        setIsListModalOpen,
        isPlansModalOpen,
        setIsPlansModalOpen,
        userPlan,
        setUserPlan,
        activePlanDetails,
        subscribeToPlan,
        isOfferModalOpen,
        setIsOfferModalOpen,
        isSwapModalOpen,
        setIsSwapModalOpen,
        isEscrowModalOpen,
        setIsEscrowModalOpen,
        isChatOpen,
        setIsChatOpen,
        isActivityFeedOpen,
        setIsActivityFeedOpen,
        isAlertsOpen,
        setIsAlertsOpen,
        isMobileCategoriesOpen,
        setIsMobileCategoriesOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        authReady,
        activeChatThreadId,
        setActiveChatThreadId,
        currentUser,
        signup,
        login,
        logout,
        selectedCity,
        setSelectedCity,
        isAdmin,
        checkDuplicateListing,
        checkImageDuplicate,
        reviews,
        addReview,
        canReviewSeller,
        getSellerReviews,
        getSellerTrustScore,
        addCollectible,
        updateCollectiblePrice,
        submitOffer,
        updateOfferStatus,
        createEscrowOrder,
        completeEscrowInspection,
        cancelEscrow,
        live: LIVE,
        listingsLoading,
        isOwnListing,
        isReservedByMe,
        sendMessage,
        openChatForCollectible,
        approveListing,
        rejectListing,
        flagListing,
        deleteListing,
        markAsSold,
        activityFeed,
        alertNotifications,
        alertSettings,
        updateAlertSettings,
        sendAlert,
        tradeOffers,
        escrowOrders,
        chatThreads,
        userListings,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
