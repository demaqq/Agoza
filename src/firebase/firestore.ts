/**
 * Agoza Firestore persistence layer.
 *
 * Collections:
 *   users/{uid}            — user profile (auth sync source of truth)
 *   listings/{id}          — marketplace listings (with a small thumbnail only)
 *   listings/{id}/photos/* — full-size photos, one per document (1 MB document limit)
 *   offers/{id}            — trade offers
 *   escrow/{id}            — escrow transactions
 *   escrow/{id}/private/buyer — inspection code, readable by the buyer only
 *   chats/{threadId}       — chat threads + messages
 *   reviews/{id}           — seller reviews
 *   userSettings/{uid}     — per-user preferences (watchlist, alert settings)
 *
 * The Firestore SDK is loaded on first use, so visitors who never sign in (or
 * deployments without Firebase) never download it. Security rules enforce
 * per-user scoping (see firestore.rules).
 */

import type { Unsubscribe, DocumentData, QuerySnapshot } from 'firebase/firestore';
import { getDb } from './config';
import type { Collectible, TradeOffer, EscrowTransaction, ChatThread, ChatMessage, SellerReview, AlertSettings } from '../types';

const COL = {
  listings: 'listings',
  offers: 'offers',
  escrow: 'escrow',
  chats: 'chats',
  reviews: 'reviews',
  userSettings: 'userSettings',
} as const;

/** How many of the newest listings the feed loads. */
const FEED_LIMIT = 100;

type FsModule = typeof import('firebase/firestore');

/** Firestore handle + SDK helpers, or null when Firebase isn't configured (offline demo mode). */
async function fs() {
  const db = await getDb();
  if (!db) return null;
  const sdk: FsModule = await import('firebase/firestore');
  return { db, ...sdk };
}

function snapshotToData<T>(snap: QuerySnapshot): T[] {
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as DocumentData) })) as T[];
}

/** Firestore handle or a thrown error, for writes the user is waiting on. */
async function mustFs() {
  const f = await fs();
  if (!f) throw new Error('Firestore unavailable');
  return f;
}

type Unsub = () => void;

/** Start a listener once the SDK has loaded; the returned function always stops it. */
function listen(label: string, start: (f: NonNullable<Awaited<ReturnType<typeof fs>>>, onError: (e: unknown) => void) => Unsubscribe): Unsub {
  let unsub: Unsubscribe | null = null;
  let cancelled = false;
  const onError = (e: unknown) => console.warn(`[firestore] ${label} listener failed:`, e);
  fs()
    .then((f) => {
      if (f && !cancelled) unsub = start(f, onError);
    })
    .catch(onError);
  return () => {
    cancelled = true;
    unsub?.();
  };
}

// ---- Listings ----
/** Publish a listing. `thumb` goes in the feed document; full photos are stored separately. */
export async function createListing(listing: Collectible, thumb: string): Promise<void> {
  const f = await mustFs();
  const { additionalImages, imageUrl, ...rest } = listing;
  const ref = f.doc(f.db, COL.listings, listing.id);
  const batch = f.writeBatch(f.db);
  batch.set(ref, { ...rest, imageUrl: thumb, updatedAt: f.serverTimestamp() });
  [imageUrl, ...(additionalImages || [])].forEach((url, index) => {
    batch.set(f.doc(ref, 'photos', String(index)), { url, index });
  });
  await batch.commit();
}

export async function updateListing(id: string, data: Partial<Collectible>): Promise<void> {
  const f = await fs();
  if (!f) return;
  const fields: DocumentData = { ...data, updatedAt: f.serverTimestamp() };
  if ('flagReason' in data && data.flagReason === undefined) fields.flagReason = f.deleteField();
  await f.updateDoc(f.doc(f.db, COL.listings, id), fields);
}

export async function deleteListingDoc(id: string): Promise<void> {
  const f = await fs();
  if (!f) return;
  // moderationStatus is admin-only in the rules, so a seller's delete must not touch it.
  await f.updateDoc(f.doc(f.db, COL.listings, id), {
    status: 'deleted',
    deletedAt: f.serverTimestamp(),
    updatedAt: f.serverTimestamp(),
  });
}

/** Drops malformed documents, so one bad record can't break a whole screen. */
const isListing = (c: Partial<Collectible>) =>
  [c.title, c.description, c.imageUrl, c.category, c.listedAt, c.seller?.id, c.seller?.name, c.seller?.location].every(
    (v) => typeof v === 'string'
  ) && typeof c.priceETB === 'number';

