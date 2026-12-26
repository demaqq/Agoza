/**
 * UI chrome strings (navigation, hero, feed, cards, filters, footer) for every
 * supported language. English is the complete source of truth; other languages
 * may omit keys and fall back to English via `getTranslations()`.
 *
 * Placeholders use `{name}` syntax — fill them with `fmt()`.
 *
 * NOTE: non-English strings should be reviewed by native speakers before launch.
 */
import type { CollectibleCategory, ItemCondition, Language } from '../types';

export interface UiStrings {
  nav: {
    newFeatured: string;
    phonesTech: string;
    vehicles: string;
    fashion: string;
    homeDecor: string;
    swapsBarter: string;
    home: string;
    categories: string;
    chats: string;
    myAds: string;
    admin: string;
    marketplaceFeed: string;
    myAccount: string;
    postAd: string;
  };
  header: {
    search: string;
    ethiopianCities: string;
    selectCity: string;
    alerts: string;
    chat: string;
    settings: string;
    preferences: string;
    theme: string;
    dark: string;
    light: string;
    currency: string;
    language: string;
    seoInspector: string;
    adminModeration: string;
    signIn: string;
    menu: string;
  };
  hero: {
    kicker: string;
    kickerSub: string;
    shopLatest: string;
    postListing: string;
    statListings: string;
    statCities: string;
    statProtected: string;
    statLanguages: string;
  };
  feed: {
    listingsAvailable: string;
    feedSubtitle: string;
    activeFilters: string;
    searchChip: string;
    under: string;
    resetAll: string;
    tipTitle: string;
    tip: string;
    noResultsTitle: string;
    noResultsBody: string;
    resetAllFilters: string;
    refreshed: string;
    itemHidden: string;
    bunaBlessing: string;
    handshakeDeal: string;
    gridView: string;
    compactView: string;
    dismiss: string;
  };
  card: {
    view: string;
    save: string;
    savedToast: string;
    removedToast: string;
    removeSaved: string;
    inspect: string;
    pass: string;
    verifiedSeller: string;
    verifiedListing: string;
    newSeller: string;
  };
  filters: {
    browseAll: string;
    allCities: string;
    allConditions: string;
    sortLatest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortPopular: string;
    reset: string;
    subcategories: string;
    showAll: string;
  };
  conditions: Record<ItemCondition, string>;
  footer: {
    allItems: string;
    plans: string;
    tagline: string;
    safety: string;
    rights: string;
  };
  common: {
    close: string;
  };
  wise: {
    title: string;
    matches: string;
    subtitle: string;
    tailorForMe: string;
    tailored: string;
    myCity: string;
    beans: string;
    preferences: string;
    reset: string;
    budgetCap: string;
    anyBudget: string;
    under: string;
    verifiedOnly: string;
    interests: string;
    safeTitle: string;
    safeBody: string;
    guarantee: string;
  };
  offer: {
    title: string;
    asking: string;
    noteLabel: string;
    notePlaceholder: string;
    submit: string;
    protection: string;
    successTitle: string;
    successBody: string;
    defaultMessage: string;
  };
  swap: {
    title: string;
    receive: string;
    offering: string;
    offeringPlaceholder: string;
    photo: string;
    photoPlaceholder: string;
    cash: string;
    even: string;
    iPay: string;
    sellerPays: string;
    cashPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    send: string;
    successTitle: string;
    successBody: string;
    msgEven: string;
    msgIPay: string;
    msgSellerPays: string;
    defaultMessage: string;
  };
  quickBuy: {
    title: string;
    badge: string;
    subtitle: string;
    seller: string;
    method: string;
    card: string;
    hub: string;
    hubNote: string;
    protection: string;
    protectionBody: string;
    processing: string;
    buy: string;
    demo: string;
    okLabel: string;
    okTitle: string;
    okBody: string;
    pinLabel: string;
    pinNote: string;
    track: string;
    chat: string;
    close: string;
  };
  escrow: {
    title: string;
    titleDone: string;
    seller: string;
    howTitle: string;
    step1T: string;
    step1B: string;
    step2T: string;
    step2B: string;
    step3T: string;
    step3B: string;
    methodLabel: string;
    meetup: string;
    meetupDesc: string;
    courier: string;
    courierDesc: string;
    hubLabel: string;
    payLabel: string;
    bank: string;
    card: string;
    instant: string;
    direct: string;
    global: string;
    subtotal: string;
    feeLabel: string;
    feeValue: string;
    total: string;
    processing: string;
    deposit: string;
    doneTitle: string;
    doneBody: string;
    codeLabel: string;
    noShare: string;
    codeNote: string;
    view: string;
    close: string;
  };
  dash: {
    account: string;
    verified: string;
    cityLine: string;
    upgradePlan: string;
    managePlan: string;
    postAd: string;
    adminTitle: string;
    adminBody: string;
    adminBtn: string;
    tabAds: string;
    tabOffers: string;
    tabDeals: string;
    tabProfile: string;
    tabPlan: string;
    adsTitle: string;
    createListing: string;
    noAdsTitle: string;
    noAdsBody: string;
    postFirst: string;
    sold: string;
    active: string;
    views: string;
    markSold: string;
    markedSold: string;
    removed: string;
    deleteAd: string;
    offersTitle: string;
    noOffers: string;
    offerFor: string;
    pending: string;
    accepted: string;
    declined: string;
    countered: string;
    accept: string;
    decline: string;
    offerAccepted: string;
    offerDeclined: string;
    offered: string;
    swapOffer: string;
    dealsTitle: string;
    noDeals: string;
    completed: string;
    inTrust: string;
    hub: string;
    code: string;
    verifyRelease: string;
    dealDone: string;
    released: string;
    sellerName: string;
    profileTitle: string;
    signOut: string;
    cityLabel: string;
    telegram: string;
    telegramHint: string;
    phone: string;
    rating: string;
    ratingHint: string;
    noRating: string;
    activePill: string;
    changePlan: string;
    upgradePaid: string;
    activeAds: string;
    highRes: string;
    platformFee: string;
    priority: string;
    availablePlans: string;
    maxN: string;
    unlimitedInf: string;
    freeShort: string;
    starterShort: string;
    proShort: string;
    vaultSub: string;
    vaultPost: string;
    savedTitle: string;
    browseMore: string;
    noSaved: string;
    myListingsTitle: string;
    addListing: string;
    noListed: string;
    listFirst: string;
    ads: string;
  };
  detail: {
    share: string;
    linkCopied: string;
    inspectHint: string;
    descTitle: string;
    warrantyTitle: string;
    openSwaps: string;
    asking: string;
    condition: string;
    brand: string;
    model: string;
    inspection: string;
    inspectionReady: string;
    marketTitle: string;
    similar: string;
    marketBody: string;
    lowest: string;
    average: string;
    stance: string;
    below: string;
    fair: string;
    above: string;
    compareTitle: string;
    cheaper: string;
    higher: string;
    qualityNote: string;
    conditionMatch: string;
    compareBtn: string;
    swapsClosed: string;
    messageSeller: string;
    ratingTitle: string;
    noRatingYet: string;
    reviewsCount: string;
    viewReviews: string;
    hideReviews: string;
    buyerReviews: string;
    writeReview: string;
    cancel: string;
    reviewDone: string;
    yourRating: string;
    reviewPlaceholder: string;
    submitRating: string;
    noReviews: string;
    footer: string;
    verifiedBuyer: string;
  };
  misc: {
    sliderTitle: string;
    ofAsk: string;
    yourOffer: string;
    savings: string;
    aboveAsk: string;
    min: string;
    askingPrice: string;
    max: string;
    fullAsk: string;
    likelyHigh: string;
    likelyFair: string;
    likelyLow: string;
    chatBack: string;
    chatTitle: string;
    chatActive: string;
    chatSingle: string;
    chatSearch: string;
    chatNone: string;
    viewItem: string;
    chatSafeTitle: string;
    chatSafeBody: string;
    bargainSlider: string;
    chip1: string;
    chip1m: string;
    chip2: string;
    chip2m: string;
    chip3: string;
    chip3m: string;
    chip4: string;
    chip4m: string;
    msgPlaceholder: string;
    send: string;
    searchPlaceholder: string;
    cancel: string;
    allItems: string;
    popular: string;
    resultsOne: string;
    resultsMany: string;
    forQuery: string;
    swap: string;
    showAll: string;
    viewAll: string;
    clearSearch: string;
    allCategories: string;
    catTitle: string;
    catSub: string;
    close: string;
    catSearch: string;
    found: string;
    noCats: string;
    allIn: string;
    alertsConfigure: string;
    alertPrefs: string;
    alertPrefsBody: string;
    phoneLabel: string;
    emailLabel: string;
    settingsSaved: string;
    savePrefs: string;
    fProtected: string;
    fSwaps: string;
    fOffers: string;
    fListings: string;
    fAll: string;
  };
  post: {
    title: string;
    photoUnique: string;
    photoOk: string;
    listingTitle: string;
    titlePh: string;
    category: string;
    condition: string;
    city: string;
    rarity: string;
    created: string;
    price: string;
    pricePh: string;
    area: string;
    areaPh: string;
    photos: string;
    photosHint: string;
    activePlan: string;
    photosUsed: string;
    upgradeStarter: string;
    upgradePro: string;
    uploading: string;
    dropHint: string;
    dropSupport: string;
    uploaded: string;
    addAngle: string;
    primary: string;
    removePhoto: string;
    urlPh: string;
    details: string;
    detailsPh: string;
    hub: string;
    shareNote: string;
    btnPublish: string;
    btnProhibited: string;
    btnDupPhoto: string;
    btnDupItem: string;
    btnUploading: string;
    successTitle: string;
    successBody: string;
    shareTitle: string;
    shareBtn: string;
    marketTitle: string;
    similarFound: string;
    marketBody: string;
    similarLabel: string;
    updatePrice: string;
    keepPrice: string;
    done: string;
    doneBody: string;
    r1: string;
    r2: string;
    r3: string;
    r4: string;
    r5: string;
    y1: string;
    y2: string;
    y3: string;
    y4: string;
    y5: string;
  };
  fbar: {
    price: string;
    min: string;
    max: string;
    apply: string;
    clear: string;
    verified: string;
    anyPrice: string;
    presets: string;
    upTo: string;
  };
  extra: {
    shownInApp: string;
    safeHub: string;
    inspectImage: string;
    removeFilter: string;
    verifiedListingTitle: string;
    verifiedSellerTitle: string;
  };
  postErr: {
    needPhoto: string;
    badPrice: string;
    safetyTitle: string;
    dupPhoto: string;
    readFail: string;
    aiRejected: string;
  };
  share: {
    copy: string;
    copied: string;
    note: string;
  };
  avail: {
    reserved: string;
    reservedNote: string;
    sold: string;
    soldNote: string;
  };
  more: {
    limitReached: string;
    upgrade: string;
    savedTab: string;
    savedTitle: string;
  };
  live: {
    exampleBuyer: string;
    saveFailed: string;
    postedTitle: string;
    postedBody: string;
    loading: string;
    actionFailed: string;
    unavailable: string;
    cancelOrder: string;
    cancelAsk: string;
    cancelYes: string;
    cancelKeep: string;
    cancelled: string;
    statusCancelled: string;
    rejected: string;
    ownItem: string;
    reservedByYou: string;
    askBuyer: string;
    sendOffer: string;
    bargainMsg: string;
    quickTitle: string;
    quickSub: string;
    trades: string;
    chat: string;
    fullDetails: string;
    zoomIn: string;
    zoomOut: string;
    zoomReset: string;
    zoomHint: string;
    dealTitle: string;
    dealSub: string;
    dealSealed: string;
    dealAt: string;
    dealWho: string;
    dealPrice: string;
    dealHub: string;
    dealRef: string;
    dealNote: string;
    dealGo: string;
    dealBack: string;
  };
  time: {
    now: string;
    minutes: string;
    hours: string;
    yesterday: string;
    days: string;
    weeks: string;
    months: string;
    years: string;
  };
  auth: {
    titleSignup: string;
    titleSignin: string;
    subSignup: string;
    subSignin: string;
    tabSignup: string;
    tabSignin: string;
    fullName: string;
    city: string;
    telegram: string;
    telegramHint: string;
    optional: string;
    phone: string;
    email: string;
    password: string;
    trustTitle: string;
    trustBody: string;
    processing: string;
    submitSignup: string;
    submitSignin: string;
    haveAccount: string;
    noAccount: string;
    createAccount: string;
    forgot: string;
    errName: string;
    errEmail: string;
    errPassword: string;
    errPhone: string;
    successSignup: string;
    successSignin: string;
    errResetEmail: string;
    resetSent: string;
  };

