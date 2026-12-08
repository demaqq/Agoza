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

const am: DeepPartial<UiStrings> = {
  nav: {
    newFeatured: 'አዲስ እና ተመራጭ',
    phonesTech: 'ስልክ እና ቴክ',
    vehicles: 'ተሽከርካሪዎች',
    fashion: 'ፋሽን',
    homeDecor: 'ቤት እና ማስጌጫ',
    swapsBarter: 'ልውውጥ',
    home: 'መነሻ',
    categories: 'ምድቦች',
    chats: 'መልዕክቶች',
    myAds: 'ማስታወቂያዎቼ',
    admin: 'አስተዳዳሪ',
    marketplaceFeed: 'ገበያ',
    myAccount: 'የእኔ መለያ',
    postAd: 'ማስታወቂያ ይለጥፉ',
  },
  header: {
    search: 'ፈልግ',
    ethiopianCities: 'የኢትዮጵያ ከተሞች',
    selectCity: 'ከተማዎን ይምረጡ',
    alerts: 'ማሳወቂያዎች',
    chat: 'መልዕክቶች',
    settings: 'ቅንብሮች',
    preferences: 'ምርጫዎች',
    theme: 'ገጽታ',
    dark: 'ጨለማ',
    light: 'ብርሃን',
    currency: 'ገንዘብ',
    language: 'ቋንቋ',
    seoInspector: 'የSEO መመርመሪያ',
    adminModeration: 'የአስተዳዳሪ ቁጥጥር',
    signIn: 'ይግቡ',
    menu: 'ማውጫ',
  },
  hero: {
    kicker: 'የተረጋገጡ ሻጮች',
    kickerSub: 'ደህንነቱ የተጠበቀ ፊት ለፊት ልውውጥ',
    shopLatest: 'ማስታወቂያዎችን ያስሱ',
    postListing: 'በነፃ ይለጥፉ',
    statListings: 'ንቁ ማስታወቂያዎች',
    statCities: 'ከተሞች',
    statProtected: 'የገዢ ጥበቃ',
    statLanguages: 'ቋንቋዎች',
  },
  feed: {
    listingsAvailable: '{count} ማስታወቂያዎች ይገኛሉ',
    feedSubtitle: 'በተረጋገጡ የልውውጥ ማዕከላት እና በክፍያ ዋስትና የተጠበቀ',
    activeFilters: 'ንቁ ማጣሪያዎች፦',
    searchChip: 'ፍለጋ፦ "{q}"',
    under: 'ከ{price} በታች',
    resetAll: 'ሁሉንም አፅዳ',
    tipTitle: 'ጠቃሚ ምክር፦',
    tip: 'ለማስቀመጥ ካርዱን ወደ ቀኝ ያንሸራትቱ · ለፈጣን እይታ ረጅም ይጫኑ',
    noResultsTitle: 'ምንም ተዛማጅ ዕቃ አልተገኘም',
    noResultsBody: 'ከማጣሪያዎችዎ ጋር የሚዛመድ ማስታወቂያ የለም። ሌላ ቃል ይሞክሩ ወይም ማጣሪያዎችን ያፅዱ።',
    resetAllFilters: 'ሁሉንም ማጣሪያዎች አፅዳ',
    refreshed: 'ገበያው ታድሷል',
    itemHidden: 'ዕቃው ከዝርዝርዎ ተደብቋል',
    bunaBlessing: 'የቡና ምርቃት',
    handshakeDeal: 'የስምምነት እጅ መጨባበጥ',
    gridView: 'የፍርግርግ እይታ',
    compactView: 'የታመቀ እይታ',
    dismiss: 'ዝጋ',
  },
  card: {
    view: 'ይመልከቱ',
    save: 'አስቀምጥ',
    savedToast: 'ተቀምጧል',
    removedToast: 'ከተቀመጡት ተወግዷል',
    removeSaved: 'ከተቀመጡት አስወግድ',
    inspect: 'ፈጣን እይታ',
    pass: 'እለፍ',
    verifiedSeller: "የተረጋገጠ",
    verifiedListing: "ዋስትና ያለው",
    newSeller: 'አዲስ ሻጭ',
  },
  filters: {
    browseAll: 'ሁሉንም ያስሱ',
    allCities: 'መላው ኢትዮጵያ',
    allConditions: 'ሁሉም ሁኔታዎች',
    sortLatest: 'አዲሶቹ መጀመሪያ',
    sortPriceAsc: 'ዋጋ፦ ከዝቅተኛ ወደ ከፍተኛ',
    sortPriceDesc: 'ዋጋ፦ ከከፍተኛ ወደ ዝቅተኛ',
    sortPopular: 'በጣም ተወዳጅ',
    reset: 'አፅዳ',
    subcategories: 'የ{name} ንዑስ ምድቦች',
    showAll: 'ሁሉም {name}',
  },
  conditions: {
    'Brand New': 'አዲስ',
    'Like New': 'እንደ አዲስ',
    'Used - Excellent': 'ያገለገለ - በጣም ጥሩ',
    'Used - Good': 'ያገለገለ - ጥሩ',
    Refurbished: 'የታደሰ',
    'For Parts': 'ለመለዋወጫ',
  },
  footer: {
    allItems: 'ሁሉም ዕቃዎች',
    plans: 'ዕቅዶች እና ዋጋ',
    tagline: 'ስልኮች፣ ኤሌክትሮኒክስ፣ ተሽከርካሪዎች፣ ፋሽን፣ ቤቶች እና ሌሎችም — በመላው ኢትዮጵያ በደህንነት ይገበያዩ።',
    safety: 'የተረጋገጠ ርክክብ · በአዲስ አበባ እና በክልል ከተሞች የሚገኙ ደህንነታቸው የተጠበቀ የልውውጥ ማዕከላት · የቴሌብር እና የንግድ ባንክ ጥበቃ',
    rights: 'መብቱ በህግ የተጠበቀ ነው።',
  },
  common: { close: 'ዝጋ' },
  wise: {
    title: "ለእርስዎ",
    matches: "{count} ተዛማጆች",
    subtitle: "ገበያውን በከተማዎ፣ በበጀትዎ እና በፍላጎትዎ ያስተካክሉ",
    tailorForMe: "ለእኔ አስተካክል",
    tailored: "ለእርስዎ ተስተካክሏል",
    myCity: "ከተማዬ፦",
    beans: "{count} ፍሬዎች",
    preferences: "ምርጫዎች",
    reset: "ምርጫዎችን አፅዳ",
    budgetCap: "የበጀት ገደብ፦",
    anyBudget: "ማንኛውም በጀት",
    under: "ከ{price} በታች",
    verifiedOnly: "የተረጋገጡ ሻጮች ብቻ",
    interests: "ፍላጎቶች፦",
    safeTitle: "ደህንነቱ የተጠበቀ ርክክብ፦",
    safeBody: "ገንዘቡ ከመለቀቁ በፊት ዕቃውን በአካል ይመርምሩ። ቴሌብር እና የንግድ ባንክ ይደገፋሉ።",
    guarantee: "በሁሉም ግብይት የገዢ ጥበቃ",
  },
  offer: {
    title: "ዋጋ ያቅርቡ",
    asking: "የመጀመሪያ ዋጋ፦",
    noteLabel: "ለሻጩ መልዕክት (አማራጭ)",
    notePlaceholder: "ለምሳሌ፦ ነገ ደህንነቱ በተጠበቀ የልውውጥ ማዕከል መገናኘት እችላለሁ።",
    submit: "ለ{seller} ቅናሽ ላክ",
    protection: "ዕቃውን በአካል እስኪመረምሩ ድረስ ክፍያው ተይዞ ይቆያል።",
    successTitle: "ቅናሽ ተልኳል",
    successBody: "ለ{seller} ተልኳል። ውይይቱን በመልዕክቶችዎ ውስጥ ይከታተሉ።",
    defaultMessage: "ሰላም፣ ለ\"{title}\" {price} ማቅረብ እፈልጋለሁ።",
  },
  swap: {
    title: "ልውውጥ ያቅርቡ",
    receive: "የሚቀበሉት",
    offering: "የሚያቀርቡት ዕቃ",
    offeringPlaceholder: "ለምሳሌ፦ ሳምሰንግ ጋላክሲ S23፣ 256GB",
    photo: "የዕቃዎ ፎቶ፦",
    photoPlaceholder: "የፎቶ ሊንክ (https://…)",
    cash: "የገንዘብ ልዩነት",
    even: "እኩል ልውውጥ",
    iPay: "ልዩነቱን እከፍላለሁ",
    sellerPays: "ልዩነቱን ሻጩ ይከፍላል",
    cashPlaceholder: "መጠን በብር",
    noteLabel: "ማስታወሻ",
    notePlaceholder: "ሁኔታ፣ ሰነዶች ወይም የሚመርጡት የልውውጥ ማዕከል…",
    send: "የልውውጥ ጥያቄ ላክ",
    successTitle: "የልውውጥ ጥያቄ ተልኳል",
    successBody: "ሻጩ ተነግሮታል። ሁለታችሁም ከተስማማችሁ ሁለቱም ዕቃዎች በደህንነቱ በተጠበቀ የልውውጥ ማዕከል ይመረመራሉ።",
    msgEven: "እኩል ልውውጥ",
    msgIPay: "ከእኔ ተጨማሪ {price}",
    msgSellerPays: "ከእርስዎ {price}",
    defaultMessage: "ሰላም! የእኔን \"{item}\" ለዚህ ዕቃ በ{terms} መለወጥ እፈልጋለሁ።",
  },
  quickBuy: {
    title: "ፈጣን ግዢ",
    badge: "ዋስትና",
    subtitle: "አሁን ይክፈሉ፤ ሻጩ ከመከፈሉ በፊት በአካል ይመርምሩ",
    seller: "ሻጭ፦ {name}",
    method: "የክፍያ ዘዴ",
    card: "ካርድ",
    hub: "የልውውጥ ማዕከል",
    hubNote: "ዕቃውን በማዕከሉ እስኪመረምሩ ድረስ ክፍያዎ ተይዞ ይቆያል።",
    protection: "የገዢ ጥበቃ፦",
    protectionBody: "ዕቃው ከማስታወቂያው ጋር ካልተመሳሰለ ቅሬታ ማቅረብ ይችላሉ።",
    processing: "ግዢዎ በመጀመር ላይ…",
    buy: "አሁን ይግዙ · {price}",
    demo: "የሙከራ ሁኔታ፦ እውነተኛ ክፍያ አይወሰድም።",
    okLabel: "ግዢ ተጀምሯል",
    okTitle: "ክፍያዎ ተይዟል",
    okBody: "ለ\"{title}\" የከፈሉት ዕቃውን በአካል እስኪመረምሩ ድረስ ተይዞ ይቆያል።",
    pinLabel: "የምርመራ ኮድ",
    pinNote: "ዕቃውን ሲረከቡ ይህን ኮድ ለማዕከሉ ወኪል ያሳዩ።",
    track: "በካዝና ይመልከቱ",
    chat: "ሻጩን ያነጋግሩ",
    close: "ዝጋ",
  },
  escrow: {
    title: "ደህንነቱ የተጠበቀ ግዢ",
    titleDone: "ክፍያ ተይዟል",
    seller: "ሻጭ፦ {name}",
    howTitle: "የገዢ ጥበቃ እንዴት ይሰራል",
    step1T: "ክፍያ መያዝ",
    step1B: "ክፍያዎ በአጎዛ ይያዛል። ሻጩ አስቀድሞ አይከፈለውም።",
    step2T: "በአካል ምርመራ",
    step2B: "ዕቃውን በተረጋገጠ ማዕከል ወይም ተላላኪው ሲደርስ በግል ኮድዎ ይመርምሩ።",
    step3T: "ማረጋገጫ",
    step3B: "ዕቃው እንደተገለጸው መሆኑን ካረጋገጡ በኋላ ብቻ ገንዘቡ ይለቀቃል።",
    methodLabel: "እንዴት መቀበል ይፈልጋሉ?",
    meetup: "በማዕከል መገናኘት",
    meetupDesc: "በተረጋገጠ ባንክ ወይም አጋር ቦታ ይገናኙ።",
    courier: "በተላላኪ ማድረስ",
    courierDesc: "በምርመራ ጊዜ ወደ በርዎ ይደርሳል።",
    hubLabel: "የልውውጥ ማዕከል",
    payLabel: "በዚህ ይክፈሉ",
    bank: "የባንክ ዝውውር",
    card: "ካርድ",
    instant: "ወዲያውኑ",
    direct: "ቀጥታ",
    global: "ዓለም አቀፍ",
    subtotal: "የዕቃው ዋጋ",
    feeLabel: "የገዢ ጥበቃ ክፍያ",
    feeValue: "ነፃ",
    total: "በአጠቃላይ የተያዘ",
    processing: "በሂደት ላይ…",
    deposit: "{price} ይክፈሉ እና በደህና ያስያዙ",
    doneTitle: "ክፍያ ተይዟል",
    doneBody: "ክፍያዎ ተይዟል። {name} በማዕከሉ እንዲገናኝዎ ተነግሮታል። የሙከራ ሁኔታ፦ እውነተኛ ክፍያ አይወሰድም።",
    codeLabel: "የግል የምርመራ ኮድ",
    noShare: "ከመመርመርዎ በፊት አያጋሩ",
    codeNote: "ዕቃውን በአካል ይዘው ከመረመሩ በኋላ ብቻ ይህን ኮድ ለሻጩ ይስጡ።",
    view: "ተጠናቋል፣ ትዕዛዙን ይመልከቱ",
    close: "ዝጋ",
  },
  dash: {
    account: "የእኔ መለያ",
    verified: "የተረጋገጠ ነጋዴ",
    cityLine: "{city}፣ ኢትዮጵያ",
    upgradePlan: "ዕቅድ ያሻሽሉ",
    managePlan: "ዕቅድ ያስተዳድሩ",
    postAd: "አዲስ ማስታወቂያ ይለጥፉ",
    adminTitle: "የአስተዳዳሪና የቁጥጥር ፓነል",
    adminBody: "የተጠቆሙ ማስታወቂያዎችን ለመገምገምና ተጠቃሚዎችን ለመቆጣጠር የሠራተኞች መሣሪያዎች።",
    adminBtn: "የአስተዳዳሪ ፓነል ክፈት →",
    tabAds: "ማስታወቂያዎቼ ({n})",
    tabOffers: "ቅናሾችና ልውውጦች ({n})",
    tabDeals: "ስምምነቶች ({n})",
    tabProfile: "መገለጫ",
    tabPlan: "ዕቅዴ ({plan})",
    adsTitle: "ንቁ ማስታወቂያዎች",
    createListing: "+ አዲስ ማስታወቂያ",
    noAdsTitle: "ገና ንቁ ማስታወቂያ የለዎትም",
    noAdsBody: "ስልኮችን፣ መኪናዎችን፣ ኤሌክትሮኒክስን ወይም አገልግሎቶችን በመላው ኢትዮጵያ ለሚገኙ ገዢዎች ይሽጡ።",
    postFirst: "+ የመጀመሪያ ማስታወቂያዎን በነፃ ይለጥፉ",
    sold: "ተሽጧል",
    active: "ንቁ",
    views: "{n} እይታዎች",
    markSold: "እንደተሸጠ ምልክት አድርግ",
    markedSold: "\"{title}\" እንደተሸጠ ተመልክቷል።",
    removed: "\"{title}\" ተወግዷል።",
    deleteAd: "ማስታወቂያ ሰርዝ",
    offersTitle: "ቅናሾችና የልውውጥ ጥያቄዎች",
    noOffers: "እስካሁን ቅናሽ ወይም የልውውጥ ጥያቄ የለም።",
    offerFor: "ለ፦ {title}",
    pending: "በመጠባበቅ ላይ",
    accepted: "ተቀብለዋል",
    declined: "ተከልክሏል",
    countered: "ተቃራኒ ዋጋ ቀርቧል",
    accept: "ተቀበል",
    decline: "አትቀበል",
    offerAccepted: "ቅናሹ ተቀብሏል።",
    offerDeclined: "ቅናሹ ተከልክሏል።",
    offered: "የቀረበ፦ {price}",
    swapOffer: "ልውውጥ፦ \"{item}\" + {price}",
    dealsTitle: "የተጠበቁ ስምምነቶች",
    noDeals: "እስካሁን የተጠበቀ ስምምነት የለም።",
    completed: "ተጠናቋል",
    inTrust: "ክፍያ ተይዟል",
    hub: "የልውውጥ ማዕከል፦ {name}",
    code: "የምርመራ ኮድ፦",
    verifyRelease: "ምርመራን አረጋግጠው ክፍያውን ይልቀቁ",
    dealDone: "ስምምነት ተጠናቋል",
    released: "ለ\"{title}\" ምርመራ ተረጋግጧል፤ ክፍያው ተለቋል።",
    sellerName: "ሻጭ፦ {name}",
    profileTitle: "መገለጫ",
    signOut: "ውጣ",
    cityLabel: "ከተማ",
    telegram: "ቴሌግራም",
    telegramHint: "ለቀጥታ የንግድ ማሳወቂያዎች",
    phone: "ስልክ ቁጥር",
    rating: "ደረጃ",
    ratingHint: "በተጠናቀቁ ስምምነቶች ላይ የተመሠረተ",
    noRating: "እስካሁን ደረጃ የለም",
    activePill: "ንቁ",
    changePlan: "ዕቅድ ቀይር",
    upgradePaid: "ወደ ስታርተር ወይም ፕሮ ያሻሽሉ",
    activeAds: "ንቁ ማስታወቂያዎች",
    highRes: "ከፍተኛ ጥራት",
    platformFee: "የመድረክ ክፍያ",
    priority: "የቅድሚያ ደረጃ",
    availablePlans: "የሚገኙ የሻጭ ዕቅዶች፦",
    maxN: "ቢበዛ {n}",
    unlimitedInf: "∞ ያልተገደበ",
    freeShort: "3 ማስታወቂያዎች · 1 ፎቶ · መደበኛ",
    starterShort: "15 ማስታወቂያዎች · 4 ፎቶዎች · 2 እጥፍ ቅድሚያ",
    proShort: "ያልተገደበ · 10 ፎቶዎች · 0% ክፍያ",
    vaultSub: "{city} · ከ{year} ጀምሮ አባል",
    vaultPost: "+ አዲስ ማስታወቂያ ይለጥፉ",
    savedTitle: "የተቀመጡ ዕቃዎች ({n})",
    browseMore: "ተጨማሪ ያስሱ →",
    noSaved: "እስካሁን ምንም ዕቃ አላስቀመጡም።",
    myListingsTitle: "የእርስዎ ማስታወቂያዎች ({n})",
    addListing: "+ ማስታወቂያ ጨምር",
    noListed: "እስካሁን ምንም አልለጠፉም።",
    listFirst: "የመጀመሪያ ዕቃዎን ይለጥፉ",
    ads: "ማስታወቂያዎች",
  },
  detail: {
    share: "አጋራ",
    linkCopied: "ሊንኩ ተቀድቷል",
    inspectHint: "ፎቶውን በሙሉ መጠን ለማየት ይጫኑት",
    descTitle: "መግለጫና ዝርዝር መረጃ",
    warrantyTitle: "ዋስትናና ሰነዶች",
    openSwaps: "ሻጩ ለልውውጥ ክፍት ነው",
    asking: "የመጀመሪያ ዋጋ",
    condition: "ሁኔታ",
    brand: "ብራንድ",
    model: "ሞዴል",
    inspection: "በአካል ምርመራ",
    inspectionReady: "ደህንነቱ የተጠበቀ የልውውጥ ማዕከል አለ",
    marketTitle: "የገበያ ዋጋ ፍተሻ",
    similar: "{n} ተመሳሳይ ማስታወቂያዎች",
    marketBody: "ዋጋው ተገቢ መሆኑን እንዲገመግሙ በአጎዛ ላይ ተመሳሳይ ማስታወቂያዎችን እናወዳድራለን።",
    lowest: "በአጎዛ ዝቅተኛ",
    average: "የገበያ አማካይ",
    stance: "ይህ ማስታወቂያ",
    below: "ከገበያ በታች",
    fair: "ተገቢ",
    above: "ከገበያ በላይ",
    compareTitle: "ከተመሳሳይ ማስታወቂያዎች ጋር ያወዳድሩ",
    cheaper: "{price} ርካሽ ({pct}%)",
    higher: "{price} ከፍ ያለ (+{pct}%)",
    qualityNote: "የጥራት ማስታወሻ፦",
    conditionMatch: "የሁኔታ ተመሳሳይነት፦",
    compareBtn: "ይህን ማስታወቂያ ይመልከቱ",
    swapsClosed: "ልውውጥ ዝግ ነው",
    messageSeller: "ለሻጩ መልዕክት ይላኩ",
    ratingTitle: "የሻጭ ደረጃ",
    noRatingYet: "እስካሁን ግምገማ የለም",
    reviewsCount: "{n} ግምገማዎች",
    viewReviews: "ግምገማዎችን ይመልከቱ",
    hideReviews: "ግምገማዎችን ደብቅ",
    buyerReviews: "የገዢዎች ግምገማ ({n})",
    writeReview: "+ ግምገማ ይጻፉ",
    cancel: "ሰርዝ",
    reviewDone: "ግምገማ ተልኳል። እናመሰግናለን!",
    yourRating: "ደረጃዎ፦",
    reviewPlaceholder: "ከዚህ ሻጭ ጋር ያለዎትን ተሞክሮ ያካፍሉ፦ የዕቃው ሁኔታ፣ ግንኙነት፣ ትክክለኛነት…",
    submitRating: "ግምገማ ላክ",
    noReviews: "እስካሁን ግምገማ የለም። መጀመሪያ ይገበያዩና ይገምግሙ።",
    footer: "ዕቃውን በአካል በደህንነቱ በተጠበቀ የልውውጥ ማዕከል እስኪመረምሩ ድረስ ክፍያዎ በአጎዛ ይያዛል።",
    verifiedBuyer: "የተረጋገጠ ግዢ",
  },
  misc: {
    sliderTitle: "የቅናሽ ማንሸራተቻ",
    ofAsk: "{pct}% ከመጀመሪያ ዋጋ",
    yourOffer: "ቅናሽዎ፦",
    savings: "ይቆጥባሉ",
    aboveAsk: "ከመጀመሪያ ዋጋ በላይ",
    min: "ዝቅተኛ፦ {price}",
    askingPrice: "የመጀመሪያ ዋጋ፦ {price}",
    max: "ከፍተኛ፦ {price}",
    fullAsk: "ሙሉ ዋጋ",
    likelyHigh: "የመቀበል ዕድሉ ከፍተኛ ነው",
    likelyFair: "ተመጣጣኝ ቅናሽ",
    likelyLow: "ዝቅተኛ ቅናሽ — ሻጩ ሊቀበል አይችልም",
    chatBack: "ሁሉም ውይይቶች",
    chatTitle: "መልዕክቶች",
    chatActive: "{n} ውይይቶች",
    chatSingle: "1 ውይይት",
    chatSearch: "በሻጭ ወይም በዕቃ ይፈልጉ…",
    chatNone: "ከ\"{q}\" ጋር የሚመሳሰል ውይይት የለም",
    viewItem: "ዕቃውን ይመልከቱ",
    chatSafeTitle: "የገዢ ጥበቃ",
    chatSafeBody: "ዕቃውን በአካል ሳይመረምሩ ከአጎዛ ውጭ አይክፈሉ።",
    bargainSlider: "የቅናሽ ማንሸራተቻ",
    chip1: "አሁንም አለ?",
    chip1m: "ይህ ዕቃ አሁንም አለ?",
    chip2: "በደህና ማዕከል እንገናኝ?",
    chip2m: "ደህንነቱ በተጠበቀ የልውውጥ ማዕከል መገናኘት እንችላለን?",
    chip3: "የመጨረሻ የጥሬ ገንዘብ ዋጋ?",
    chip3m: "የመጨረሻ የጥሬ ገንዘብ ዋጋዎ ስንት ነው?",
    chip4: "ለልውውጥ ክፍት ነዎት?",
    chip4m: "ከገንዘብ ማስተካከያ ጋር መለወጥ ይችላሉ?",
    msgPlaceholder: "ለ{name} መልዕክት…",
    send: "መልዕክት ላክ",
    searchPlaceholder: "ስልኮችን፣ ላፕቶፖችን፣ መኪኖችን፣ ቡናን፣ ፋሽንን፣ የቤት ዕቃዎችን ይፈልጉ…",
    cancel: "ሰርዝ",
    allItems: "ሁሉም ዕቃዎች",
    popular: "ተወዳጅ ፍለጋዎች",
    resultsOne: "{n} ውጤት ተገኝቷል",
    resultsMany: "{n} ውጤቶች ተገኝተዋል",
    forQuery: " ለ\"{q}\"",
    swap: "ልውውጥ",
    showAll: "ሁሉንም ውጤቶች አሳይ",
    viewAll: "ሁሉንም በዝርዝሩ ውስጥ ይመልከቱ",
    clearSearch: "ፍለጋ አጽዳ",
    allCategories: "ሁሉም ምድቦች",
    catTitle: "ምድቦች",
    catSub: "ምድብ ይምረጡ ወይም ንዑስ ምድቦችን ያስሱ",
    close: "ዝጋ",
    catSearch: "ምድቦችንና ንዑስ ምድቦችን ይፈልጉ…",
    found: "{n} ተዛማጆች",
    noCats: "ከ\"{q}\" ጋር የሚመሳሰል ምድብ የለም",
    allIn: "ሁሉም {name}",
    alertsConfigure: "የማሳወቂያ ቅንብሮች",
    alertPrefs: "የማሳወቂያ ምርጫዎችና የመገናኛ መረጃ",
    alertPrefsBody: "አጎዛ ወቅታዊ መረጃዎችን፣ የምርመራ ኮዶችንና ቅናሾችን የት እንደሚልክ ይምረጡ።",
    phoneLabel: "ለኤስኤምኤስ ማሳወቂያ ስልክ ቁጥር",
    emailLabel: "ለደረሰኝ ኢሜይል አድራሻ",
    settingsSaved: "ቅንብሮች ተዘምነዋል",
    savePrefs: "ምርጫዎችን አስቀምጥ",
    fProtected: "የተጠበቁ",
    fSwaps: "ልውውጦች",
    fOffers: "ቅናሾች",
    fListings: "ማስታወቂያዎች",
    fAll: "ሁሉም",
  },
  post: {
    title: "ማስታወቂያ ይለጥፉ",
    photoUnique: "አጎዛን የታመነ ለማድረግና የተደጋገሙ ማስታወቂያዎችን ለማስቀረት፣ እባክዎ የዕቃዎን እውነተኛና የተለየ ፎቶ ይጫኑ።",
    photoOk: "ፎቶው ተጭኗል፤ ተረጋግጧል።",
    listingTitle: "የማስታወቂያ ርዕስ",
    titlePh: "ለምሳሌ፦ ቶዮታ ራቭ4 2022 ሃይብሪድ ወይም አይፎን 15 ፕሮ 256GB",
    category: "ምድብና ንዑስ ምድብ",
    condition: "ሁኔታ",
    city: "ከተማ",
    rarity: "የማስታወቂያ ቅድሚያ",
    created: "የሞዴል ዓመት",
    price: "ዋጋ በብር",
    pricePh: "ለምሳሌ፦ 45000",
    area: "አካባቢ ወይም ዝርዝር መግለጫ",
    areaPh: "ለምሳሌ፦ ቦሌ መድኃኔዓለም ወይም ፒያሳ",
    photos: "የዕቃው ፎቶዎች",
    photosHint: "የዕቃዎን እውነተኛ ፎቶዎች ይጫኑ፦ ይጎትቱና ይልቀቁ፣ ፋይል ይምረጡ ወይም ካሜራ ይጠቀሙ።",
    activePlan: "ዕቅድ፦",
    photosUsed: "{n} / {max} ፎቶዎች ጥቅም ላይ ውለዋል",
    upgradeStarter: "ለ4 ፎቶዎች ወደ ስታርተር ({price}) ያሻሽሉ",
    upgradePro: "ለ10 ፎቶዎች ወደ ፕሮ ({price}) ያሻሽሉ",
    uploading: "በመጫንና ምልክት በማድረግ ላይ…",
    dropHint: "ከመሣሪያዎ ፎቶ ይምረጡ ወይም እዚህ ይጎትቱ",
    dropSupport: "JPG፣ PNG ወይም WEBP። በሞባይል ካሜራ መጠቀም ይቻላል።",
    uploaded: "የተጫኑ ፎቶዎች ({n})",
    addAngle: "+ ሌላ አቅጣጫ ጨምር",
    primary: "ዋና ፎቶ",
    removePhoto: "ፎቶ አስወግድ",
    urlPh: "ወይም የምስል ሊንክ ይለጥፉ (https://…)",
    details: "ዝርዝርና ባህሪያት",
    detailsPh: "ሁኔታ፣ መለዋወጫዎች፣ ዋስትና፣ የባትሪ ጤና፣ የጉምሩክ ሁኔታ…",
    hub: "ደህንነቱ የተጠበቀ የመገናኛ ማዕከል",
    shareNote: "ከለጠፉ በኋላ ለቴሌግራምና ለፌስቡክ የተዘጋጁ የማጋራት ቅድመ እይታዎችን መክፈት ይችላሉ።",
    btnPublish: "ማስታወቂያ ለጥፍ",
    btnProhibited: "የተከለከለ ዕቃ፦ ለመቀጠል የተከለከሉ ቃላትን ያስወግዱ",
    btnDupPhoto: "የተደጋገመ ፎቶ፦ ለመቀጠል የተለየ ፎቶ ይጫኑ",
    btnDupItem: "የተደጋገመ ዕቃ፦ ለመቀጠል ፎቶውን ይቀይሩ",
    btnUploading: "ፎቶ በመጫን ላይ…",
    successTitle: "ማስታወቂያ ተለጥፏል",
    successBody: "ማስታወቂያዎ በአጎዛ ላይ ንቁ ነው።",
    shareTitle: "ማስታወቂያዎን ያጋሩ",
    shareBtn: "የማጋራት ቅድመ እይታ ይመልከቱ",
    marketTitle: "የገበያ ዋጋ ግምገማ",
    similarFound: "{n} ተመሳሳይ ዕቃዎች ተገኝተዋል",
    marketBody: "ዋጋ ለገዢዎች ፍትሐዊ እንዲሆን ተመሳሳይ ማስታወቂያዎችን እናወዳድራለን። ዋጋዎን ማቆየት ወይም ከዝቅተኛው ጋር ማስተካከል ይችላሉ።",
    similarLabel: "በአጎዛ ላይ ተመሳሳይ ማስታወቂያዎች፦",
    updatePrice: "ወደ ተወዳዳሪ ዋጋ አዘምን ({price})",
    keepPrice: "የጠየቅኩትን ዋጋ አቆይ ({price})",
    done: "ተጠናቋል፣ በገበያው ይመልከቱ",
    doneBody: "ተጠናቋል",
    r1: "መደበኛ",
    r2: "ፈጣን ስምምነት",
    r3: "ከፍተኛ ፍላጎት",
    r4: "ፕሪሚየም",
    r5: "ልዩ",
    y1: "2024 – 2025 (አዲስ)",
    y2: "2020 – 2023",
    y3: "2015 – 2019",
    y4: "2010 – 2014",
    y5: "ከ2010 በፊት",
  },
  fbar: {
    price: "ዋጋ",
    min: "ዝቅተኛ",
    max: "ከፍተኛ",
    apply: "ተግብር",
    clear: "አጽዳ",
    verified: "የተረጋገጡ ሻጮች",
    anyPrice: "ማንኛውም ዋጋ",
    presets: "ፈጣን ክልሎች",
    upTo: "እስከ {price}",
  },
  extra: {
    shownInApp: "በመተግበሪያው ውስጥ ታይቷል",
    safeHub: "ደህንነቱ የተጠበቀ የመገናኛ ማዕከል፦",
    inspectImage: "ሙሉ ምስሉን ይመልከቱ",
    removeFilter: "ማጣሪያውን አስወግድ",
    verifiedListingTitle: "ማስታወቂያው በአጎዛ ተረጋግጧል",
    verifiedSellerTitle: "የሻጩ ማንነት ተረጋግጧል",
  },
  postErr: {
    needPhoto: "የዕቃዎን ቢያንስ አንድ ፎቶ ያክሉ።",
    badPrice: "ከ0 በላይ የሆነ ዋጋ በብር ያስገቡ።",
    safetyTitle: "ይህ ዕቃ ሊለጠፍ አይችልም",
    dupPhoto: "ይህ ፎቶ በሌላ ማስታወቂያ ጥቅም ላይ ውሏል። እባክዎ የዕቃውን የራስዎን ፎቶ ይጫኑ።",
    readFail: "ምስሉን ማንበብ አልቻልንም። JPG ወይም PNG ፎቶ ይሞክሩ።",
    aiRejected: "የደህንነት ፍተሻችን ይህን ማስታወቂያ ጠቁሟል። ርዕሱን ወይም መግለጫውን አስተካክለው እንደገና ይሞክሩ።",
  },
  share: {
    copy: "ሊንክ ቅዳ",
    copied: "ሊንኩ ተቀድቷል",
    note: "ከለጠፉ በኋላ ማስታወቂያዎን በቴሌግራም፣ በፌስቡክ ወይም በዋትስአፕ ያጋሩ።",
  },
  auth: {
    titleSignup: "መለያ ይፍጠሩ",
    titleSignin: "እንኳን ደህና መጡ",
    subSignup: "ከተረጋገጡ የኢትዮጵያ ገዢዎችና ሻጮች ጋር ይቀላቀሉ",
    subSignin: "ማስታወቂያዎችዎን፣ ቅናሾችዎንና ስምምነቶችዎን ለማስተዳደር ይግቡ",
    tabSignup: "ይመዝገቡ",
    tabSignin: "ይግቡ",
    fullName: "ሙሉ ስም",
    city: "ከተማዎ",
    telegram: "የቴሌግራም ስም",
    telegramHint: "ስለ ቅናሾችና ልውውጦች ፈጣን ማሳወቂያ በቴሌግራም ያግኙ።",
    optional: "አማራጭ",
    phone: "ስልክ ቁጥር",
    email: "ኢሜይል አድራሻ",
    password: "የይለፍ ቃል",
    trustTitle: "የአጎዛ እምነት እና የገዢ ጥበቃ",
    trustBody: "መለያ በመፍጠር በኃላፊነት ለመገበያየትና በተወሰኑ ደህንነታቸው የተጠበቀ የልውውጥ ማዕከላት ለመገናኘት ተስማምተዋል።",
    processing: "በሂደት ላይ…",
    submitSignup: "መለያ ይፍጠሩ",
    submitSignin: "ይግቡ",
    haveAccount: "መለያ አለዎት?",
    noAccount: "እስካሁን መለያ የለዎትም?",
    createAccount: "በነፃ መለያ ይፍጠሩ",
    forgot: "የይለፍ ቃል ረሱ?",
    errName: "እባክዎ ሙሉ ስምዎን ያስገቡ።",
    errEmail: "እባክዎ ትክክለኛ ኢሜይል ያስገቡ።",
    errPassword: "የይለፍ ቃል ቢያንስ 6 ቁምፊዎች መሆን አለበት።",
    errPhone: "እባክዎ ስልክ ቁጥርዎን ያስገቡ (+251…)።",
    successSignup: "መለያዎ ተፈጥሯል! ኢሜይልዎን አረጋግጠው ይግቡ።",
    successSignin: "በተሳካ ሁኔታ ገብተዋል!",
    errResetEmail: "የይለፍ ቃል ለመቀየር ከላይ ኢሜይልዎን ያስገቡ።",
    resetSent: "የይለፍ ቃል መቀየሪያ ሊንክ ወደ ኢሜይልዎ ተልኳል።",
  },
  categoryNames: {
    all: 'ሁሉም ዕቃዎች',
    'art-collectibles': 'ማስጌጫ እና እደ-ጥበብ',
    'phones-tablets': 'ስልኮች እና ታብሌቶች',
    'electronics-laptops': 'ላፕቶፕ እና ኤሌክትሮኒክስ',
    'vehicles-cars': 'ተሽከርካሪዎች',
    'property-realestate': 'ሪል እስቴት እና ቤቶች',
    'fashion-clothes': 'ፋሽን እና የሀበሻ ልብስ',
    'home-furniture': 'የቤት እቃዎች',
    'agriculture-food': 'ግብርና እና ቡና',
    'books-cultural': 'መጻሕፍት እና ቅርስ',
    'jobs-services': 'አገልግሎቶች',
  },
};