/** The newest listings, for everyone. Ordered by one field, so no composite index is needed. */
export function subscribeToListings(cb: (items: Collectible[]) => void): Unsub {
  return listen('listings', (f, onError) =>
    f.onSnapshot(
      f.query(f.collection(f.db, COL.listings), f.orderBy('listedAt', 'desc'), f.limit(FEED_LIMIT)),
      (snap) => cb(snapshotToData<Collectible>(snap).filter(isListing)),
      onError
    )
  );
}

/** Every listing of one seller, including sold and rejected ones. */
export function subscribeToOwnListings(uid: string, cb: (items: Collectible[]) => void): Unsub {
  return listen('own listings', (f, onError) =>
    f.onSnapshot(
      f.query(f.collection(f.db, COL.listings), f.where('seller.id', '==', uid)),
      (snap) => cb(snapshotToData<Collectible>(snap).filter(isListing)),
      onError
    )
  );
}

/** One listing by id (shared links can point to ads older than the feed window). */
export async function fetchListing(id: string): Promise<Collectible | null> {
  const f = await fs();
  if (!f) return null;
  const snap = await f.getDoc(f.doc(f.db, COL.listings, id));
  if (!snap.exists()) return null;
  const item = { id: snap.id, ...snap.data() } as Collectible;
  return isListing(item) ? item : null;
}

export async function fetchListingPhotos(id: string): Promise<string[]> {
  const f = await fs();
  if (!f) return [];
  const snap = await f.getDocs(f.query(f.collection(f.db, COL.listings, id, 'photos'), f.orderBy('index')));
  return snap.docs.map((d) => d.data().url as string);
}

// ---- Offers ----
export async function saveOffer(offer: TradeOffer): Promise<void> {
  const f = await mustFs();
  await f.setDoc(f.doc(f.db, COL.offers, offer.id), { ...offer, updatedAt: f.serverTimestamp() });
}

export async function updateOfferStatus(id: string, status: TradeOffer['status'], counterAmount?: number): Promise<void> {
  const f = await fs();
  if (!f) return;
  const data: DocumentData = { status, updatedAt: f.serverTimestamp() };
  if (counterAmount !== undefined) data.counterAmountETB = counterAmount;
  await f.updateDoc(f.doc(f.db, COL.offers, id), data);
}