  categoryNames: Record<CollectibleCategory, string>;
}

export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

const en: UiStrings = {
  nav: {
    newFeatured: 'New & Featured',
    phonesTech: 'Phones & Tech',
    vehicles: 'Vehicles',
    fashion: 'Fashion',
    homeDecor: 'Home & Decor',
    swapsBarter: 'Swaps & Barter',
    home: 'Home',
    categories: 'Categories',
    chats: 'Chats',
    myAds: 'My Ads',
    admin: 'Admin',
    marketplaceFeed: 'Marketplace',
    myAccount: 'My Account',
    postAd: 'Post an ad',
  },
  header: {
    search: 'Search',
    ethiopianCities: 'Ethiopian cities',
    selectCity: 'Select your city',
    alerts: 'Alerts & notifications',
    chat: 'Messages',
    settings: 'Settings',
    preferences: 'Preferences',
    theme: 'Theme',
    dark: 'Dark',
    light: 'Light',
    currency: 'Currency',
    language: 'Language',
    seoInspector: 'SEO meta inspector',
    adminModeration: 'Admin moderation',
    signIn: 'Sign in',
    menu: 'Menu',
  },
  hero: {
    kicker: 'Verified sellers',
    kickerSub: 'Safe in-person exchange',
    shopLatest: 'Browse listings',
    postListing: 'Post a free ad',
    statListings: 'Active listings',
    statCities: 'Cities covered',
    statProtected: 'Buyer protection',
    statLanguages: 'Languages',
  },
  feed: {
    listingsAvailable: '{count} listings available',
    feedSubtitle: 'Protected by verified exchange hubs and payment escrow',
    activeFilters: 'Active filters:',
    searchChip: 'Search: "{q}"',
    under: 'Under {price}',
    resetAll: 'Reset all',
    tipTitle: 'Tip:',
    tip: 'Swipe a card right to save it · Long-press for a quick look',
    noResultsTitle: 'No matching items found',
    noResultsBody: 'No listings match your filters. Try a different search or clear the filters.',
    resetAllFilters: 'Reset all filters',
    refreshed: 'Feed refreshed',
    itemHidden: 'Item hidden from your feed',
    bunaBlessing: 'Buna Blessing',
    handshakeDeal: 'Handshake Deal',
    gridView: 'Grid view',
    compactView: 'Compact view',
    dismiss: 'Dismiss',
  },
  card: {
    view: 'View',
    save: 'Save',
    savedToast: 'Saved to watchlist',
    removedToast: 'Removed from saved',
    removeSaved: 'Remove from saved',
    inspect: 'Quick look',
    pass: 'Pass',
    verifiedSeller: "Verified",
    verifiedListing: "Guaranteed",
    newSeller: 'New seller',
  },
  filters: {
    browseAll: 'Browse all',
    allCities: 'All Ethiopia',
    allConditions: 'All conditions',
    sortLatest: 'Newest first',
    sortPriceAsc: 'Price: low to high',
    sortPriceDesc: 'Price: high to low',
    sortPopular: 'Most popular',
    reset: 'Reset',
    subcategories: '{name} subcategories',
    showAll: 'All {name}',
  },
  conditions: {
    'Brand New': 'Brand New',
    'Like New': 'Like New',
    'Used - Excellent': 'Used - Excellent',
    'Used - Good': 'Used - Good',
    Refurbished: 'Refurbished',
    'For Parts': 'For Parts',
  },
  footer: {
    allItems: 'All items',
    plans: 'Plans & pricing',
    tagline: 'Phones, electronics, vehicles, fashion, real estate and more — traded safely across Ethiopia.',
    safety: 'Verified handoffs · Safe exchange hubs in Addis Ababa & regional cities · Telebirr & CBE protection',
    rights: 'All rights reserved.',
  },
  common: {
    close: 'Close',
  },
  wise: {
    title: "For You",
    matches: "{count} matches",
    subtitle: "Tailor the marketplace to your city, budget and interests",
    tailorForMe: "Tailor for me",
    tailored: "Tailored for you",
    myCity: "My city:",
    beans: "{count} beans",
    preferences: "Preferences",
    reset: "Reset preferences",
    budgetCap: "Budget cap:",
    anyBudget: "Any budget",
    under: "Under {price}",
    verifiedOnly: "Verified sellers only",
    interests: "Interests:",
    safeTitle: "Safe handoff:",
    safeBody: "Inspect the item in person before funds are released. Telebirr & CBE supported.",
    guarantee: "Buyer protection on every deal",
  },
  offer: {
    title: "Make an offer",
    asking: "Asking price:",
    noteLabel: "Note to the seller (optional)",
    notePlaceholder: "e.g. I can meet at a safe exchange hub tomorrow.",
    submit: "Send offer to {seller}",
    protection: "Payment is held until you inspect the item in person.",
    successTitle: "Offer sent",
    successBody: "Sent to {seller}. Follow the conversation in your chats.",
    defaultMessage: "Hello, I would like to offer {price} for \"{title}\".",
  },
  swap: {
    title: "Propose a swap",
    receive: "You receive",
    offering: "Item you offer",
    offeringPlaceholder: "e.g. Samsung Galaxy S23, 256GB",
    photo: "Photo of your item:",
    photoPlaceholder: "Photo link (https://…)",
    cash: "Cash difference",
    even: "Even swap",
    iPay: "I pay the difference",
    sellerPays: "Seller pays the difference",
    cashPlaceholder: "Amount in Birr",
    noteLabel: "Note",
    notePlaceholder: "Condition, papers, or the exchange hub you prefer…",
    send: "Send swap proposal",
    successTitle: "Swap proposal sent",
    successBody: "The seller has been notified. If you both agree, both items are inspected at a safe exchange hub.",
    msgEven: "an even exchange",
    msgIPay: "an additional {price} from me",
    msgSellerPays: "{price} from you",
    defaultMessage: "Hello! I'd like to swap my \"{item}\" for this item with {terms}.",
  },
  quickBuy: {
    title: "Quick buy",
    badge: "Escrow",
    subtitle: "Pay now, inspect in person before the seller is paid",
    seller: "Seller: {name}",
    method: "Payment method",
    card: "Card",
    hub: "Exchange hub",
    hubNote: "Your payment is held until you inspect the item at the hub.",
    protection: "Buyer protection:",
    protectionBody: "if the item doesn't match the listing, you can open a dispute.",
    processing: "Starting your deal…",
    buy: "Buy now · {price}",
    demo: "Demo mode: no real payment is taken.",
    okLabel: "Deal started",
    okTitle: "Your payment is held",
    okBody: "Your payment for \"{title}\" is held until you inspect the item in person.",
    pinLabel: "Inspection code",
    pinNote: "Show this code to the hub agent when you receive your item.",
    track: "View in vault",
    chat: "Chat with seller",
    close: "Close",
  },
  escrow: {
    title: "Secure purchase",
    titleDone: "Payment held",
    seller: "Seller: {name}",
    howTitle: "How buyer protection works",
    step1T: "Payment held",
    step1B: "Your payment is held by Agoza. The seller is not paid up front.",
    step2T: "In-person inspection",
    step2B: "Check the item at a verified hub, or when the courier arrives, using your private code.",
    step3T: "Approval",
    step3B: "Money is released only after you confirm the item is as described.",
    methodLabel: "How do you want to receive it?",
    meetup: "Meet at a hub",
    meetupDesc: "Meet at a verified bank or partner location.",
    courier: "Courier delivery",
    courierDesc: "Delivered to your door with an inspection window.",
    hubLabel: "Exchange hub",
    payLabel: "Pay with",
    bank: "Bank transfer",
    card: "Card",
    instant: "Instant",
    direct: "Direct",
    global: "Global",
    subtotal: "Item price",
    feeLabel: "Buyer protection fee",
    feeValue: "Free",
    total: "Total held",
    processing: "Processing…",
    deposit: "Pay {price} and hold it safely",
    doneTitle: "Payment held",
    doneBody: "Your payment is held. {name} has been notified to meet you at the hub. Demo mode: no real payment is taken.",
    codeLabel: "Private inspection code",
    noShare: "Don't share before inspecting",
    codeNote: "Give this code to the seller only after you have held and checked the item in person.",
    view: "Done, view order",
    close: "Close",
  },
  dash: {
    account: "My account",
    verified: "Verified trader",
    cityLine: "{city}, Ethiopia",
    upgradePlan: "Upgrade plan",
    managePlan: "Manage plan",
    postAd: "Post a new ad",
    adminTitle: "Admin and moderation panel",
    adminBody: "Staff tools to review flagged ads and moderate users.",
    adminBtn: "Open admin panel →",
    tabAds: "My ads ({n})",
    tabOffers: "Offers & swaps ({n})",
    tabDeals: "Deals ({n})",
    tabProfile: "Profile",
    tabPlan: "My plan ({plan})",
    adsTitle: "Active listings",
    createListing: "+ New listing",
    noAdsTitle: "You have no active ads yet",
    noAdsBody: "Sell phones, cars, electronics or services to buyers across Ethiopia.",
    postFirst: "+ Post your first ad free",
    sold: "Sold",
    active: "Active",
    views: "{n} views",
    markSold: "Mark as sold",
    markedSold: "\"{title}\" marked as sold.",
    removed: "\"{title}\" removed.",
    deleteAd: "Delete ad",
    offersTitle: "Offers and swap requests",
    noOffers: "No offers or swap proposals yet.",
    offerFor: "For: {title}",
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
    countered: "Countered",
    accept: "Accept",
    decline: "Decline",
    offerAccepted: "Offer accepted.",
    offerDeclined: "Offer declined.",
    offered: "Offered: {price}",
    swapOffer: "Swap: \"{item}\" + {price}",
    dealsTitle: "Protected deals",
    noDeals: "No protected deals yet.",
    completed: "Completed",
    inTrust: "Payment held",
    hub: "Exchange hub: {name}",
    code: "Inspection code:",
    verifyRelease: "Confirm inspection and release payment",
    dealDone: "Deal completed",
    released: "Inspection confirmed and payment released for \"{title}\".",
    sellerName: "Seller: {name}",
    profileTitle: "Profile",
    signOut: "Sign out",
    cityLabel: "City",
    telegram: "Telegram",
    telegramHint: "For direct trade alerts",
    phone: "Phone number",
    rating: "Rating",
    ratingHint: "Based on completed deals",
    noRating: "No ratings yet",
    activePill: "Active",
    changePlan: "Change plan",
    upgradePaid: "Upgrade to Starter or Pro",
    activeAds: "Active ads",
    highRes: "High resolution",
    platformFee: "Platform fee",
    priority: "Priority level",
    availablePlans: "Available seller plans:",
    maxN: "{n} max",
    unlimitedInf: "∞ Unlimited",
    freeShort: "3 listings · 1 photo · standard",
    starterShort: "15 listings · 4 photos · 2x boost",
    proShort: "Unlimited · 10 photos · 0% fee",
    vaultSub: "{city} · Member since {year}",
    vaultPost: "+ Post a new listing",
    savedTitle: "Saved items ({n})",
    browseMore: "Browse more →",
    noSaved: "You haven't saved any items yet.",
    myListingsTitle: "Your listings ({n})",
    addListing: "+ Add listing",
    noListed: "You haven't listed anything yet.",
    listFirst: "List your first item",
    ads: "ads",
  },
  detail: {
    share: "Share",
    linkCopied: "Link copied",
    inspectHint: "Click the photo to view it full size",
    descTitle: "Description and specifications",
    warrantyTitle: "Warranty and documents",
    openSwaps: "Seller is open to swaps and trade-ins",
    asking: "Asking price",
    condition: "Condition",
    brand: "Brand",
    model: "Model",
    inspection: "In-person inspection",
    inspectionReady: "Safe exchange hub available",
    marketTitle: "Fair market price check",
    similar: "{n} similar listings",
    marketBody: "We compare similar listings on Agoza so you can judge whether the price is fair.",
    lowest: "Lowest on Agoza",
    average: "Market average",
    stance: "This listing is",
    below: "Below market",
    fair: "Fair",
    above: "Above market",
    compareTitle: "Compare with similar listings",
    cheaper: "{price} cheaper ({pct}%)",
    higher: "{price} higher (+{pct}%)",
    qualityNote: "Quality note:",
    conditionMatch: "Condition match:",
    compareBtn: "View this listing",
    swapsClosed: "Swaps closed",
    messageSeller: "Message seller",
    ratingTitle: "Seller rating",
    noRatingYet: "No reviews yet",
    reviewsCount: "{n} reviews",
    viewReviews: "View reviews",
    hideReviews: "Hide reviews",
    buyerReviews: "Buyer reviews ({n})",
    writeReview: "+ Write a review",
    cancel: "Cancel",
    reviewDone: "Review submitted. Thank you!",
    yourRating: "Your rating:",
    reviewPlaceholder: "Share your experience with this seller: item condition, meetup, accuracy…",
    submitRating: "Submit review",
    noReviews: "No reviews yet. Be the first to trade and review.",
    footer: "Your payment is held by Agoza until you inspect the item in person at a safe exchange hub.",
    verifiedBuyer: "Verified purchase",
  },
  misc: {
    sliderTitle: "Offer slider",
    ofAsk: "{pct}% of asking price",
    yourOffer: "Your offer:",
    savings: "You save",
    aboveAsk: "Above asking",
    min: "Min: {price}",
    askingPrice: "Asking: {price}",
    max: "Max: {price}",
    fullAsk: "Full price",
    likelyHigh: "Likely to be accepted",
    likelyFair: "Reasonable offer",
    likelyLow: "Low offer — the seller may decline",
    chatBack: "All chats",
    chatTitle: "Messages",
    chatActive: "{n} conversations",
    chatSingle: "1 conversation",
    chatSearch: "Search by seller or item…",
    chatNone: "No conversations match \"{q}\"",
    viewItem: "View item",
    chatSafeTitle: "Buyer protection",
    chatSafeBody: "Don't pay outside Agoza before you have inspected the item in person.",
    bargainSlider: "Offer slider",
    chip1: "Is this still available?",
    chip1m: "Is this still available?",
    chip2: "Meet at a safe hub?",
    chip2m: "Can we meet at a safe exchange hub?",
    chip3: "Best cash price?",
    chip3m: "What is your best cash price?",
    chip4: "Open to a swap?",
    chip4m: "Are you open to a swap with a cash balance?",
    msgPlaceholder: "Message {name}…",
    send: "Send message",
    searchPlaceholder: "Search phones, laptops, cars, coffee, fashion, home…",
    cancel: "Cancel",
    allItems: "All items",
    popular: "Popular searches",
    resultsOne: "{n} result found",
    resultsMany: "{n} results found",
    forQuery: " for \"{q}\"",
    swap: "Swap",
    showAll: "Show all results",
    viewAll: "View all in the feed",
    clearSearch: "Clear search",
    allCategories: "All categories",
    catTitle: "Categories",
    catSub: "Pick a category or browse its subcategories",
    close: "Close",
    catSearch: "Search categories and subcategories…",
    found: "{n} matches",
    noCats: "No categories match \"{q}\"",
    allIn: "All {name}",
    alertsConfigure: "Alert settings",
    alertPrefs: "Alert preferences and contact details",
    alertPrefsBody: "Choose where Agoza sends real-time updates, inspection codes and offers.",
    phoneLabel: "Phone number for SMS alerts",
    emailLabel: "Email address for receipts",
    settingsSaved: "Settings updated",
    savePrefs: "Save preferences",
    fProtected: "Protected",
    fSwaps: "Swaps",
    fOffers: "Offers",
    fListings: "Listings",
    fAll: "All",
  },
  post: {
    title: "Post an ad",
    photoUnique: "To keep Agoza trustworthy and avoid duplicate ads, please upload a real, different photo of your item.",
    photoOk: "Photo uploaded and checked.",
    listingTitle: "Listing title",
    titlePh: "e.g. Toyota RAV4 2022 Hybrid AWD or iPhone 15 Pro 256GB",
    category: "Category and subcategory",
    condition: "Condition",
    city: "City",
    rarity: "Listing priority",
    created: "Model year",
    price: "Price in Birr",
    pricePh: "e.g. 45000",
    area: "Area or specs",
    areaPh: "e.g. Bole Medhanialem or Piazza",
    photos: "Item photos",
    photosHint: "Upload real photos of your item: drag and drop, choose a file, or use your camera.",
    activePlan: "Plan:",
    photosUsed: "{n} / {max} photos used",
    upgradeStarter: "Upgrade to Starter ({price}) for 4 photos",
    upgradePro: "Upgrade to Pro ({price}) for 10 photos",
    uploading: "Uploading and stamping…",
    dropHint: "Choose a photo from your device or drag it here",
    dropSupport: "JPG, PNG or WEBP. Camera capture works on mobile.",
    uploaded: "Uploaded photos ({n})",
    addAngle: "+ Add another angle",
    primary: "Main photo",
    removePhoto: "Remove photo",
    urlPh: "Or paste an image link (https://…)",
    details: "Details and features",
    detailsPh: "Condition, accessories, warranty, battery health, customs status…",
    hub: "Safe meetup hub",
    shareNote: "After you publish, you can open ready-made share previews for Telegram and Facebook.",
    btnPublish: "Publish ad",
    btnProhibited: "Prohibited item: remove banned words to continue",
    btnDupPhoto: "Duplicate photo: upload a different photo to continue",
    btnDupItem: "Duplicate item: change the photo to continue",
    btnUploading: "Uploading photo…",
    successTitle: "Ad published",
    successBody: "Your ad is live on Agoza.",
    shareTitle: "Share your ad",
    shareBtn: "View share previews",
    marketTitle: "Market price review",
    similarFound: "{n} similar items found",
    marketBody: "We compare similar listings so prices stay fair for buyers. You can keep your price or match the lowest one.",
    similarLabel: "Similar listings on Agoza:",
    updatePrice: "Update to competitive price ({price})",
    keepPrice: "Keep my asking price ({price})",
    done: "Done, view in marketplace",
    doneBody: "Done",
    r1: "Standard",
    r2: "Fast handshake",
    r3: "High demand",
    r4: "Premium",
    r5: "Custom",
    y1: "2024 – 2025 (latest)",
    y2: "2020 – 2023",
    y3: "2015 – 2019",
    y4: "2010 – 2014",
    y5: "Before 2010",
  },
  fbar: {
    price: "Price",
    min: "Min",
    max: "Max",
    apply: "Apply",
    clear: "Clear",
    verified: "Verified sellers",
    anyPrice: "Any price",
    presets: "Quick ranges",
    upTo: "Up to {price}",
  },
  extra: {
    shownInApp: "Shown in app",
    safeHub: "Safe meetup hub:",
    inspectImage: "View full image",
    removeFilter: "Remove filter",
    verifiedListingTitle: "Listing checked by Agoza",
    verifiedSellerTitle: "Seller identity verified",
  },
  postErr: {
    needPhoto: "Add at least one photo of your item.",
    badPrice: "Enter a price in Birr greater than 0.",
    safetyTitle: "This item can't be listed",
    dupPhoto: "This photo is already used in another listing. Please upload your own photo of the item.",
    readFail: "We couldn't read that image. Try a JPG or PNG photo.",
    aiRejected: "Our safety check flagged this listing. Edit the title or description and try again.",
  },
  share: {
    copy: "Copy link",
    copied: "Link copied",
    note: "After you publish, share your ad on Telegram, Facebook or WhatsApp.",
  },
  avail: {
    reserved: "Reserved",
    reservedNote: "Another buyer's payment is being held for this item. It becomes available again if that deal is cancelled.",
    sold: "Sold",
    soldNote: "This item has been sold.",
  },
  more: {
    limitReached: "You've reached your plan's limit of {n} active ads. Mark an ad as sold or upgrade your plan to post more.",
    upgrade: "See plans",
    savedTab: "Saved ({n})",
    savedTitle: "Saved items",
  },
  live: {
    exampleBuyer: "You",
    saveFailed: "Could not save. Check your connection and try again.",
    postedTitle: "Your ad is live",
    postedBody: "“{title}” is now on Agoza for {price}.",
    loading: "Loading listings…",
    actionFailed: "That didn’t work. Check your connection and try again.",
    unavailable: "This item is no longer available, or the request could not be sent. Please try again.",
    cancelOrder: "Cancel order",
    cancelAsk: "Cancel this order? The item becomes available to other buyers again.",
    cancelYes: "Yes, cancel it",
    cancelKeep: "Keep order",
    cancelled: "Order cancelled. The item is available again.",
    statusCancelled: "Cancelled",
    rejected: "Not approved",
    ownItem: "This is your own ad.",
    reservedByYou: "You reserved this item. See it under Deals in your account.",
    askBuyer: "Ask the buyer for the code when you meet. The buyer releases the payment.",
    sendOffer: "Send offer ({price})",
    bargainMsg: "My offer: {price} ({pct}% of the asking price).",
    quickTitle: "Quick look",
    quickSub: "Zoom in to check the item’s details",
    trades: "{n} completed deals",
    chat: "Chat",
    fullDetails: "Full details",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    zoomReset: "Reset zoom",
    zoomHint: "Double-tap or pinch to zoom",
    dealTitle: "Example deal",
    dealSub: "This is how an agreed price looks. It is not a real deal.",
    dealSealed: "Price agreed",
    dealAt: "Agreed at {price}",
    dealWho: "Buyer {buyer} and seller {seller} agreed on this price.",
    dealPrice: "Agreed price:",
    dealHub: "Exchange hub:",
    dealRef: "Deal reference:",
    dealNote: "The payment is held until the item has been inspected in person.",
    dealGo: "Continue to secure purchase",
    dealBack: "Keep browsing",
  },
  time: {
    now: "just now",
    minutes: "{n} min ago",
    hours: "{n} h ago",
    yesterday: "yesterday",
    days: "{n} days ago",
    weeks: "{n} wk ago",
    months: "{n} mo ago",
    years: "{n} yr ago",
  },
  auth: {
    titleSignup: "Create your account",
    titleSignin: "Welcome back",
    subSignup: "Join verified Ethiopian buyers and sellers",
    subSignin: "Sign in to manage your ads, offers and deals",
    tabSignup: "Sign up",
    tabSignin: "Sign in",
    fullName: "Full name",
    city: "Your city",
    telegram: "Telegram username",
    telegramHint: "Get instant alerts for offers and swaps on Telegram.",
    optional: "optional",
    phone: "Phone number",
    email: "Email address",
    password: "Password",
    trustTitle: "Agoza trust & buyer protection",
    trustBody: "By creating an account you agree to trade responsibly and meet at designated safe exchange hubs.",
    processing: "Processing…",
    submitSignup: "Create account",
    submitSignin: "Sign in",
    haveAccount: "Already have an account?",
    noAccount: "Don't have an account yet?",
    createAccount: "Create a free account",
    forgot: "Forgot password?",
    errName: "Please enter your full name.",
    errEmail: "Please enter a valid email address.",
    errPassword: "Password must be at least 6 characters.",
    errPhone: "Please enter your phone number (+251…).",
    successSignup: "Account created! Check your email to verify, then sign in.",
    successSignin: "Signed in successfully!",
    errResetEmail: "Enter your email above to reset your password.",
    resetSent: "Password reset link sent to your email.",
  },
  categoryNames: {
    all: 'All Items',
    'art-collectibles': 'Decor & Crafts',
    'phones-tablets': 'Phones & Tablets',
    'electronics-laptops': 'Electronics & Tech',
    'vehicles-cars': 'Vehicles & Auto',
    'property-realestate': 'Real Estate',
    'fashion-clothes': 'Fashion & Habesha Kemis',
    'home-furniture': 'Home & Living',
    'agriculture-food': 'Agriculture & Coffee',
    'books-cultural': 'Books & Heritage',
    'jobs-services': 'Services & Trades',
  },
};





/** English UI strings (other languages live in ./locales and load on demand). */
export const UI_STRINGS: { en: UiStrings } = { en };

/** Deep-merges `override` onto `base`, ignoring missing/empty values. */
export function deepMerge<T>(base: T, override?: DeepPartial<T>): T {
  if (!override) return base;
  const out: any = Array.isArray(base) ? [...(base as any)] : { ...(base as any) };
  for (const key of Object.keys(override) as (keyof T)[]) {
    const val = (override as any)[key];
    if (val === undefined || val === null || val === '') continue;
    const baseVal = (base as any)[key];
    out[key] =
      typeof val === 'object' && !Array.isArray(val) && baseVal && typeof baseVal === 'object'
        ? deepMerge(baseVal, val)
        : val;
  }
  return out;
}

/** Fills `{name}` placeholders: fmt('Under {price}', { price: '5,000 Br' }). */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}