const ti: DeepPartial<UiStrings> = {
  nav: {
    newFeatured: 'ሓድሽን ፍሉይን',
    phonesTech: 'ተሌፎንን ቴክኖሎጂን',
    vehicles: 'ተሽከርከርቲ',
    fashion: 'ፋሽን',
    homeDecor: 'ገዛን መስለጢን',
    swapsBarter: 'ምልውዋጥ',
    home: 'መበገሲ',
    categories: 'ምድባት',
    chats: 'መልእኽትታት',
    myAds: 'መወዓውዒታተይ',
    admin: 'ኣመሓዳሪ',
    marketplaceFeed: 'ዕዳጋ',
    myAccount: 'ሕሳበይ',
    postAd: 'መወዓውዒ ለጥፍ',
  },
  header: {
    search: 'ድለ',
    ethiopianCities: 'ከተማታት ኢትዮጵያ',
    selectCity: 'ከተማኻ ምረጽ',
    alerts: 'መዘኻኸሪታት',
    chat: 'መልእኽትታት',
    settings: 'ቅጥዒታት',
    preferences: 'ምርጫታት',
    theme: 'ገጽታ',
    dark: 'ጸልማት',
    light: 'ብርሃን',
    currency: 'ባጤራ',
    language: 'ቋንቋ',
    seoInspector: 'መመርመሪ SEO',
    adminModeration: 'ቁጽጽር ኣመሓዳሪ',
    signIn: 'እቶ',
    menu: 'ዝርዝር',
  },
  hero: {
    kicker: 'ዝተረጋገጹ ሸየጥቲ',
    kickerSub: 'ውሑስ ገጽ-ንገጽ ምልውዋጥ',
    shopLatest: 'መወዓውዒታት ርአ',
    postListing: 'ብነጻ ለጥፍ',
    statListings: 'ንጡፋት መወዓውዒታት',
    statCities: 'ከተማታት',
    statProtected: 'ሓለዋ ዓዳጊ',
    statLanguages: 'ቋንቋታት',
  },
  feed: {
    listingsAvailable: '{count} መወዓውዒታት ይርከቡ',
    feedSubtitle: 'ብዝተረጋገጹ ማእከላት ምልውዋጥን ውሕስነት ክፍሊትን ዝተሓለወ',
    activeFilters: 'ንጡፋት መጻረዪታት፦',
    searchChip: 'ድለያ፦ "{q}"',
    under: 'ትሕቲ {price}',
    resetAll: 'ኩሉ ኣጽሪ',
    tipTitle: 'ምኽሪ፦',
    tip: 'ንምዕቃብ ካርድ ናብ የማን ኣንሸራትት · ንቕልጡፍ ምርኣይ ነዊሕ ጠውቕ',
    noResultsTitle: 'ዝሰማማዕ ኣቕሓ ኣይተረኽበን',
    noResultsBody: 'ምስ መጻረዪታትካ ዝሰማማዕ መወዓውዒ የለን። ካልእ ቃል ፈትን ወይ መጻረዪታት ኣጽሪ።',
    resetAllFilters: 'ኩሉ መጻረዪታት ኣጽሪ',
    refreshed: 'ዕዳጋ ተሓዲሱ',
    itemHidden: 'እቲ ኣቕሓ ካብ ዝርዝርካ ተሓቢኡ',
    bunaBlessing: 'ምርቓ ቡን',
    handshakeDeal: 'ስምምዕ ብኢድ',
    gridView: 'ርሻታዊ ምርኣይ',
    compactView: 'ጽቡብ ምርኣይ',
    dismiss: 'ዕጸው',
  },
  card: {
    view: 'ርአ',
    save: 'ዓቕብ',
    savedToast: 'ተዓቂቡ',
    removedToast: 'ካብ ዝተዓቀቡ ተኣልዩ',
    removeSaved: 'ካብ ዝተዓቀቡ ኣልግስ',
    inspect: 'ቅልጡፍ ምርኣይ',
    pass: 'ሕለፍ',
    verifiedSeller: "ዝተረጋገጸ",
    verifiedListing: "ውሕስነት ዘለዎ",
    newSeller: 'ሓድሽ ሸያጢ',
  },
  filters: {
    browseAll: 'ኩሉ ርአ',
    allCities: 'ኩላ ኢትዮጵያ',
    allConditions: 'ኩሉ ኩነታት',
    sortLatest: 'ሓደስቲ ቅድሚት',
    sortPriceAsc: 'ዋጋ፦ ካብ ትሑት ናብ ልዑል',
    sortPriceDesc: 'ዋጋ፦ ካብ ልዑል ናብ ትሑት',
    sortPopular: 'ዝያዳ ዝተፈተዉ',
    reset: 'ኣጽሪ',
    subcategories: 'ንኡሳን ምድባት {name}',
    showAll: 'ኩሉ {name}',
  },
  conditions: {
    'Brand New': 'ሓድሽ',
    'Like New': 'ከም ሓድሽ',
    'Used - Excellent': 'ዝተጠቕመሉ - ብጣዕሚ ጽቡቕ',
    'Used - Good': 'ዝተጠቕመሉ - ጽቡቕ',
    Refurbished: 'ዝተሓደሰ',
    'For Parts': 'ንመለዋወጢ',
  },
  footer: {
    allItems: 'ኩሉ ኣቑሑ',
    plans: 'መደባትን ዋጋን',
    tagline: 'ተሌፎናት፣ ኤሌክትሮኒክስ፣ ተሽከርከርቲ፣ ፋሽን፣ ገዛውቲን ካልእን — ኣብ መላእ ኢትዮጵያ ብውሕስነት ተዓደጉ።',
    safety: 'ዝተረጋገጸ ምርካብ · ኣብ ኣዲስ ኣበባን ከተማታት ክልላትን ዝርከቡ ውሑሳት ማእከላት ምልውዋጥ · ሓለዋ ቴሌብርን ንግዲ ባንክን',
    rights: 'ኩሉ መሰላት ዝተሓለወ እዩ።',
  },
  common: { close: 'ዕጸው' },
  wise: {
    title: "ንዓኻ",
    matches: "{count} ዝሰማምዑ",
    subtitle: "ዕዳጋ ብመሰረት ከተማኻ፣ በጀትካን ድሌትካን ኣመዓራርዮ",
    tailorForMe: "ንዓይ ኣመዓራርዮ",
    tailored: "ንዓኻ ተመዓራርዩ",
    myCity: "ከተማይ፦",
    beans: "{count} ፍረታት",
    preferences: "ምርጫታት",
    reset: "ምርጫታት ኣጽሪ",
    budgetCap: "ደረት በጀት፦",
    anyBudget: "ዝኾነ በጀት",
    under: "ትሕቲ {price}",
    verifiedOnly: "ዝተረጋገጹ ሸየጥቲ ጥራሕ",
    interests: "ድሌታት፦",
    safeTitle: "ውሑስ ምርካብ፦",
    safeBody: "ገንዘብ ቅድሚ ምልቃቑ ነቲ ኣቕሓ ብኣካል መርምሮ። ቴሌብርን ንግዲ ባንክን ይድገፉ።",
    guarantee: "ኣብ ኩሉ ዕዳጋ ሓለዋ ዓዳጊ",
  },
  offer: {
    title: "ዋጋ ኣቕርብ",
    asking: "ናይ መጀመርታ ዋጋ፦",
    noteLabel: "ንሸያጢ መልእኽቲ (ኣማራጺ)",
    notePlaceholder: "ንኣብነት፦ ጽባሕ ኣብ ውሑስ ማእከል ምልውዋጥ ክራኸብ እኽእል።",
    submit: "ን{seller} ዋጋ ስደድ",
    protection: "ነቲ ኣቕሓ ብኣካል ክሳብ እትመርምሮ ክፍሊት ተታሒዙ ይጸንሕ።",
    successTitle: "ዋጋ ተሰዲዱ",
    successBody: "ን{seller} ተሰዲዱ። እቲ ዕላል ኣብ መልእኽትታትካ ተኸታተሎ።",
    defaultMessage: "ሰላም፣ ንዚ \"{title}\" {price} ከቕርብ ደልየ።",
  },
  swap: {
    title: "ምልውዋጥ ኣቕርብ",
    receive: "እትቕበሎ",
    offering: "ዘቕረብካ ኣቕሓ",
    offeringPlaceholder: "ንኣብነት፦ ሳምሰንግ ጋላክሲ S23፣ 256GB",
    photo: "ፎቶ ናይ ኣቕሓኻ፦",
    photoPlaceholder: "ሊንክ ፎቶ (https://…)",
    cash: "ፍልልይ ገንዘብ",
    even: "ማዕረ ምልውዋጥ",
    iPay: "እቲ ፍልልይ ኣነ እኸፍል",
    sellerPays: "እቲ ፍልልይ ሸያጢ ይኸፍል",
    cashPlaceholder: "መጠን ብብር",
    noteLabel: "መዘኻኸሪ",
    notePlaceholder: "ኩነታት፣ ሰነዳት ወይ ዝመረጽካዮ ማእከል ምልውዋጥ…",
    send: "ጥርዓን ምልውዋጥ ስደድ",
    successTitle: "ጥርዓን ምልውዋጥ ተሰዲዱ",
    successBody: "ሸያጢ ተሓቢሩ። ክልቴኹም እንተተሰማሚዕኩም ክልቲኡ ኣቕሑ ኣብ ውሑስ ማእከል ምልውዋጥ ይፍተሽ።",
    msgEven: "ማዕረ ምልውዋጥ",
    msgIPay: "ካባይ ተወሳኺ {price}",
    msgSellerPays: "ካባኻ {price}",
    defaultMessage: "ሰላም! \"{item}\" ናተይ ብ{terms} ንዚ ኣቕሓ ክቕይር ደልየ።",
  },
  quickBuy: {
    title: "ቅልጡፍ ዕዳጋ",
    badge: "ውሕስነት",
    subtitle: "ሕጂ ክፈል፤ ሸያጢ ቅድሚ ምኽፋሉ ብኣካል መርምር",
    seller: "ሸያጢ፦ {name}",
    method: "መገዲ ክፍሊት",
    card: "ካርድ",
    hub: "ማእከል ምልውዋጥ",
    hubNote: "እቲ ኣቕሓ ኣብ ማእከል ክሳብ እትመርምሮ ክፍሊትካ ተታሒዙ ይጸንሕ።",
    protection: "ሓለዋ ዓዳጊ፦",
    protectionBody: "እቲ ኣቕሓ ምስ መወዓውዒ እንተዘይተሰማሚዑ ጥርዓን ከተቕርብ ትኽእል።",
    processing: "ዕዳጋኻ ይጅምር ኣሎ…",
    buy: "ሕጂ ዓድግ · {price}",
    demo: "ናይ ፈተነ ኩነት፦ ሓቀኛ ክፍሊት ኣይወሰድን።",
    okLabel: "ዕዳጋ ተጀሚሩ",
    okTitle: "ክፍሊትካ ተታሒዙ",
    okBody: "ንዚ \"{title}\" ዝኸፈልካዮ ክሳብ እቲ ኣቕሓ ብኣካል እትመርምር ተታሒዙ ይጸንሕ።",
    pinLabel: "ኮድ ምርምራ",
    pinNote: "እቲ ኣቕሓ ክትቅበል ከሎ ነዚ ኮድ ንወኪል ማእከል ኣርእዮ።",
    track: "ኣብ ካዝና ርአ",
    chat: "ምስ ሸያጢ ተዛረብ",
    close: "ዕጸው",
  },
  escrow: {
    title: "ውሑስ ዕዳጋ",
    titleDone: "ክፍሊት ተታሒዙ",
    seller: "ሸያጢ፦ {name}",
    howTitle: "ሓለዋ ዓዳጊ ከመይ ይሰርሕ",
    step1T: "ክፍሊት ምሓዝ",
    step1B: "ክፍሊትካ ብኣጎዛ ይሕዝ። ሸያጢ ቅድሚ ዕዳጋ ኣይኽፈልን።",
    step2T: "ብኣካል ምርምራ",
    step2B: "እቲ ኣቕሓ ኣብ ዝተረጋገጸ ማእከል ወይ መጻኢ ተላኣኺ ምስ በጽሐ ብውልቃዊ ኮድካ ፈትሽ።",
    step3T: "ምጽዳቕ",
    step3B: "እቲ ኣቕሓ ከምቲ ዝተገልጸ ምዃኑ ምስ ኣረጋገጽካ ጥራሕ ገንዘብ ይለቐቕ።",
    methodLabel: "ብኸመይ ክትቅበል ትደሊ?",
    meetup: "ኣብ ማእከል ምርካብ",
    meetupDesc: "ኣብ ዝተረጋገጸ ባንኪ ወይ ኣጋር ቦታ ርከብ።",
    courier: "ብተላኣኺ ምብጻሕ",
    courierDesc: "ምስ ግዜ ምርምራ ናብ ኣፍደገኻ ይበጽሕ።",
    hubLabel: "ማእከል ምልውዋጥ",
    payLabel: "ብ... ክፈል",
    bank: "ዝውውር ባንኪ",
    card: "ካርድ",
    instant: "ብቕልጡፍ",
    direct: "ቀጥታ",
    global: "ዓለምለኻዊ",
    subtotal: "ዋጋ ኣቕሓ",
    feeLabel: "ክፍሊት ሓለዋ ዓዳጊ",
    feeValue: "ነጻ",
    total: "ጠቕላላ ዝተታሕዘ",
    processing: "ኣብ መስርሕ…",
    deposit: "{price} ክፈል ብውሕስነት ድማ ሕዝ",
    doneTitle: "ክፍሊት ተታሒዙ",
    doneBody: "ክፍሊትካ ተታሒዙ። {name} ኣብ ማእከል ከራኽበካ ተነጊሩዎ። ናይ ፈተነ ኩነት፦ ሓቀኛ ክፍሊት ኣይወሰድን።",
    codeLabel: "ውልቃዊ ኮድ ምርምራ",
    noShare: "ቅድሚ ምርምራ ኣይተካፍል",
    codeNote: "ነቲ ኣቕሓ ብኣካል ሒዝካ ምስ መረመርካዮ ጥራሕ ነዚ ኮድ ንሸያጢ ሃቦ።",
    view: "ተወዲኡ፣ ትእዛዝ ርአ",
    close: "ዕጸው",
  },
  dash: {
    account: "ሕሳበይ",
    verified: "ዝተረጋገጸ ነጋዳይ",
    cityLine: "{city}፣ ኢትዮጵያ",
    upgradePlan: "መደብ ኣማዕቅብ",
    managePlan: "መደብ ኣመሓድር",
    postAd: "ሓድሽ መወዓውዒ ለጥፍ",
    adminTitle: "ፓነል ኣመሓዳሪን ቁጽጽርን",
    adminBody: "ዝተጠቆሙ መወዓውዒታት ንምግምጋምን ተጠቀምቲ ንምቁጽጻርን መሳርሒታት ሰራሕተኛታት።",
    adminBtn: "ፓነል ኣመሓዳሪ ክፈት →",
    tabAds: "መወዓውዒታተይ ({n})",
    tabOffers: "ዋጋታትን ምልውዋጥን ({n})",
    tabDeals: "ስምምዓታት ({n})",
    tabProfile: "መግለጺ",
    tabPlan: "መደበይ ({plan})",
    adsTitle: "ንጡፋት መወዓውዒታት",
    createListing: "+ ሓድሽ መወዓውዒ",
    noAdsTitle: "ሕጂ ክሳብ ንጡፍ መወዓውዒ የብልካን",
    noAdsBody: "ተሌፎናት፣ መካይን፣ ኤሌክትሮኒክስ ወይ ኣገልግሎታት ንዓደግቲ ኣብ መላእ ኢትዮጵያ ሽጥ።",
    postFirst: "+ ናይ መጀመርታ መወዓውዒኻ ብነጻ ለጥፍ",
    sold: "ተሸይጡ",
    active: "ንጡፍ",
    views: "{n} ርእይቶታት",
    markSold: "ከም ዝተሸጠ ምልክት ግበር",
    markedSold: "\"{title}\" ከም ዝተሸጠ ተመልኪቱ።",
    removed: "\"{title}\" ተኣልዩ።",
    deleteAd: "መወዓውዒ ሰርዝ",
    offersTitle: "ዋጋታትን ጥርዓናት ምልውዋጥን",
    noOffers: "ክሳብ ሕጂ ዋጋ ወይ ጥርዓን ምልውዋጥ የለን።",
    offerFor: "ን፦ {title}",
    pending: "ኣብ ምጽባይ",
    accepted: "ተቐቢልካዮ",
    declined: "ተነፊጉ",
    countered: "ተቃራኒ ዋጋ ቀሪቡ",
    accept: "ተቐበል",
    decline: "ኣይትቕበል",
    offerAccepted: "ዋጋ ተቐቢሉ።",
    offerDeclined: "ዋጋ ተነፊጉ።",
    offered: "ዝቐረበ፦ {price}",
    swapOffer: "ምልውዋጥ፦ \"{item}\" + {price}",
    dealsTitle: "ዝተሓለዉ ስምምዓታት",
    noDeals: "ክሳብ ሕጂ ዝተሓለወ ስምምዕ የለን።",
    completed: "ተወዲኡ",
    inTrust: "ክፍሊት ተታሒዙ",
    hub: "ማእከል ምልውዋጥ፦ {name}",
    code: "ኮድ ምርምራ፦",
    verifyRelease: "ምርምራ ኣረጋግጽ ክፍሊት ድማ ልቐቕ",
    dealDone: "ስምምዕ ተወዲኡ",
    released: "ንዚ \"{title}\" ምርምራ ተረጋጊጹ፤ ክፍሊት ተለቒቁ።",
    sellerName: "ሸያጢ፦ {name}",
    profileTitle: "መግለጺ",
    signOut: "ውጻእ",
    cityLabel: "ከተማ",
    telegram: "ቴሌግራም",
    telegramHint: "ንቀጥታዊ መዘኻኸሪ ንግዲ",
    phone: "ቁጽሪ ተሌፎን",
    rating: "ደረጃ",
    ratingHint: "ኣብ ዝተወደኡ ስምምዓት ዝተመስረተ",
    noRating: "ክሳብ ሕጂ ደረጃ የለን",
    activePill: "ንጡፍ",
    changePlan: "መደብ ቀይር",
    upgradePaid: "ናብ ስታርተር ወይ ፕሮ ኣማዕቅብ",
    activeAds: "ንጡፋት መወዓውዒታት",
    highRes: "ልዑል ጽሬት",
    platformFee: "ክፍሊት መድረኽ",
    priority: "ደረጃ ቀዳምነት",
    availablePlans: "ዝርከቡ መደባት ሸየጥቲ፦",
    maxN: "ቢዝሕ {n}",
    unlimitedInf: "∞ ዘይተወሰነ",
    freeShort: "3 መወዓውዒታት · 1 ፎቶ · ልሙድ",
    starterShort: "15 መወዓውዒታት · 4 ፎቶታት · 2 ዕጽፊ ቀዳምነት",
    proShort: "ዘይተወሰነ · 10 ፎቶታት · 0% ክፍሊት",
    vaultSub: "{city} · ካብ {year} ኣባል",
    vaultPost: "+ ሓድሽ መወዓውዒ ለጥፍ",
    savedTitle: "ዝተዓቀቡ ኣቑሑ ({n})",
    browseMore: "ዝያዳ ርአ →",
    noSaved: "ክሳብ ሕጂ ኣቕሓ ኣየዓቀብካን።",
    myListingsTitle: "መወዓውዒታትካ ({n})",
    addListing: "+ መወዓውዒ ወስኽ",
    noListed: "ክሳብ ሕጂ ዝለጠፍካዮ የለን።",
    listFirst: "ናይ መጀመርታ ኣቕሓኻ ለጥፍ",
    ads: "መወዓውዒታት",
  },
  detail: {
    share: "ኣካፍል",
    linkCopied: "ሊንክ ተቐዲሑ",
    inspectHint: "ፎቶ ብምሉእ ዓቐኑ ንምርኣይ ጠውቕ",
    descTitle: "መግለጺን ዝርዝርን",
    warrantyTitle: "ውሕስነትን ሰነዳትን",
    openSwaps: "ሸያጢ ንምልውዋጥ ክፉት እዩ",
    asking: "ናይ መጀመርታ ዋጋ",
    condition: "ኩነታት",
    brand: "ብራንድ",
    model: "ሞዴል",
    inspection: "ብኣካል ምርምራ",
    inspectionReady: "ውሑስ ማእከል ምልውዋጥ ኣሎ",
    marketTitle: "ምርምራ ዋጋ ዕዳጋ",
    similar: "{n} ተመሳሳሊ መወዓውዒታት",
    marketBody: "ዋጋ ፍትሓዊ ምዃኑ ክትግምግም ኣብ ኣጎዛ ተመሳሳሊ መወዓውዒታት የወዳድር።",
    lowest: "ዝተሓተ ኣብ ኣጎዛ",
    average: "ማእከላይ ዋጋ ዕዳጋ",
    stance: "እዚ መወዓውዒ",
    below: "ትሕቲ ዕዳጋ",
    fair: "ፍትሓዊ",
    above: "ልዕሊ ዕዳጋ",
    compareTitle: "ምስ ተመሳሳሊ መወዓውዒታት ኣወዳድር",
    cheaper: "{price} ዝሓሸ ዋጋ ({pct}%)",
    higher: "{price} ልዑል (+{pct}%)",
    qualityNote: "ሓሳብ ብዛዕባ ጽሬት፦",
    conditionMatch: "ምስምስ ኩነታት፦",
    compareBtn: "እዚ መወዓውዒ ርአ",
    swapsClosed: "ምልውዋጥ ዕጽው እዩ",
    messageSeller: "ንሸያጢ መልእኽቲ ስደድ",
    ratingTitle: "ደረጃ ሸያጢ",
    noRatingYet: "ክሳብ ሕጂ ግምገማ የለን",
    reviewsCount: "{n} ግምገማታት",
    viewReviews: "ግምገማታት ርአ",
    hideReviews: "ግምገማታት ሕባእ",
    buyerReviews: "ግምገማ ዓደግቲ ({n})",
    writeReview: "+ ግምገማ ጽሓፍ",
    cancel: "ሰርዝ",
    reviewDone: "ግምገማ ተሰዲዱ። የቐንየልና!",
    yourRating: "ደረጃኻ፦",
    reviewPlaceholder: "ምስዚ ሸያጢ ዘለካ ተመክሮ ኣካፍል፦ ኩነታት ኣቕሓ፣ ርክብ፣ ትኽክለኛነት…",
    submitRating: "ግምገማ ስደድ",
    noReviews: "ክሳብ ሕጂ ግምገማ የለን። ቀዳማይ ዓዲግካ ገምግም።",
    footer: "ነቲ ኣቕሓ ብኣካል ኣብ ውሑስ ማእከል ምልውዋጥ ክሳብ እትመርምሮ ክፍሊትካ ብኣጎዛ ይሕዝ።",
    verifiedBuyer: "ዝተረጋገጸ ዕዳጋ",
  },
  misc: {
    sliderTitle: "መሰርሕ ዋጋ",
    ofAsk: "{pct}% ካብ ናይ መጀመርታ ዋጋ",
    yourOffer: "ዋጋኻ፦",
    savings: "ትዕቅብ",
    aboveAsk: "ልዕሊ ናይ መጀመርታ ዋጋ",
    min: "ዝተሓተ፦ {price}",
    askingPrice: "ናይ መጀመርታ ዋጋ፦ {price}",
    max: "ዝለዓለ፦ {price}",
    fullAsk: "ምሉእ ዋጋ",
    likelyHigh: "ተቐባልነት ክህልዎ ይኽእል",
    likelyFair: "ሚዛናዊ ዋጋ",
    likelyLow: "ትሑት ዋጋ — ሸያጢ ክኽሕዶ ይኽእል",
    chatBack: "ኩሉ ዕላላት",
    chatTitle: "መልእኽትታት",
    chatActive: "{n} ዕላላት",
    chatSingle: "1 ዕላል",
    chatSearch: "ብሸያጢ ወይ ኣቕሓ ድለ…",
    chatNone: "ምስ \"{q}\" ዝሰማማዕ ዕላል የለን",
    viewItem: "ኣቕሓ ርአ",
    chatSafeTitle: "ሓለዋ ዓዳጊ",
    chatSafeBody: "ነቲ ኣቕሓ ብኣካል ቅድሚ ምምርማርካ ካብ ኣጎዛ ወጻኢ ኣይትኽፈል።",
    bargainSlider: "መሰርሕ ዋጋ",
    chip1: "ገና ኣሎ ዶ?",
    chip1m: "እዚ ኣቕሓ ገና ኣሎ ዶ?",
    chip2: "ኣብ ውሑስ ማእከል ንራኸብ?",
    chip2m: "ኣብ ውሑስ ማእከል ምልውዋጥ ክንራኸብ ንኽእል ዶ?",
    chip3: "ዝተሓተ ናይ ገንዘብ ዋጋ?",
    chip3m: "ዝተሓተ ናይ ጥረ ገንዘብ ዋጋኻ ክንደይ እዩ?",
    chip4: "ንምልውዋጥ ክፉት ዲኻ?",
    chip4m: "ምስ ምስትኽኻል ገንዘብ ክንቅይር ንኽእል ዶ?",
    msgPlaceholder: "ን{name} መልእኽቲ…",
    send: "መልእኽቲ ስደድ",
    searchPlaceholder: "ተሌፎናት፣ ላፕቶፕ፣ መካይን፣ ቡን፣ ፋሽን፣ ኣቑሑ ገዛ ድለ…",
    cancel: "ሰርዝ",
    allItems: "ኩሉ ኣቑሑ",
    popular: "ዝተፈተዉ ድለያታት",
    resultsOne: "{n} ውጽኢት ተረኺቡ",
    resultsMany: "{n} ውጽኢታት ተረኺቦም",
    forQuery: " ን\"{q}\"",
    swap: "ምልውዋጥ",
    showAll: "ኩሉ ውጽኢታት ኣርእይ",
    viewAll: "ኩሉ ኣብ ዝርዝር ርአ",
    clearSearch: "ድለያ ኣጽሪ",
    allCategories: "ኩሉ ምድባት",
    catTitle: "ምድባት",
    catSub: "ምድብ ምረጽ ወይ ንኡሳን ምድባት ርአ",
    close: "ዕጸው",
    catSearch: "ምድባትን ንኡሳን ምድባትን ድለ…",
    found: "{n} ዝሰማምዑ",
    noCats: "ምስ \"{q}\" ዝሰማማዕ ምድብ የለን",
    allIn: "ኩሉ {name}",
    alertsConfigure: "ቅጥዒታት መዘኻኸሪ",
    alertPrefs: "ምርጫታት መዘኻኸሪን ሓበሬታ ርክብን",
    alertPrefsBody: "ኣጎዛ ህሉው ሓበሬታ፣ ኮዳት ምርምራን ዋጋታትን ናበይ ከም ዝልእኽ ምረጽ።",
    phoneLabel: "ቁጽሪ ተሌፎን ንመዘኻኸሪ ኤስኤምኤስ",
    emailLabel: "ኣድራሻ ኢመይል ንቕብሊት",
    settingsSaved: "ቅጥዒታት ተዘምኑ",
    savePrefs: "ምርጫታት ዓቅብ",
    fProtected: "ዝተሓለዉ",
    fSwaps: "ምልውዋጥ",
    fOffers: "ዋጋታት",
    fListings: "መወዓውዒታት",
    fAll: "ኩሉ",
  },
  post: {
    title: "መወዓውዒ ለጥፍ",
    photoUnique: "ኣጎዛ ዝኣመን ክኸውንን ተደጋጋሚ መወዓውዒታት ክንከላኸልን፣ በጃኻ ሓቀኛን ሓድሽን ፎቶ ኣቕሓኻ ኣጽዕን።",
    photoOk: "ፎቶ ተጻዒኑ፤ ተረጋጊጹ።",
    listingTitle: "ኣርእስቲ መወዓውዒ",
    titlePh: "ንኣብነት፦ ቶዮታ ራቭ4 2022 ሃይብሪድ ወይ ኣይፎን 15 ፕሮ 256GB",
    category: "ምድብን ንኡስ ምድብን",
    condition: "ኩነታት",
    city: "ከተማ",
    rarity: "ቀዳምነት መወዓውዒ",
    created: "ዓመት ሞዴል",
    price: "ዋጋ ብብር",
    pricePh: "ንኣብነት፦ 45000",
    area: "ከባቢ ወይ ዝርዝር",
    areaPh: "ንኣብነት፦ ቦሌ መድሃኒዓለም ወይ ፒያሳ",
    photos: "ፎቶታት ኣቕሓ",
    photosHint: "ሓቀኛ ፎቶታት ኣቕሓኻ ኣጽዕን፦ ስሓብን ኣእቱን፣ ፋይል ምረጽ ወይ ካሜራ ተጠቐም።",
    activePlan: "መደብ፦",
    photosUsed: "{n} / {max} ፎቶታት ተጠቒሙ",
    upgradeStarter: "ን4 ፎቶታት ናብ ስታርተር ({price}) ኣማዕቅብ",
    upgradePro: "ን10 ፎቶታት ናብ ፕሮ ({price}) ኣማዕቅብ",
    uploading: "ይጽዕን ኣሎ…",
    dropHint: "ካብ መሳርሒኻ ፎቶ ምረጽ ወይ ኣብዚ ስሓብ",
    dropSupport: "JPG፣ PNG ወይ WEBP። ኣብ ተንቀሳቓሲ ካሜራ ይሰርሕ።",
    uploaded: "ዝተጻዕኑ ፎቶታት ({n})",
    addAngle: "+ ካልእ ኩርናዕ ወስኽ",
    primary: "ቀዳማይ ፎቶ",
    removePhoto: "ፎቶ ኣልግስ",
    urlPh: "ወይ ሊንክ ስእሊ ለጥፍ (https://…)",
    details: "ዝርዝርን ባህርያትን",
    detailsPh: "ኩነታት፣ መተሓሓዚታት፣ ውሕስነት፣ ጥዕና ባተሪ፣ ኩነታት ጉምሩክ…",
    hub: "ውሑስ ማእከል ርክብ",
    shareNote: "ምስ ለጠፍካ ንቴሌግራምን ፌስቡክን ዝተዳለወ ቅድመ-ርኣይታ ምክፋል ከተኽፍት ትኽእል።",
    btnPublish: "መወዓውዒ ለጥፍ",
    btnProhibited: "ዝተኸልከለ ኣቕሓ፦ ንምቕጻል ዝተኸልከሉ ቃላት ኣልግስ",
    btnDupPhoto: "ተደጋጋሚ ፎቶ፦ ንምቕጻል ካልእ ፎቶ ኣጽዕን",
    btnDupItem: "ተደጋጋሚ ኣቕሓ፦ ንምቕጻል ፎቶ ቀይር",
    btnUploading: "ፎቶ ይጽዕን ኣሎ…",
    successTitle: "መወዓውዒ ተለጢፉ",
    successBody: "መወዓውዒኻ ኣብ ኣጎዛ ንጡፍ እዩ።",
    shareTitle: "መወዓውዒኻ ኣካፍል",
    shareBtn: "ቅድመ-ርኣይታ ምክፋል ርአ",
    marketTitle: "ግምገማ ዋጋ ዕዳጋ",
    similarFound: "{n} ተመሳሳሊ ኣቑሑ ተረኺቦም",
    marketBody: "ዋጋ ንዓደግቲ ፍትሓዊ ክኸውን ተመሳሳሊ መወዓውዒታት የወዳድር። ዋጋኻ ከተጽንሕ ወይ ምስ ዝተሓተ ከተመዓራርዮ ትኽእል።",
    similarLabel: "ተመሳሳሊ መወዓውዒታት ኣብ ኣጎዛ፦",
    updatePrice: "ናብ ተወዳዳሪ ዋጋ ኣዘምን ({price})",
    keepPrice: "ዝሓተትክዎ ዋጋ ሕዝ ({price})",
    done: "ተወዲኡ፣ ኣብ ዕዳጋ ርአ",
    doneBody: "ተወዲኡ",
    r1: "ልሙድ",
    r2: "ቅልጡፍ ስምምዕ",
    r3: "ልዑል ድሌት",
    r4: "ፕሪሚየም",
    r5: "ፍሉይ",
    y1: "2024 – 2025 (ሓድሽ)",
    y2: "2020 – 2023",
    y3: "2015 – 2019",
    y4: "2010 – 2014",
    y5: "ቅድሚ 2010",
  },
  fbar: {
    price: "ዋጋ",
    min: "ዝተሓተ",
    max: "ዝለዓለ",
    apply: "ተግብር",
    clear: "ኣጽሪ",
    verified: "ዝተረጋገጹ ሸየጥቲ",
    anyPrice: "ዝኾነ ዋጋ",
    presets: "ቅልጡፍ ደረታት",
    upTo: "ክሳብ {price}",
  },
  extra: {
    shownInApp: "ኣብ ኣፕ ተራእዩ",
    safeHub: "ውሑስ ማእከል ርክብ፦",
    inspectImage: "ምሉእ ስእሊ ርአ",
    removeFilter: "መጻረዪ ኣልግስ",
    verifiedListingTitle: "መወዓውዒ ብኣጎዛ ተረጋጊጹ",
    verifiedSellerTitle: "መንነት ሸያጢ ተረጋጊጹ",
  },
  postErr: {
    needPhoto: "እንተወሓደ ሓደ ፎቶ ኣቕሓኻ ወስኽ።",
    badPrice: "ካብ 0 ዝበዝሕ ዋጋ ብብር ኣእቱ።",
    safetyTitle: "እዚ ኣቕሓ ክለጠፍ ኣይክእልን",
    dupPhoto: "እዚ ፎቶ ኣብ ካልእ መወዓውዒ ተጠቒሙ እዩ። በጃኻ ናይ ገዛእ ርእስኻ ፎቶ ኣጽዕን።",
    readFail: "ነቲ ስእሊ ከነንብቦ ኣይከኣልናን። JPG ወይ PNG ፈትን።",
    aiRejected: "ምርምራ ድሕንነትና ነዚ መወዓውዒ ኣመልኪቱ። ኣርእስቲ ወይ መግለጺ ኣመሓይሽ ደጊምካ ፈትን።",
  },
  share: {
    copy: "ሊንክ ቅዳሕ",
    copied: "ሊንክ ተቐዲሑ",
    note: "ምስ ለጠፍካ መወዓውዒኻ ብቴሌግራም፣ ፌስቡክ ወይ ዋትስኣፕ ኣካፍል።",
  },
  auth: {
    titleSignup: "ሕሳብ ፍጠር",
    titleSignin: "እንቋዕ ብደሓን መጻእካ",
    subSignup: "ምስ ዝተረጋገጹ ዓደግትን ሸየጥትን ኢትዮጵያ ተጸንበር",
    subSignin: "መወዓውዒታትካ፣ ዋጋታትካን ስምምዓትካን ንምምሕዳር እቶ",
    tabSignup: "ተመዝገብ",
    tabSignin: "እቶ",
    fullName: "ምሉእ ስም",
    city: "ከተማኻ",
    telegram: "ስም ቴሌግራም",
    telegramHint: "ብዛዕባ ዋጋታትን ምልውዋጥን ቅልጡፍ መዘኻኸሪ ብቴሌግራም ርከብ።",
    optional: "ኣማራጺ",
    phone: "ቁጽሪ ተሌፎን",
    email: "ኢመይል",
    password: "መሕለፊ ቃል",
    trustTitle: "እምነት ኣጎዛን ሓለዋ ዓዳጊን",
    trustBody: "ሕሳብ ብምፍጣርካ ብሓላፍነት ክትዕደግን ኣብ ዝተወሰኑ ውሑሳት ማእከላት ክትራኸብን ተሰማሚዕካ ኣለኻ።",
    processing: "ኣብ መስርሕ…",
    submitSignup: "ሕሳብ ፍጠር",
    submitSignin: "እቶ",
    haveAccount: "ሕሳብ ኣለካ ድዩ?",
    noAccount: "ገና ሕሳብ የብልካን?",
    createAccount: "ብነጻ ሕሳብ ፍጠር",
    forgot: "መሕለፊ ቃል ረሲዕካ?",
    errName: "በጃኻ ምሉእ ስምካ ኣእቱ።",
    errEmail: "በጃኻ ቅኑዕ ኢመይል ኣእቱ።",
    errPassword: "መሕለፊ ቃል እንተወሓደ 6 ፊደላት ክኸውን ኣለዎ።",
    errPhone: "በጃኻ ቁጽሪ ተሌፎንካ ኣእቱ (+251…)።",
    successSignup: "ሕሳብ ተፈጢሩ! ኢመይልካ ኣረጋግጽ፣ ድሕሪኡ እቶ።",
    successSignin: "ብዓወት ኣቲኻ!",
    errResetEmail: "መሕለፊ ቃል ንምቕያር ኣብ ላዕሊ ኢመይልካ ኣእቱ።",
    resetSent: "መቐየሪ መሕለፊ ቃል ናብ ኢመይልካ ተላኢኹ።",
  },
  categoryNames: {
    all: 'ኩሉ ኣቑሑ',
    'art-collectibles': 'መስለጢን ኢደ-ጥበብን',
    'phones-tablets': 'ተሌፎናትን ታብለትን',
    'electronics-laptops': 'ኤሌክትሮኒክስን ላፕቶፕን',
    'vehicles-cars': 'ተሽከርከርቲ',
    'property-realestate': 'ገዛውትን ንብረትን',
    'fashion-clothes': 'ፋሽንን ክዳን ሃበሻን',
    'home-furniture': 'ኣቑሑ ገዛ',
    'agriculture-food': 'ሕርሻን ቡንን',
    'books-cultural': 'መጻሕፍትን ውርስን',
    'jobs-services': 'ኣገልግሎታት',
  },
};