/** Documents where the user is the buyer or the seller, merged and newest first. */
function subscribeAsParty<T extends { id: string; createdAt: string }>(col: string, uid: string, cb: (items: T[]) => void): Unsub {
  let bought: T[] = [];
  let sold: T[] = [];
  const emit = () => {
    const byId = new Map([...bought, ...sold].map((x) => [x.id, x]));
    cb([...byId.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  };
  return listen(col, (f, onError) => {
    const asBuyer = f.onSnapshot(
      f.query(f.collection(f.db, col), f.where('buyerId', '==', uid)),
      (snap) => { bought = snapshotToData<T>(snap); emit(); },
      onError
    );
    const asSeller = f.onSnapshot(
      f.query(f.collection(f.db, col), f.where('sellerId', '==', uid)),
      (snap) => { sold = snapshotToData<T>(snap); emit(); },
      onError
    );
    return () => { asBuyer(); asSeller(); };
  });
}

export const subscribeToOffers = (uid: string, cb: (items: TradeOffer[]) => void) => subscribeAsParty<TradeOffer>(COL.offers, uid, cb);

// ---- Escrow ----
/**
 * Reserve an item for one buyer. The listing check and both writes happen in one
 * transaction, so two people can never reserve the same item. Resolves false when
 * the item is no longer available.
 */
export async function reserveListing(order: EscrowTransaction): Promise<boolean> {
  const f = await mustFs();
  const { inspectionCode, ...pub } = order;
  const listingRef = f.doc(f.db, COL.listings, order.collectibleId);
  const orderRef = f.doc(f.db, COL.escrow, order.id);
  return f.runTransaction(f.db, async (tx) => {
    const listing = await tx.get(listingRef);
    if (!listing.exists() || listing.data().status !== 'active') return false;
    tx.set(orderRef, { ...pub, updatedAt: f.serverTimestamp() });
    tx.set(f.doc(orderRef, 'private', 'buyer'), { inspectionCode });
    tx.update(listingRef, {
      status: 'in-escrow',
      reservedBy: order.buyerId,
      reservedOrderId: order.id,
      updatedAt: f.serverTimestamp(),
    });
    return true;
  });
}

/** Finish a deal: released (item sold) or cancelled (item available again). */
export async function closeEscrow(order: EscrowTransaction, status: 'funds-released' | 'cancelled'): Promise<void> {
  const f = await mustFs();
  const batch = f.writeBatch(f.db);
  batch.update(f.doc(f.db, COL.escrow, order.id), { status, updatedAt: f.serverTimestamp() });
  batch.update(f.doc(f.db, COL.listings, order.collectibleId), {
    status: status === 'cancelled' ? 'active' : 'sold',
    updatedAt: f.serverTimestamp(),
  });
  await batch.commit();
}

export const subscribeToEscrow = (uid: string, cb: (items: EscrowTransaction[]) => void) =>
  subscribeAsParty<EscrowTransaction>(COL.escrow, uid, cb);

export async function fetchInspectionCode(orderId: string): Promise<string> {
  const f = await fs();
  if (!f) return '';
  const snap = await f.getDoc(f.doc(f.db, COL.escrow, orderId, 'private', 'buyer'));
  return (snap.data()?.inspectionCode as string) || '';
}

// ---- Chats ----
/** Chat as stored: neutral between the two people (the UI shape is relative to the viewer). */
export interface RemoteChat {
  id: string;
  participantIds: string[];
  buyerId: string;
  sellerId: string;
  buyerName: string;
  buyerAvatar: string;
  sellerName: string;
  sellerAvatar: string;
  collectibleId: string;
  collectibleTitle: string;
  collectibleImage: string;
  collectiblePriceETB: number;
  lastMessage: string;
  lastTimestamp: string;
  unread: Record<string, number>;
  messages: ChatMessage[];
}

export async function createChat(chat: RemoteChat): Promise<void> {
  const f = await mustFs();
  await f.setDoc(f.doc(f.db, COL.chats, chat.id), { ...chat, updatedAt: f.serverTimestamp() });
}

export async function addMessageToThread(threadId: string, message: ChatMessage, recipientId: string): Promise<void> {
  const f = await mustFs();
  await f.updateDoc(f.doc(f.db, COL.chats, threadId), {
    messages: f.arrayUnion(message),
    lastMessage: message.text,
    lastTimestamp: message.timestamp,
    [`unread.${recipientId}`]: f.increment(1),
    updatedAt: f.serverTimestamp(),
  });
}

export async function markThreadRead(threadId: string, uid: string): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.updateDoc(f.doc(f.db, COL.chats, threadId), { [`unread.${uid}`]: 0 });
}

export function subscribeToChats(uid: string, cb: (chats: RemoteChat[]) => void): Unsub {
  return listen('chats', (f, onError) =>
    f.onSnapshot(
      f.query(f.collection(f.db, COL.chats), f.where('participantIds', 'array-contains', uid)),
      (snap) => cb(snapshotToData<RemoteChat>(snap).sort((a, b) => b.lastTimestamp.localeCompare(a.lastTimestamp))),
      onError
    )
  );
}

// ---- Reviews ----
export async function saveReview(review: SellerReview): Promise<void> {
  const f = await mustFs();
  await f.setDoc(f.doc(f.db, COL.reviews, review.id), { ...review, updatedAt: f.serverTimestamp() });
}

export async function fetchSellerReviews(sellerId: string): Promise<SellerReview[]> {
  const f = await fs();
  if (!f) return [];
  const snap = await f.getDocs(f.query(f.collection(f.db, COL.reviews), f.where('sellerId', '==', sellerId), f.limit(50)));
  return snapshotToData<SellerReview>(snap).sort((a, b) => b.date.localeCompare(a.date));
}

// ---- User settings ----
export async function saveUserSettings(uid: string, data: { watchlist?: string[]; alertSettings?: AlertSettings }): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.userSettings, uid), { ...data, updatedAt: f.serverTimestamp() }, { merge: true });
}

export async function fetchUserSettings(uid: string): Promise<{ watchlist?: string[]; alertSettings?: AlertSettings } | null> {
  const f = await fs();
  if (!f) return null;
  const snap = await f.getDoc(f.doc(f.db, COL.userSettings, uid));
  return snap.exists() ? (snap.data() as { watchlist?: string[]; alertSettings?: AlertSettings }) : null;
}