const om: DeepPartial<UiStrings> = {
  nav: {
    newFeatured: 'Haaraa fi Filatamoo',
    phonesTech: 'Bilbila fi Teeknoo',
    vehicles: 'Konkolaataa',
    fashion: 'Faashinii',
    homeDecor: 'Mana fi Miidhagina',
    swapsBarter: 'Jijjiirraa',
    home: 'Jalqaba',
    categories: 'Ramaddii',
    chats: 'Ergaawwan',
    myAds: 'Beeksisa Koo',
    admin: 'Bulchaa',
    marketplaceFeed: 'Gabaa',
    myAccount: 'Herrega Koo',
    postAd: 'Beeksisa maxxansi',
  },
  header: {
    search: 'Barbaadi',
    ethiopianCities: 'Magaalota Itoophiyaa',
    selectCity: 'Magaalaa kee filadhu',
    alerts: 'Beeksisawwan',
    chat: 'Ergaawwan',
    settings: "Qindaa'ina",
    preferences: 'Filannoowwan',
    theme: 'Bifa',
    dark: 'Dukkana',
    light: 'Ifa',
    currency: 'Maallaqa',
    language: 'Afaan',
    seoInspector: 'Qorataa SEO',
    adminModeration: "To'annoo Bulchaa",
    signIn: 'Seeni',
    menu: 'Baafata',
  },
  hero: {
    kicker: "Gurgurtoota mirkanaa'an",
    kickerSub: 'Jijjiirraa fuula-fuulatti nageenya qabu',
    shopLatest: 'Beeksisota ilaali',
    postListing: 'Bilisaan maxxansi',
    statListings: 'Beeksisota hojii irra jiran',
    statCities: 'Magaalota',
    statProtected: 'Eegumsa bitaa',
    statLanguages: 'Afaanota',
  },
  feed: {
    listingsAvailable: 'Beeksisota {count} ni argamu',
    feedSubtitle: "Wiirtuuwwan jijjiirraa mirkanaa'aniin fi wabii kaffaltiitiin kan eegame",
    activeFilters: 'Calaltuuwwan hojii irra jiran:',
    searchChip: 'Barbaacha: "{q}"',
    under: '{price} gadi',
    resetAll: 'Hunda haqi',
    tipTitle: 'Gorsa:',
    tip: "Olkaa'uuf kaardii gara mirgaatti harkisi · Ilaalcha ariifataaf yeroo dheeraa tuqi",
    noResultsTitle: 'Meeshaan walsimu hin argamne',
    noResultsBody: 'Beeksisni calaltuu kee waliin walsimu hin jiru. Jecha biraa yaali ykn calaltuuwwan haqi.',
    resetAllFilters: 'Calaltuuwwan hunda haqi',
    refreshed: 'Gabaan haaromfameera',
    itemHidden: 'Meeshaan sun tarree kee irraa dhokfameera',
    bunaBlessing: 'Eebba Buna',
    handshakeDeal: 'Waliigaltee Harkaa',
    gridView: "Mul'ata giriidii",
    compactView: "Mul'ata gabaabaa",
    dismiss: 'Cufi',
  },
  card: {
    view: 'Ilaali',
    save: "Olkaa'i",
    savedToast: "Olkaa'ameera",
    removedToast: "Kan olkaa'aman irraa haqameera",
    removeSaved: "Kan olkaa'aman irraa haqi",
    inspect: 'Ilaalcha ariifataa',
    pass: 'Darbi',
    verifiedSeller: "Mirkanaa'e",
    verifiedListing: "Wabii qabu",
    newSeller: 'Gurgurtaa haaraa',
  },
  filters: {
    browseAll: 'Hunda ilaali',
    allCities: 'Itoophiyaa Guutuu',
    allConditions: 'Haala hunda',
    sortLatest: 'Haaraa dura',
    sortPriceAsc: 'Gatii: gadii gara olii',
    sortPriceDesc: 'Gatii: olii gara gadii',
    sortPopular: "Kan baay'ee jaallatame",
    reset: 'Haqi',
    subcategories: 'Ramaddii xixiqqoo {name}',
    showAll: '{name} hunda',
  },
  conditions: {
    'Brand New': 'Haaraa',
    'Like New': 'Akka haaraa',
    'Used - Excellent': "Kan tajaajile - baay'ee gaarii",
    'Used - Good': 'Kan tajaajile - gaarii',
    Refurbished: 'Kan haaromfame',
    'For Parts': 'Meeshaa jijjiirraaf qofa',
  },
  footer: {
    allItems: 'Meeshaalee hunda',
    plans: 'Karoora fi gatii',
    tagline: 'Bilbila, elektirooniksii, konkolaataa, faashinii, manneen fi kan biroo — Itoophiyaa guutuu keessatti nageenyaan daldalaa.',
    safety: "Walitti kennuu mirkanaa'e · Wiirtuuwwan jijjiirraa nageenya qaban Finfinnee fi magaalota naannoo keessatti · Eegumsa Telebirr fi CBE",
    rights: 'Mirgi hundi seeraan eegamaadha.',
  },
  common: { close: 'Cufi' },
  wise: {
    title: "Siif",
    matches: "Kan walsiman {count}",
    subtitle: "Gabaa magaalaa, baajata fi fedhii keetiin qindeessi",
    tailorForMe: "Anaaf qindeessi",
    tailored: "Siif qindaa'eera",
    myCity: "Magaalaa koo:",
    beans: "Firii {count}",
    preferences: "Filannoowwan",
    reset: "Filannoowwan haqi",
    budgetCap: "Daangaa baajataa:",
    anyBudget: "Baajata kamiyyuu",
    under: "{price} gadi",
    verifiedOnly: "Gurgurtoota mirkanaa'an qofa",
    interests: "Fedhii:",
    safeTitle: "Walitti kennuu nageenya qabu:",
    safeBody: "Maallaqni osoo hin gadhiifamin dura meeshaa qaamaan ilaali. Telebirr fi CBE ni deeggaramu.",
    guarantee: "Daldala hunda irratti eegumsa bitaa",
  },
  offer: {
    title: "Gatii dhiyeessi",
    asking: "Gatii jalqabaa:",
    noteLabel: "Ergaa gurgurtaaf (dirqama miti)",
    notePlaceholder: "Fkn: Boru wiirtuu jijjiirraa nageenya qabuutti wal argina.",
    submit: "{seller}tti gatii ergi",
    protection: "Maallaqni hanga meeshaa qaamaan ilaaltuutti qabama.",
    successTitle: "Gatiin ergameera",
    successBody: "{seller}tti ergameera. Haasaa kee ergaawwan kee keessatti hordofi.",
    defaultMessage: "Akkam, \"{title}\" irratti {price} dhiyeessuu barbaada.",
  },
  swap: {
    title: "Jijjiirraa dhiyeessi",
    receive: "Kan argattu",
    offering: "Meeshaa ati dhiyeessitu",
    offeringPlaceholder: "Fkn: Samsung Galaxy S23, 256GB",
    photo: "Suuraa meeshaa kee:",
    photoPlaceholder: "Liinkii suuraa (https://…)",
    cash: "Garaagarummaa maallaqaa",
    even: "Jijjiirraa wal-qixa",
    iPay: "Garaagarummaa ani kaffala",
    sellerPays: "Garaagarummaa gurgurtaan kaffala",
    cashPlaceholder: "Hamma Birriin",
    noteLabel: "Yaada",
    notePlaceholder: "Haala, waraqaa ykn wiirtuu jijjiirraa filattu…",
    send: "Gaaffii jijjiirraa ergi",
    successTitle: "Gaaffiin jijjiirraa ergameera",
    successBody: "Gurgurtaan beeksifameera. Yoo lamaan keessan walii galtan, meeshaaleen lamaanuu wiirtuu jijjiirraa nageenya qabuutti ilaalamu.",
    msgEven: "jijjiirraa wal-qixa",
    msgIPay: "kaffaltii dabalataa {price} narraa",
    msgSellerPays: "{price} kan keessan",
    defaultMessage: "Akkam! \"{item}\" koo meeshaa kanaaf {terms} jijjiiruu barbaada.",
  },
  quickBuy: {
    title: "Bitaa saffisaa",
    badge: "Wabii",
    subtitle: "Amma kaffali; gurgurtaan osoo hin kaffalamin dura qaamaan ilaali",
    seller: "Gurgurtaa: {name}",
    method: "Mala kaffaltii",
    card: "Kaardii",
    hub: "Wiirtuu jijjiirraa",
    hubNote: "Maallaqni kee hanga meeshaa wiirtuu irratti ilaaltutti qabama.",
    protection: "Eegumsa bitaa:",
    protectionBody: "meeshaan beeksisa waliin yoo walqixa hin taane, iyyata dhiyeessuu dandeessa.",
    processing: "Daldala kee jalqabaa jira…",
    buy: "Amma bitadhu · {price}",
    demo: "Haala yaalii: kaffaltiin dhugaa hin fudhatamu.",
    okLabel: "Daldalli jalqabameera",
    okTitle: "Kaffaltiin kee qabameera",
    okBody: "Kaffaltiin \"{title}\" hanga meeshaa qaamaan ilaaltutti qabama.",
    pinLabel: "Koodii ilaalcha",
    pinNote: "Meeshaa yeroo fudhattu koodii kana bakka bu'aa wiirtuutti agarsiisi.",
    track: "Kuwannaa keessatti ilaali",
    chat: "Gurgurtaa waliin haasa'i",
    close: "Cufi",
  },
  escrow: {
    title: "Bitaa nageenya qabu",
    titleDone: "Kaffaltiin qabameera",
    seller: "Gurgurtaa: {name}",
    howTitle: "Eegumsi bitaa akkamitti hojjeta",
    step1T: "Kaffaltii qabuu",
    step1B: "Kaffaltiin kee Agoza biraa qabama. Gurgurtaan dursee hin kaffalamu.",
    step2T: "Ilaalcha qaamaa",
    step2B: "Meeshaa wiirtuu mirkanaa'e irratti ykn erga geessaan koodii dhuunfaa keetiin ilaali.",
    step3T: "Mirkaneessa",
    step3B: "Maallaqni kan gadhiifamu erga meeshaan akkuma ibsametti ta'uu mirkaneessitee booda qofa.",
    methodLabel: "Akkamitti fudhachuu barbaaddu?",
    meetup: "Wiirtuutti wal arguu",
    meetupDesc: "Baankii ykn bakka michoomaa mirkanaa'e irratti wal arga.",
    courier: "Geejjiba ergaan geessuu",
    courierDesc: "Balbala keetti, yeroo ilaalchaa waliin ni geessama.",
    hubLabel: "Wiirtuu jijjiirraa",
    payLabel: "Kaffaltii",
    bank: "Dabarsa baankii",
    card: "Kaardii",
    instant: "Battaluma",
    direct: "Kallattii",
    global: "Addunyaa",
    subtotal: "Gatii meeshaa",
    feeLabel: "Kaffaltii eegumsa bitaa",
    feeValue: "Bilisa",
    total: "Waliigala qabame",
    processing: "Hojjechaa jira…",
    deposit: "{price} kaffaltuu nageenyaan qabi",
    doneTitle: "Kaffaltiin qabameera",
    doneBody: "Kaffaltiin kee qabameera. {name} wiirtuutti si argachuuf beeksifameera. Haala yaalii: kaffaltiin dhugaa hin fudhatamu.",
    codeLabel: "Koodii ilaalcha dhuunfaa",
    noShare: "Osoo hin ilaalin hin qoodin",
    codeNote: "Meeshaa qaamaan qabdee erga ilaaltee booda qofa koodii kana gurgurtaaf kenni.",
    view: "Xumurameera, ajaja ilaali",
    close: "Cufi",
  },
  dash: {
    account: "Herrega koo",
    verified: "Daldalaa mirkanaa'e",
    cityLine: "{city}, Itoophiyaa",
    upgradePlan: "Karoora guddisi",
    managePlan: "Karoora bulchi",
    postAd: "Beeksisa haaraa maxxansi",
    adminTitle: "Paaneelii bulchaa fi to'annoo",
    adminBody: "Meeshaalee hojjettootaa beeksisota mallattoo qaban sakatta'uu fi fayyadamtoota to'achuuf.",
    adminBtn: "Paaneelii bulchaa bani →",
    tabAds: "Beeksisota koo ({n})",
    tabOffers: "Gatii fi jijjiirraa ({n})",
    tabDeals: "Daldalawwan ({n})",
    tabProfile: "Piroofayilii",
    tabPlan: "Karoora koo ({plan})",
    adsTitle: "Beeksisota hojii irra jiran",
    createListing: "+ Beeksisa haaraa",
    noAdsTitle: "Amma beeksisni hojii irra jiru hin qabdu",
    noAdsBody: "Bilbila, konkolaataa, elektirooniksii ykn tajaajila bitattoota Itoophiyaa guutuutti gurgur.",
    postFirst: "+ Beeksisa jalqabaa kee bilisaan maxxansi",
    sold: "Gurgurameera",
    active: "Hojii irra",
    views: "Ilaalcha {n}",
    markSold: "Akka gurgurametti mallatteessi",
    markedSold: "\"{title}\" akka gurgurametti mallatteeffameera.",
    removed: "\"{title}\" haqameera.",
    deleteAd: "Beeksisa haqi",
    offersTitle: "Gatii fi gaaffii jijjiirraa",
    noOffers: "Amma gatiin ykn gaaffiin jijjiirraa hin jiru.",
    offerFor: "Kan: {title}",
    pending: "Eegaa jira",
    accepted: "Fudhatameera",
    declined: "Didameera",
    countered: "Gatii deebii dhiyaateera",
    accept: "Fudhadhu",
    decline: "Didi",
    offerAccepted: "Gatiin fudhatameera.",
    offerDeclined: "Gatiin didameera.",
    offered: "Kan dhiyaate: {price}",
    swapOffer: "Jijjiirraa: \"{item}\" + {price}",
    dealsTitle: "Daldalawwan eegaman",
    noDeals: "Amma daldalli eegame hin jiru.",
    completed: "Xumurameera",
    inTrust: "Kaffaltiin qabameera",
    hub: "Wiirtuu jijjiirraa: {name}",
    code: "Koodii ilaalcha:",
    verifyRelease: "Ilaalcha mirkaneessi kaffaltii gadhiisi",
    dealDone: "Daldalli xumurameera",
    released: "\"{title}\" ilaalchi mirkanaa'eera; kaffaltiin gadhiifameera.",
    sellerName: "Gurgurtaa: {name}",
    profileTitle: "Piroofayilii",
    signOut: "Ba'i",
    cityLabel: "Magaalaa",
    telegram: "Telegram",
    telegramHint: "Beeksisa daldala kallattii",
    phone: "Lakkoofsa bilbilaa",
    rating: "Sadarkaa",
    ratingHint: "Daldala xumurame irratti hundaa'e",
    noRating: "Amma sadarkaan hin jiru",
    activePill: "Hojii irra",
    changePlan: "Karoora jijjiiri",
    upgradePaid: "Gara Starter ykn Pro guddisi",
    activeAds: "Beeksisota hojii irra jiran",
    highRes: "Qulqullina olaanaa",
    platformFee: "Kaffaltii waltajjii",
    priority: "Sadarkaa dursaa",
    availablePlans: "Karoorota gurgurtootaa jiran:",
    maxN: "Hanga {n}",
    unlimitedInf: "∞ Daangaa hin qabu",
    freeShort: "Beeksisa 3 · Suuraa 1 · idilee",
    starterShort: "Beeksisa 15 · Suuraa 4 · dursa 2 bifa",
    proShort: "Daangaa hin qabu · Suuraa 10 · kaffaltii 0%",
    vaultSub: "{city} · Miseensa {year} irraa",
    vaultPost: "+ Beeksisa haaraa maxxansi",
    savedTitle: "Meeshaalee olkaa'aman ({n})",
    browseMore: "Dabalataan ilaali →",
    noSaved: "Amma meeshaa tokko illee hin olkaa'in.",
    myListingsTitle: "Beeksisota kee ({n})",
    addListing: "+ Beeksisa dabali",
    noListed: "Amma tokko illee hin maxxansin.",
    listFirst: "Meeshaa jalqabaa kee maxxansi",
    ads: "beeksisota",
  },
  detail: {
    share: "Qoodi",
    linkCopied: "Liinkiin garagalfameera",
    inspectHint: "Suuraa guutuu ilaaluuf tuqi",
    descTitle: "Ibsa fi bal'ina",
    warrantyTitle: "Wabii fi waraqaa",
    openSwaps: "Gurgurtaan jijjiirraaf banaadha",
    asking: "Gatii gaafatame",
    condition: "Haala",
    brand: "Maqaa dhaabbataa",
    model: "Moodeela",
    inspection: "Ilaalcha qaamaa",
    inspectionReady: "Wiirtuun jijjiirraa nageenya qabu jira",
    marketTitle: "Sakatta'a gatii gabaa",
    similar: "Beeksisota walfakkaatan {n}",
    marketBody: "Gatiin sirrii ta'uu isaa akka madaaltuuf Agoza irratti beeksisota walfakkaatan wal-bira qabna.",
    lowest: "Gatii gadi aanaa Agoza irratti",
    average: "Giddugaleessa gabaa",
    stance: "Beeksisni kun",
    below: "Gabaa gadi",
    fair: "Sirrii",
    above: "Gabaa ol",
    compareTitle: "Beeksisota walfakkaatan waliin wal-bira qabi",
    cheaper: "{price} qaalii hin taane ({pct}%)",
    higher: "{price} ol (+{pct}%)",
    qualityNote: "Yaada qulqullina:",
    conditionMatch: "Walsimuu haalaa:",
    compareBtn: "Beeksisa kana ilaali",
    swapsClosed: "Jijjiirraan cufaadha",
    messageSeller: "Gurgurtaaf ergaa ergi",
    ratingTitle: "Sadarkaa gurgurtaa",
    noRatingYet: "Ammaaf yaadni hin jiru",
    reviewsCount: "Yaadota {n}",
    viewReviews: "Yaadota ilaali",
    hideReviews: "Yaadota dhoksi",
    buyerReviews: "Yaada bitattootaa ({n})",
    writeReview: "+ Yaada barreessi",
    cancel: "Haqi",
    reviewDone: "Yaadni ergameera. Galatoomi!",
    yourRating: "Sadarkaa kee:",
    reviewPlaceholder: "Muuxannoo gurgurtaa kana waliin qabdu qoodi: haala meeshaa, wal arguu, sirrummaa…",
    submitRating: "Yaada ergi",
    noReviews: "Ammaaf yaadni hin jiru. Isa jalqabaa ta'i.",
    footer: "Kaffaltiin kee hanga wiirtuu jijjiirraa nageenya qabuutti meeshaa qaamaan ilaaltutti Agoza biraa qabama.",
    verifiedBuyer: "Bittaa mirkanaa'e",
  },
  misc: {
    sliderTitle: "Sirna gatii",
    ofAsk: "{pct}% gatii gaafatamee irraa",
    yourOffer: "Gatii kee:",
    savings: "Ni qusattu",
    aboveAsk: "Gatii gaafatamee ol",
    min: "Xiqqaa: {price}",
    askingPrice: "Gatii gaafatame: {price}",
    max: "Olaanaa: {price}",
    fullAsk: "Gatii guutuu",
    likelyHigh: "Fudhatama argachuu danda'a",
    likelyFair: "Gatii madaalawaa",
    likelyLow: "Gatii gadi aanaa — gurgurtaan didu danda'a",
    chatBack: "Haasaawwan hunda",
    chatTitle: "Ergaawwan",
    chatActive: "Haasaawwan {n}",
    chatSingle: "Haasaa 1",
    chatSearch: "Gurgurtaa ykn meeshaan barbaadi…",
    chatNone: "\"{q}\" waliin kan walsimu hin jiru",
    viewItem: "Meeshaa ilaali",
    chatSafeTitle: "Eegumsa bitaa",
    chatSafeBody: "Osoo meeshaa qaamaan hin ilaalin Agoza alatti hin kaffalin.",
    bargainSlider: "Sirna gatii",
    chip1: "Ammallee jiraa?",
    chip1m: "Meeshaan kun ammallee jiraa?",
    chip2: "Wiirtuu nageenya qabuutti wal argina?",
    chip2m: "Wiirtuu jijjiirraa nageenya qabutti wal arguu dandeenyaa?",
    chip3: "Gatii caasha gadi aanaa?",
    chip3m: "Gatiin kee caasha gadi aanaan meeqa?",
    chip4: "Jijjiirraaf banaadhaa?",
    chip4m: "Maallaqa dabalataa waliin jijjiiruu dandeessaa?",
    msgPlaceholder: "{name}tti ergaa…",
    send: "Ergaa ergi",
    searchPlaceholder: "Bilbila, laaptoppii, konkolaataa, buna, faashinii, mana barbaadi…",
    cancel: "Haqi",
    allItems: "Meeshaalee hunda",
    popular: "Barbaacha beekamaa",
    resultsOne: "Bu'aan {n} argameera",
    resultsMany: "Bu'aaleen {n} argamaniiru",
    forQuery: " \"{q}\"f",
    swap: "Jijjiirraa",
    showAll: "Bu'aalee hunda agarsiisi",
    viewAll: "Hunda tarree keessatti ilaali",
    clearSearch: "Barbaacha haqi",
    allCategories: "Ramaddiiwwan hunda",
    catTitle: "Ramaddiiwwan",
    catSub: "Ramaddii filadhu ykn ramaddii xixiqqoo ilaali",
    close: "Cufi",
    catSearch: "Ramaddiiwwan barbaadi…",
    found: "{n} walsimu",
    noCats: "\"{q}\" waliin ramaddiin walsimu hin jiru",
    allIn: "{name} hunda",
    alertsConfigure: "Qindaa'ina beeksisaa",
    alertPrefs: "Filannoo beeksisaa fi odeeffannoo quunnamtii",
    alertPrefsBody: "Agoza odeeffannoo yeroo, koodii ilaalchaa fi gatii eessatti akka erguu filadhu.",
    phoneLabel: "Lakkoofsa bilbilaa beeksisa SMS",
    emailLabel: "Teessoo imeelii ragaa kaffaltiif",
    settingsSaved: "Qindaa'inni haaromfameera",
    savePrefs: "Filannoo olkaa'i",
    fProtected: "Eegaman",
    fSwaps: "Jijjiirraa",
    fOffers: "Gatiiwwan",
    fListings: "Beeksisota",
    fAll: "Hunda",
  },
  post: {
    title: "Beeksisa maxxansi",
    photoUnique: "Agoza amanamaa gochuuf fi beeksisa irra deddeebi'aa dhorkuuf, maaloo suuraa dhugaa fi garaagarummaa qabu meeshaa keetii olkaa'i.",
    photoOk: "Suuraan olkaa'ameera; mirkanaa'eera.",
    listingTitle: "Mata-duree beeksisaa",
    titlePh: "Fkn: Toyota RAV4 2022 Hybrid AWD ykn iPhone 15 Pro 256GB",
    category: "Ramaddii fi ramaddii xixiqqaa",
    condition: "Haala",
    city: "Magaalaa",
    rarity: "Dursa beeksisaa",
    created: "Waggaa moodeelaa",
    price: "Gatii Birriin",
    pricePh: "Fkn: 45000",
    area: "Naannoo ykn ibsa",
    areaPh: "Fkn: Boolee Medhaanyaalam ykn Piyaassaa",
    photos: "Suuraawwan meeshaa",
    photosHint: "Suuraa dhugaa meeshaa keetii olkaa'i: harkisii gadi gadi dhiisi, faayila filadhu ykn kaameraa fayyadami.",
    activePlan: "Karoora:",
    photosUsed: "Suuraan {n} / {max} fayyadameera",
    upgradeStarter: "Suuraa 4 argachuuf gara Starter ({price}) guddisi",
    upgradePro: "Suuraa 10 argachuuf gara Pro ({price}) guddisi",
    uploading: "Olkaa'aa jira…",
    dropHint: "Suuraa meeshaa kee irraa filadhu ykn asitti harkisi",
    dropSupport: "JPG, PNG ykn WEBP. Bilbila irratti kaameraan ni hojjeta.",
    uploaded: "Suuraawwan olkaa'aman ({n})",
    addAngle: "+ Kutaa biraa dabali",
    primary: "Suuraa ijoo",
    removePhoto: "Suuraa haqi",
    urlPh: "Ykn liinkii suuraa maxxansi (https://…)",
    details: "Ibsa fi amaloota",
    detailsPh: "Haala, meeshaalee dabalataa, wabii, fayyaa baatarii, haala gumurukii…",
    hub: "Wiirtuu wal arguu nageenya qabu",
    shareNote: "Erga maxxansitee booda Telegram fi Facebook'f ilaalcha qoodinsaa qophaa'e banuu dandeessa.",
    btnPublish: "Beeksisa maxxansi",
    btnProhibited: "Meeshaa dhorkame: itti fufuuf jechoota dhorkaman haqi",
    btnDupPhoto: "Suuraa irra deddeebi'e: itti fufuuf suuraa biraa olkaa'i",
    btnDupItem: "Meeshaa irra deddeebi'e: itti fufuuf suuraa jijjiiri",
    btnUploading: "Suuraa olkaa'aa jira…",
    successTitle: "Beeksisni maxxanfameera",
    successBody: "Beeksisni kee Agoza irratti jira.",
    shareTitle: "Beeksisa kee qoodi",
    shareBtn: "Ilaalcha qoodinsaa ilaali",
    marketTitle: "Sakatta'a gatii gabaa",
    similarFound: "Meeshaaleen walfakkaatan {n} argamaniiru",
    marketBody: "Gatiin bitattootaaf sirrii akka ta'uuf beeksisota walfakkaatan wal-bira qabna. Gatii kee tursuu ykn kan gadi aanaa waliin walqixa gochuu dandeessa.",
    similarLabel: "Beeksisota walfakkaatan Agoza irratti:",
    updatePrice: "Gara gatii dorgomaatti haaromsi ({price})",
    keepPrice: "Gatii gaafadhe tursi ({price})",
    done: "Xumurameera, gabaa keessatti ilaali",
    doneBody: "Xumurameera",
    r1: "Idilee",
    r2: "Walii galtee saffisaa",
    r3: "Fedhii olaanaa",
    r4: "Premiyeemii",
    r5: "Addaa",
    y1: "2024 – 2025 (haaraa)",
    y2: "2020 – 2023",
    y3: "2015 – 2019",
    y4: "2010 – 2014",
    y5: "2010 dura",
  },
  fbar: {
    price: "Gatii",
    min: "Xiqqaa",
    max: "Olaanaa",
    apply: "Fayyadami",
    clear: "Haqi",
    verified: "Gurgurtoota mirkanaa'an",
    anyPrice: "Gatii kamiyyuu",
    presets: "Daangaawwan saffisaa",
    upTo: "Hanga {price}",
  },
  extra: {
    shownInApp: "Appii keessatti mul'ateera",
    safeHub: "Wiirtuu wal arguu nageenya qabu:",
    inspectImage: "Suuraa guutuu ilaali",
    removeFilter: "Calaltuu haqi",
    verifiedListingTitle: "Beeksisni Agoza'n mirkanaa'eera",
    verifiedSellerTitle: "Eenyummaan gurgurtaa mirkanaa'eera",
  },
  postErr: {
    needPhoto: "Yoo xiqqaate suuraa meeshaa kee tokko dabali.",
    badPrice: "Gatii Birriin 0 ol galchi.",
    safetyTitle: "Meeshaan kun maxxanfamuu hin danda'u",
    dupPhoto: "Suuraan kun beeksisa biraa irratti fayyadameera. Maaloo suuraa meeshaa kee mataa keetii olkaa'i.",
    readFail: "Suuraa sana dubbisuu hin dandeenye. Suuraa JPG ykn PNG yaali.",
    aiRejected: "Sakatta'iinsi nageenyaa beeksisa kana mallatteesseera. Mata-duree ykn ibsa sirreessiitii irra deebi'ii yaali.",
  },
  share: {
    copy: "Liinkii garagalchi",
    copied: "Liinkiin garagalfameera",
    note: "Erga maxxansitee booda beeksisa kee Telegram, Facebook ykn WhatsApp irratti qoodi.",
  },
  auth: {
    titleSignup: "Herrega uumi",
    titleSignin: "Baga nagaan deebitan",
    subSignup: "Bitootaa fi gurgurtoota Itoophiyaa mirkanaa'an waliin makamaa",
    subSignin: "Beeksisa, gatii fi waliigaltee kee bulchuuf seeni",
    tabSignup: "Galmaa'i",
    tabSignin: "Seeni",
    fullName: "Maqaa guutuu",
    city: "Magaalaa kee",
    telegram: "Maqaa Telegram",
    telegramHint: "Gatii fi jijjiirraa irratti beeksisa ariifataa Telegram irratti argadhu.",
    optional: "dirqama miti",
    phone: "Lakkoofsa bilbilaa",
    email: "Teessoo imeelii",
    password: "Jecha icciitii",
    trustTitle: "Amanamummaa Agoza fi eegumsa bitaa",
    trustBody: "Herrega uumuudhaan itti gaafatamummaan daldaluu fi wiirtuuwwan jijjiirraa nageenya qaban irratti wal arguuf walii galteetta.",
    processing: "Hojjechaa jira…",
    submitSignup: "Herrega uumi",
    submitSignin: "Seeni",
    haveAccount: "Herrega qabdaa?",
    noAccount: "Ammallee herrega hin qabduu?",
    createAccount: "Bilisaan herrega uumi",
    forgot: "Jecha icciitii irraanfattee?",
    errName: "Maaloo maqaa kee guutuu galchi.",
    errEmail: "Maaloo imeelii sirrii galchi.",
    errPassword: "Jechi icciitii yoo xiqqaate qubee 6 qabaachuu qaba.",
    errPhone: "Maaloo lakkoofsa bilbilaa kee galchi (+251…).",
    successSignup: "Herregni uumameera! Imeelii kee mirkaneessiitii seeni.",
    successSignin: "Milkaa'inaan seenteetta!",
    errResetEmail: "Jecha icciitii jijjiiruuf imeelii kee olitti galchi.",
    resetSent: "Liinkiin jecha icciitii jijjiiru imeelii keetti ergameera.",
  },
  categoryNames: {
    all: 'Meeshaalee Hunda',
    'art-collectibles': 'Miidhagina fi Ogummaa Harkaa',
    'phones-tablets': 'Bilbila fi Taabileetii',
    'electronics-laptops': 'Elektirooniksii fi Laaptooppii',
    'vehicles-cars': 'Konkolaataa',
    'property-realestate': 'Manneen fi Qabeenya',
    'fashion-clothes': 'Faashinii fi Uffata Aadaa',
    'home-furniture': 'Meeshaalee Manaa',
    'agriculture-food': 'Qonna fi Buna',
    'books-cultural': 'Kitaabota fi Hambaa',
    'jobs-services': 'Tajaajila',
  },
};

const so: DeepPartial<UiStrings> = {
  nav: {
    newFeatured: 'Cusub & La Doortay',
    phonesTech: 'Taleefan & Teknoolaji',
    vehicles: 'Gaadiid',
    fashion: 'Moodo',
    homeDecor: 'Guri & Qurxin',
    swapsBarter: 'Isdhaafsi',
    home: 'Bogga Hore',
    categories: 'Qaybaha',
    chats: 'Fariimaha',
    myAds: 'Xayeysiisyadayda',
    admin: 'Maamul',
    marketplaceFeed: 'Suuqa',
    myAccount: 'Akoonkayga',
    postAd: 'Dhig xayeysiis',
  },
  header: {
    search: 'Raadi',
    ethiopianCities: 'Magaalooyinka Itoobiya',
    selectCity: 'Dooro magaaladaada',
    alerts: 'Ogeysiisyada',
    chat: 'Fariimaha',
    settings: 'Dejinta',
    preferences: 'Doorashooyinka',
    theme: 'Muuqaal',
    dark: 'Mugdi',
    light: 'Iftiin',
    currency: 'Lacagta',
    language: 'Luqadda',
    seoInspector: 'Kormeeraha SEO',
    adminModeration: 'Kormeerka Maamulka',
    signIn: 'Gal',
    menu: 'Liiska',
  },
  hero: {
    kicker: 'Iibiyeyaal la xaqiijiyey',
    kickerSub: 'Is-weydaarsi ammaan ah oo fool-ka-fool ah',
    shopLatest: 'Daawo xayeysiisyada',
    postListing: 'Dhig bilaash',
    statListings: 'Xayeysiisyo firfircoon',
    statCities: 'Magaalooyin',
    statProtected: 'Ilaalinta iibsadaha',
    statLanguages: 'Luqadaha',
  },
  feed: {
    listingsAvailable: '{count} xayeysiis ayaa diyaar ah',
    feedSubtitle: 'Waxaa ilaaliya xarumo is-weydaarsi oo la xaqiijiyey iyo damaanad lacag bixin',
    activeFilters: 'Shaandheyaasha firfircoon:',
    searchChip: 'Raadin: "{q}"',
    under: 'Ka hooseeya {price}',
    resetAll: 'Tirtir dhammaan',
    tipTitle: 'Talo:',
    tip: 'Kaadhka u jiid dhanka midig si aad u keydiso · Riix muddo dheer si aad u eegto',
    noResultsTitle: 'Alaab ku habboon lama helin',
    noResultsBody: 'Ma jiro xayeysiis ku habboon shaandheyaashaada. Isku day eray kale ama tirtir shaandheyaasha.',
    resetAllFilters: 'Tirtir dhammaan shaandheyaasha',
    refreshed: 'Suuqa waa la cusbooneysiiyey',
    itemHidden: 'Alaabtaas waa laga qariyey liiskaaga',
    bunaBlessing: 'Ducada Bunka',
    handshakeDeal: 'Heshiiska Gacan-qaadka',
    gridView: 'Muuqaal shabakad',
    compactView: 'Muuqaal kooban',
    dismiss: 'Xir',
  },
  card: {
    view: 'Eeg',
    save: 'Keydi',
    savedToast: 'Waa la keydiyey',
    removedToast: 'Waa laga saaray kuwa la keydiyey',
    removeSaved: 'Ka saar kuwa la keydiyey',
    inspect: 'Eegid degdeg ah',
    pass: 'Dhaaf',
    verifiedSeller: "La xaqiijiyey",
    verifiedListing: "Damaanad leh",
    newSeller: 'Iibiye cusub',
  },
  filters: {
    browseAll: 'Daawo dhammaan',
    allCities: 'Itoobiya Oo Dhan',
    allConditions: 'Xaalad kasta',
    sortLatest: 'Kuwa ugu cusub',
    sortPriceAsc: 'Qiimaha: hoos ilaa sare',
    sortPriceDesc: 'Qiimaha: sare ilaa hoos',
    sortPopular: 'Kuwa ugu caansan',
    reset: 'Tirtir',
    subcategories: 'Qaybaha hoose ee {name}',
    showAll: 'Dhammaan {name}',
  },
  conditions: {
    'Brand New': 'Cusub',
    'Like New': 'Sida cusub',
    'Used - Excellent': 'La isticmaalay - aad u fiican',
    'Used - Good': 'La isticmaalay - fiican',
    Refurbished: 'Dib loo hagaajiyey',
    'For Parts': 'Qaybo ahaan kaliya',
  },
  footer: {
    allItems: 'Dhammaan alaabta',
    plans: 'Qorshayaasha & qiimaha',
    tagline: 'Taleefanno, elektaroonig, gaadiid, moodo, guryo iyo wax kale — si ammaan ah ugu ganacsada Itoobiya oo dhan.',
    safety: 'Gacan-gelin la xaqiijiyey · Xarumo is-weydaarsi oo ammaan ah oo ku yaal Addis Ababa iyo magaalooyinka gobollada · Ilaalinta Telebirr & CBE',
    rights: 'Xuquuqda oo dhan way dhowran tahay.',
  },
  common: { close: 'Xir' },
  wise: {
    title: "Adiga",
    matches: "{count} ku habboon",
    subtitle: "U habee suuqa magaaladaada, miisaaniyaddaada iyo xiisahaaga",
    tailorForMe: "Ii habee",
    tailored: "Adiga laguu habeeyey",
    myCity: "Magaaladayda:",
    beans: "{count} miro",
    preferences: "Doorashooyinka",
    reset: "Tirtir doorashooyinka",
    budgetCap: "Xadka miisaaniyadda:",
    anyBudget: "Miisaaniyad kasta",
    under: "Ka hooseeya {price}",
    verifiedOnly: "Iibiyeyaal la xaqiijiyey kaliya",
    interests: "Xiisaha:",
    safeTitle: "Gacan-gelin ammaan ah:",
    safeBody: "Alaabta si toos ah u baar ka hor inta aan lacagta la sii dayn. Telebirr & CBE waa la taageeraa.",
    guarantee: "Ilaalinta iibsadaha heshiis kasta",
  },
  offer: {
    title: "Soo bandhig qiime",
    asking: "Qiimaha la weydiiyay:",
    noteLabel: "Fariin u ah iibiyaha (ikhtiyaari)",
    notePlaceholder: "Tus: Berri waan kula kulmi karaa xarun is-weydaarsi oo ammaan ah.",
    submit: "U dir {seller} qiime",
    protection: "Lacagta waa la hayaa ilaa aad alaabta si toos ah u baarto.",
    successTitle: "Qiimaha waa la diray",
    successBody: "Waxaa loo diray {seller}. Sheekada ka daawo fariimahaaga.",
    defaultMessage: "Salaan, waxaan jeclaan lahaa inaan {price} u soo bandhigo \"{title}\".",
  },
  swap: {
    title: "Soo bandhig isdhaafsi",
    receive: "Waxaad heleysaa",
    offering: "Alaabta aad bixineyso",
    offeringPlaceholder: "Tus: Samsung Galaxy S23, 256GB",
    photo: "Sawirka alaabtaada:",
    photoPlaceholder: "Xiriirka sawirka (https://…)",
    cash: "Farqiga lacagta",
    even: "Isdhaafsi sinnaan ah",
    iPay: "Anigu ayaa bixinaya farqiga",
    sellerPays: "Iibiyuhu wuxuu bixinayaa farqiga",
    cashPlaceholder: "Qaddarka Birr",
    noteLabel: "Fariin",
    notePlaceholder: "Xaaladda, waraaqaha, ama xarunta aad doorbidayso…",
    send: "Dir codsiga isdhaafsiga",
    successTitle: "Codsiga isdhaafsiga waa la diray",
    successBody: "Iibiyaha waa la ogeysiiyey. Haddii aad labadiinuba oggolaataan, labada alaab waxaa laga baaraa xarun is-weydaarsi oo ammaan ah.",
    msgEven: "isdhaafsi sinnaan ah",
    msgIPay: "{price} dheeraad ah oo igu jira",
    msgSellerPays: "{price} oo adiga kaa timaadda",
    defaultMessage: "Salaan! Waxaan jeclaan lahaa inaan \"{item}\" ku beddelo alaabtan anigoo adeegsanaya {terms}.",
  },
  quickBuy: {
    title: "Iibsi degdeg ah",
    badge: "Damaanad",
    subtitle: "Hadda bixi; si toos ah u baar ka hor inta iibiyaha la bixin",
    seller: "Iibiye: {name}",
    method: "Habka lacag bixinta",
    card: "Kaarka",
    hub: "Xarunta is-weydaarsiga",
    hubNote: "Lacagtaada waa la hayaa ilaa aad alaabta ka baarto xarunta.",
    protection: "Ilaalinta iibsadaha:",
    protectionBody: "haddii alaabtu aanay la jaan qaadin xayeysiiska, waad dacwoon kartaa.",
    processing: "Heshiiskaaga waa la bilaabayaa…",
    buy: "Hadda iibso · {price}",
    demo: "Habka tijaabada: lacag dhab ah lama qaadayo.",
    okLabel: "Heshiiska waa la bilaabay",
    okTitle: "Lacagtaada waa la hayaa",
    okBody: "Lacagta \"{title}\" waa la hayaa ilaa aad alaabta si toos ah u baarto.",
    pinLabel: "Koodhka kormeerka",
    pinNote: "U tus koodhkan wakiilka xarunta markaad alaabta qaadanayso.",
    track: "Ka eeg qasnadda",
    chat: "La sheekayso iibiyaha",
    close: "Xir",
  },
  escrow: {
    title: "Iibsi ammaan ah",
    titleDone: "Lacagta waa la hayaa",
    seller: "Iibiye: {name}",
    howTitle: "Sida ilaalinta iibsaduhu u shaqeyso",
    step1T: "Lacag haynta",
    step1B: "Lacagtaada waxaa haya Agoza. Iibiyaha horay looguma bixiyo.",
    step2T: "Kormeer shaqsiyeed",
    step2B: "Alaabta ka baar xarun la xaqiijiyey ama marka rakaabka yimaado adigoo isticmaalaya koodhkaaga gaarka ah.",
    step3T: "Oggolaansho",
    step3B: "Lacagta waa la sii daayaa kaliya marka aad xaqiijiso in alaabtu tahay sida lagu sifeeyay.",
    methodLabel: "Sidee ayaad rabtaa inaad ku hesho?",
    meetup: "Ku kulan xarun",
    meetupDesc: "Ku kulan bangi la xaqiijiyey ama goob lamaane ah.",
    courier: "Gaarsiin rakaab",
    courierDesc: "Albaabkaaga ayaa lagu keenayaa waqti kormeer leh.",
    hubLabel: "Xarunta is-weydaarsiga",
    payLabel: "Ku bixi",
    bank: "Wareejin bangi",
    card: "Kaarka",
    instant: "Isla markiiba",
    direct: "Toos",
    global: "Caalami",
    subtotal: "Qiimaha alaabta",
    feeLabel: "Khidmadda ilaalinta iibsadaha",
    feeValue: "Bilaash",
    total: "Wadarta la haysto",
    processing: "Waa la socodsiinayaa…",
    deposit: "Bixi {price} oo si ammaan ah u hay",
    doneTitle: "Lacagta waa la hayaa",
    doneBody: "Lacagtaada waa la hayaa. {name} waa la ogeysiiyey inuu kula kulmo xarunta. Habka tijaabada: lacag dhab ah lama qaadayo.",
    codeLabel: "Koodhka kormeerka gaarka ah",
    noShare: "Ha la wadaagin ka hor kormeerka",
    codeNote: "Koodhkan u sii iibiyaha kaliya kadib markaad alaabta gacanta ku haysay oo aad si toos ah u baartay.",
    view: "Dhammaaday, eeg dalabka",
    close: "Xir",
  },
  dash: {
    account: "Akoonkayga",
    verified: "Ganacsade la xaqiijiyey",
    cityLine: "{city}, Itoobiya",
    upgradePlan: "U kordhi qorshaha",
    managePlan: "Maamul qorshaha",
    postAd: "Dhig xayeysiis cusub",
    adminTitle: "Guddiga maamulka iyo kormeerka",
    adminBody: "Qalabka shaqaalaha ee dib u eegista xayeysiisyada calaamadaysan iyo kormeerka isticmaalayaasha.",
    adminBtn: "Fur guddiga maamulka →",
    tabAds: "Xayeysiisyadayda ({n})",
    tabOffers: "Dalabyo & isdhaafsi ({n})",
    tabDeals: "Heshiisyo ({n})",
    tabProfile: "Astaan",
    tabPlan: "Qorshahayga ({plan})",
    adsTitle: "Xayeysiisyada firfircoon",
    createListing: "+ Xayeysiis cusub",
    noAdsTitle: "Weli xayeysiis firfircoon ma lihid",
    noAdsBody: "Ku iibi taleefanno, gaadiid, elektaroonig ama adeegyo iibsadayaasha Itoobiya oo dhan.",
    postFirst: "+ Dhig xayeysiiskaaga ugu horreeya bilaash",
    sold: "La iibiyey",
    active: "Firfircoon",
    views: "{n} aragtiyo",
    markSold: "U calaamadee la iibiyey",
    markedSold: "\"{title}\" waxaa loo calaamadeeyey la iibiyey.",
    removed: "\"{title}\" waa la saaray.",
    deleteAd: "Tirtir xayeysiiska",
    offersTitle: "Dalabyada iyo codsiyada isdhaafsiga",
    noOffers: "Weli dalab ama codsi isdhaafsi ma jiro.",
    offerFor: "Ku saabsan: {title}",
    pending: "La sugayo",
    accepted: "La aqbalay",
    declined: "La diiday",
    countered: "Qiime kale ayaa la soo bandhigay",
    accept: "Aqbal",
    decline: "Diid",
    offerAccepted: "Dalabka waa la aqbalay.",
    offerDeclined: "Dalabka waa la diiday.",
    offered: "La soo bandhigay: {price}",
    swapOffer: "Isdhaafsi: \"{item}\" + {price}",
    dealsTitle: "Heshiisyada la ilaaliyey",
    noDeals: "Weli heshiis la ilaaliyey ma jiro.",
    completed: "Dhammaaday",
    inTrust: "Lacagta waa la hayaa",
    hub: "Xarunta is-weydaarsiga: {name}",
    code: "Koodhka kormeerka:",
    verifyRelease: "Xaqiiji kormeerka oo sii daa lacagta",
    dealDone: "Heshiiska waa dhammaaday",
    released: "Kormeerka \"{title}\" waa la xaqiijiyey; lacagta waa la sii daayay.",
    sellerName: "Iibiye: {name}",
    profileTitle: "Astaan",
    signOut: "Ka bax",
    cityLabel: "Magaalada",
    telegram: "Telegram",
    telegramHint: "Ogeysiisyada ganacsiga toos ah",
    phone: "Lambarka taleefanka",
    rating: "Qiimeyn",
    ratingHint: "Iyadoo lagu salaynayo heshiisyada la dhammeeyey",
    noRating: "Weli qiimeyn ma jirto",
    activePill: "Firfircoon",
    changePlan: "Beddel qorshaha",
    upgradePaid: "U kordhi Starter ama Pro",
    activeAds: "Xayeysiisyada firfircoon",
    highRes: "Tayo sare",
    platformFee: "Khidmadda madasha",
    priority: "Heerka mudnaanta",
    availablePlans: "Qorshayaasha iibiyeyaasha ee jira:",
    maxN: "Ugu badnaan {n}",
    unlimitedInf: "∞ Aan xad lahayn",
    freeShort: "3 xayeysiis · 1 sawir · caadi",
    starterShort: "15 xayeysiis · 4 sawir · mudnaan 2 jeer",
    proShort: "Aan xad lahayn · 10 sawir · 0% khidmad",
    vaultSub: "{city} · Xubin ilaa {year}",
    vaultPost: "+ Dhig xayeysiis cusub",
    savedTitle: "Alaabta la keydiyey ({n})",
    browseMore: "Eeg wax dheeraad ah →",
    noSaved: "Weli alaab ma aadan keydin.",
    myListingsTitle: "Xayeysiisyadaada ({n})",
    addListing: "+ Ku dar xayeysiis",
    noListed: "Weli waxba ma aadan dhigin.",
    listFirst: "Dhig alaabtaada ugu horreysa",
    ads: "xayeysiisyo",
  },
  detail: {
    share: "La wadaag",
    linkCopied: "Xiriirka waa la koobiyeeyey",
    inspectHint: "Guji sawirka si aad u aragto qaabkiisa buuxa",
    descTitle: "Sharaxaad iyo faahfaahin",
    warrantyTitle: "Damaanad iyo dukumentiyo",
    openSwaps: "Iibiyuhu wuu u furan yahay isdhaafsi",
    asking: "Qiimaha la weydiiyay",
    condition: "Xaalad",
    brand: "Nooca",
    model: "Model",
    inspection: "Kormeer shaqsiyeed",
    inspectionReady: "Xarun is-weydaarsi oo ammaan ah ayaa jirta",
    marketTitle: "Hubinta qiimaha suuqa",
    similar: "{n} xayeysiis oo la mid ah",
    marketBody: "Waxaan isbarbardhignaa xayeysiisyo la mid ah Agoza si aad u ogaato in qiimuhu yahay mid cadaalad ah.",
    lowest: "Ugu hooseeya Agoza",
    average: "Celceliska suuqa",
    stance: "Xayeysiiskan waa",
    below: "Ka hooseeya suuqa",
    fair: "Cadaalad",
    above: "Ka sarreeya suuqa",
    compareTitle: "La barbardhig xayeysiisyada la mid ah",
    cheaper: "{price} ka rakhiis ah ({pct}%)",
    higher: "{price} ka sarreeya (+{pct}%)",
    qualityNote: "Xusuus tayo:",
    conditionMatch: "Is-waafajinta xaaladda:",
    compareBtn: "Eeg xayeysiiskan",
    swapsClosed: "Isdhaafsi waa xiran yahay",
    messageSeller: "U dir fariin iibiyaha",
    ratingTitle: "Qiimeynta iibiyaha",
    noRatingYet: "Weli faallo ma jirto",
    reviewsCount: "{n} faallo",
    viewReviews: "Eeg faallooyinka",
    hideReviews: "Qari faallooyinka",
    buyerReviews: "Faallooyinka iibsadayaasha ({n})",
    writeReview: "+ Qor faallo",
    cancel: "Jooji",
    reviewDone: "Faallada waa la diray. Mahadsanid!",
    yourRating: "Qiimeyntaada:",
    reviewPlaceholder: "La wadaag khibradaada iibiyahan: xaalada alaabta, kulanka, sax ahaanta…",
    submitRating: "Dir faallada",
    noReviews: "Weli faallo ma jirto. Noqo kii ugu horreeya.",
    footer: "Lacagtaada waxaa haya Agoza ilaa aad alaabta si toos ah uga baarto xarun is-weydaarsi oo ammaan ah.",
    verifiedBuyer: "Iibsi la xaqiijiyey",
  },
  misc: {
    sliderTitle: "Sliderka qiimaha",
    ofAsk: "{pct}% qiimaha la weydiiyay",
    yourOffer: "Qiimahaaga:",
    savings: "Waad badbaadisaa",
    aboveAsk: "Ka sarreeya qiimaha la weydiiyay",
    min: "Ugu yaraan: {price}",
    askingPrice: "La weydiiyay: {price}",
    max: "Ugu badnaan: {price}",
    fullAsk: "Qiimaha buuxa",
    likelyHigh: "Waxay u badan tahay inuu la aqbalo",
    likelyFair: "Qiime macquul ah",
    likelyLow: "Qiime hoose — iibiyuhu wuu diidi karaa",
    chatBack: "Dhammaan sheekooyinka",
    chatTitle: "Fariimaha",
    chatActive: "{n} sheeko",
    chatSingle: "1 sheeko",
    chatSearch: "Ku raadi iibiye ama alaab…",
    chatNone: "Sheeko la mid ah \"{q}\" ma jirto",
    viewItem: "Eeg alaabta",
    chatSafeTitle: "Ilaalinta iibsadaha",
    chatSafeBody: "Ha bixin lacag Agoza ka baxsan ka hor inta aadan alaabta si toos ah u baarin.",
    bargainSlider: "Sliderka qiimaha",
    chip1: "Weli ma diyaar baa?",
    chip1m: "Alaabtan weli ma diyaar baa?",
    chip2: "Ma ku kulanno xarun ammaan ah?",
    chip2m: "Ma ku kulmi karnaa xarun is-weydaarsi oo ammaan ah?",
    chip3: "Qiimaha lacagta caddaanka ah ee ugu hooseeya?",
    chip3m: "Waa maxay qiimahaaga ugu hooseeya ee lacag caddaan ah?",
    chip4: "Ma u furan tahay isdhaafsi?",
    chip4m: "Ma isdhaafsan kartaa adigoo lacag dheeraad ah leh?",
    msgPlaceholder: "Fariin u dir {name}…",
    send: "Dir fariinta",
    searchPlaceholder: "Raadi taleefanno, laptop, gaadiid, bun, moodo, guri…",
    cancel: "Jooji",
    allItems: "Dhammaan alaabta",
    popular: "Raadinaha caanka ah",
    resultsOne: "{n} natiijo ayaa la helay",
    resultsMany: "{n} natiijo ayaa la helay",
    forQuery: " \"{q}\"",
    swap: "Isdhaafsi",
    showAll: "Muuji dhammaan natiijooyinka",
    viewAll: "Dhammaan ka eeg liiska",
    clearSearch: "Tirtir raadinta",
    allCategories: "Dhammaan qaybaha",
    catTitle: "Qaybaha",
    catSub: "Dooro qayb ama daalacasho qaybaha hoose",
    close: "Xir",
    catSearch: "Raadi qaybo iyo qaybo hoose…",
    found: "{n} ku habboon",
    noCats: "Qayb la mid ah \"{q}\" ma jirto",
    allIn: "Dhammaan {name}",
    alertsConfigure: "Dejinta ogeysiisyada",
    alertPrefs: "Doorashooyinka ogeysiisyada iyo xogta xiriirka",
    alertPrefsBody: "Dooro halka Agoza ka dirto macluumaadka waqtiga dhabta ah, koodhka kormeerka iyo dalabyada.",
    phoneLabel: "Lambarka taleefanka ee ogeysiisyada SMS",
    emailLabel: "Cinwaanka iimaylka rasiidhada",
    settingsSaved: "Dejinta waa la cusboonaysiiyey",
    savePrefs: "Kaydi doorashooyinka",
    fProtected: "La ilaaliyey",
    fSwaps: "Isdhaafsi",
    fOffers: "Dalabyo",
    fListings: "Xayeysiisyo",
    fAll: "Dhammaan",
  },
  post: {
    title: "Dhig xayeysiis",
    photoUnique: "Si Agoza loogu aamino oo xayeysiisyo soo noqnoqda looga fogaado, fadlan soo geli sawir dhab ah oo kala duwan oo alaabtaada ah.",
    photoOk: "Sawirka waa la geliyey oo la hubiyey.",
    listingTitle: "Cinwaanka xayeysiiska",
    titlePh: "Tus: Toyota RAV4 2022 Hybrid AWD ama iPhone 15 Pro 256GB",
    category: "Qaybta iyo qaybta hoose",
    condition: "Xaalad",
    city: "Magaalo",
    rarity: "Mudnaanta xayeysiiska",
    created: "Sannadka model-ka",
    price: "Qiimaha Birr",
    pricePh: "Tus: 45000",
    area: "Aagga ama faahfaahin",
    areaPh: "Tus: Bole Medhanialem ama Piazza",
    photos: "Sawirrada alaabta",
    photosHint: "Soo geli sawirro dhab ah oo alaabtaada ah: jiid oo dhig, dooro fayl ama isticmaal kaamerada.",
    activePlan: "Qorshe:",
    photosUsed: "{n} / {max} sawir ayaa la isticmaalay",
    upgradeStarter: "U kordhi Starter ({price}) si aad u hesho 4 sawir",
    upgradePro: "U kordhi Pro ({price}) si aad u hesho 10 sawir",
    uploading: "Waa la gelinayaa…",
    dropHint: "Ka dooro sawir qalabkaaga ama halkan ku jiid",
    dropSupport: "JPG, PNG ama WEBP. Kaamerada ayaa ka shaqeysa mobilka.",
    uploaded: "Sawirrada la geliyey ({n})",
    addAngle: "+ Ku dar dhinac kale",
    primary: "Sawirka ugu weyn",
    removePhoto: "Ka saar sawirka",
    urlPh: "Ama ku dheji xiriirka sawirka (https://…)",
    details: "Faahfaahin iyo sifooyin",
    detailsPh: "Xaalad, qaybo dheeraad ah, damaanad, caafimaadka batteriga, xaaladda kastamka…",
    hub: "Xarunta kulanka ee ammaan ah",
    shareNote: "Kadib markaad dhigto, waxaad furi kartaa horudhac diyaarsan oo loogu talagalay Telegram iyo Facebook.",
    btnPublish: "Dhig xayeysiiska",
    btnProhibited: "Alaab mamnuuc ah: ka saar ereyada la mamnuucay si aad u sii socoto",
    btnDupPhoto: "Sawir soo noqnoqday: soo geli sawir kale si aad u sii socoto",
    btnDupItem: "Alaab soo noqnoqday: bedel sawirka si aad u sii socoto",
    btnUploading: "Sawirka waa la gelinayaa…",
    successTitle: "Xayeysiiska waa la dhigay",
    successBody: "Xayeysiiskaagu wuu nool yahay Agoza.",
    shareTitle: "La wadaag xayeysiiskaaga",
    shareBtn: "Eeg horudhacyada wadaagista",
    marketTitle: "Dib u eegista qiimaha suuqa",
    similarFound: "{n} alaab oo la mid ah ayaa la helay",
    marketBody: "Waxaan isbarbardhignaa xayeysiisyo la mid ah si qiimuhu ugu cadaalad ahaado iibsadayaasha. Waad ilaalin kartaa qiimahaaga ama waad la mid ka dhigi kartaa kan ugu hooseeya.",
    similarLabel: "Xayeysiisyo la mid ah Agoza:",
    updatePrice: "U cusboonaysii qiime tartan ah ({price})",
    keepPrice: "Ilaali qiimaha aan weydiiyay ({price})",
    done: "Dhammaaday, ka eeg suuqa",
    doneBody: "Dhammaaday",
    r1: "Caadi",
    r2: "Heshiis degdeg ah",
    r3: "Baahi sare",
    r4: "Premium",
    r5: "Gaar ah",
    y1: "2024 – 2025 (cusub)",
    y2: "2020 – 2023",
    y3: "2015 – 2019",
    y4: "2010 – 2014",
    y5: "Kahor 2010",
  },
  fbar: {
    price: "Qiimo",
    min: "Ugu yaraan",
    max: "Ugu badnaan",
    apply: "Codsii",
    clear: "Tirtir",
    verified: "Iibiyeyaal la xaqiijiyey",
    anyPrice: "Qiime kasta",
    presets: "Xadad degdeg ah",
    upTo: "Ilaa {price}",
  },
  extra: {
    shownInApp: "Waxaa lagu muujiyey app-ka",
    safeHub: "Xarunta kulanka ee ammaan ah:",
    inspectImage: "Eeg sawirka oo dhan",
    removeFilter: "Ka saar shaandhada",
    verifiedListingTitle: "Xayeysiiska waxaa hubiyey Agoza",
    verifiedSellerTitle: "Aqoonsiga iibiyaha waa la xaqiijiyey",
  },
  postErr: {
    needPhoto: "Ku dar ugu yaraan hal sawir oo alaabtaada ah.",
    badPrice: "Geli qiime Birr ah oo ka badan 0.",
    safetyTitle: "Alaabtan lama dhigi karo",
    dupPhoto: "Sawirkan waxaa lagu isticmaalay xayeysiis kale. Fadlan soo geli sawirkaaga alaabta.",
    readFail: "Ma aannu akhriyi karin sawirkaas. Isku day sawir JPG ama PNG ah.",
    aiRejected: "Hubintayada ammaanka ayaa calaamadaysay xayeysiiskan. Wax ka beddel cinwaanka ama sharaxaadda oo isku day mar kale.",
  },
  share: {
    copy: "Koobi xiriirka",
    copied: "Xiriirka waa la koobiyeeyey",
    note: "Kadib markaad dhigto, la wadaag xayeysiiskaaga Telegram, Facebook ama WhatsApp.",
  },
  auth: {
    titleSignup: "Samee akoon",
    titleSignin: "Ku soo dhowow",
    subSignup: "Ku biir iibsadayaasha iyo iibiyeyaasha Itoobiya ee la xaqiijiyey",
    subSignin: "Gal si aad u maamusho xayeysiisyadaada, dalabyada iyo heshiisyada",
    tabSignup: "Is diiwaangeli",
    tabSignin: "Gal",
    fullName: "Magaca oo buuxa",
    city: "Magaaladaada",
    telegram: "Magaca Telegram",
    telegramHint: "Hel ogeysiisyo degdeg ah oo ku saabsan dalabyada iyo isdhaafsiga Telegram.",
    optional: "ikhtiyaari",
    phone: "Lambarka taleefanka",
    email: "Cinwaanka iimaylka",
    password: "Furaha sirta",
    trustTitle: "Kalsoonida Agoza & ilaalinta iibsadaha",
    trustBody: "Markaad akoon samaysato waxaad oggolaatay inaad si mas'uuliyad leh u ganacsato oo aad ku kulanto xarumaha is-weydaarsiga ammaanka ah.",
    processing: "Waa la socodsiinayaa…",
    submitSignup: "Samee akoon",
    submitSignin: "Gal",
    haveAccount: "Akoon ma leedahay?",
    noAccount: "Weli akoon ma lihid?",
    createAccount: "Samee akoon bilaash ah",
    forgot: "Ma ilowday furaha sirta?",
    errName: "Fadlan geli magacaaga oo buuxa.",
    errEmail: "Fadlan geli iimayl sax ah.",
    errPassword: "Furaha sirtu waa inuu ahaadaa ugu yaraan 6 xaraf.",
    errPhone: "Fadlan geli lambarkaaga taleefanka (+251…).",
    successSignup: "Akoonka waa la sameeyey! Xaqiiji iimaylkaaga, kadibna gal.",
    successSignin: "Si guul leh ayaad u gashay!",
    errResetEmail: "Geli iimaylkaaga kor si aad u bedesho furaha sirta.",
    resetSent: "Xiriirka bedelka furaha sirta waxaa loo diray iimaylkaaga.",
  },
  categoryNames: {
    all: 'Dhammaan Alaabta',
    'art-collectibles': 'Qurxin & Farshaxan',
    'phones-tablets': 'Taleefanno & Tablet',
    'electronics-laptops': 'Elektaroonig & Laptop',
    'vehicles-cars': 'Gaadiid',
    'property-realestate': 'Guryo & Hanti',
    'fashion-clothes': 'Moodo & Dhar Dhaqameed',
    'home-furniture': 'Alaabta Guriga',
    'agriculture-food': 'Beeraha & Bunka',
    'books-cultural': 'Buugaag & Dhaxal',
    'jobs-services': 'Adeegyo',
  },
};

export const UI_STRINGS: { en: UiStrings } & Record<Exclude<Language, 'en'>, DeepPartial<UiStrings>> = {
  en,
  am,
  ti,
  om,
  so,
};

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
