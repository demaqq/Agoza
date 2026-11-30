/**
 * Agoza Firestore persistence layer.
 *
 * Collections:
 *   users/{uid}            — user profile (auth sync source of truth)
 *   listings/{id}          — marketplace listings
 *   offers/{id}            — trade offers
 *   escrow/{id}            — escrow transactions
 *   chats/{threadId}       — chat threads + messages
 *   reviews/{id}           — seller reviews
 *   alerts/{id}            — alert notifications
 *   userSettings/{uid}     — per-user preferences (watchlist, alert settings)
 *
 * The Firestore SDK is loaded on first use, so visitors who never sign in (or
 * deployments without Firebase) never download it. Security rules enforce
 * per-user scoping (see firestore.rules).
 */

import type { Unsubscribe, DocumentData, QuerySnapshot } from 'firebase/firestore';
import { getDb } from './config';
import type { Collectible, TradeOffer, EscrowTransaction, ChatThread, SellerReview, AlertNotification, AlertSettings } from '../types';

const COL = {
  listings: 'listings',
  offers: 'offers',
  escrow: 'escrow',
  chats: 'chats',
  reviews: 'reviews',
  alerts: 'alerts',
  userSettings: 'userSettings',
} as const;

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

// ---- Listings ----
export async function saveListing(listing: Collectible): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.listings, listing.id), { ...listing, updatedAt: f.serverTimestamp() }, { merge: true });
}

export async function updateListing(id: string, data: Partial<Collectible>): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.updateDoc(f.doc(f.db, COL.listings, id), { ...data, updatedAt: f.serverTimestamp() });
}

export async function deleteListingDoc(id: string): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.updateDoc(f.doc(f.db, COL.listings, id), {
    status: 'deleted',
    moderationStatus: 'deleted',
    deletedAt: f.serverTimestamp(),
    updatedAt: f.serverTimestamp(),
  });
}

export async function fetchListings(): Promise<Collectible[]> {
  const f = await fs();
  if (!f) return [];
  const snap = await f.getDocs(f.query(f.collection(f.db, COL.listings), f.where('status', '==', 'active')));
  return snapshotToData<Collectible>(snap);
}

export function subscribeToListings(cb: (items: Collectible[]) => void): Unsubscribe {
  let unsub: Unsubscribe | null = null;
  let cancelled = false;
  fs().then((f) => {
    if (!f || cancelled) return;
    unsub = f.onSnapshot(
      f.query(f.collection(f.db, COL.listings), f.where('status', '==', 'active')),
      (snap) => cb(snapshotToData<Collectible>(snap))
    );
  });
  return () => {
    cancelled = true;
    unsub?.();
  };
}

// ---- Offers ----
export async function saveOffer(offer: TradeOffer): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.offers, offer.id), { ...offer, updatedAt: f.serverTimestamp() });
}

export async function updateOfferStatus(id: string, status: TradeOffer['status'], counterAmount?: number): Promise<void> {
  const f = await fs();
  if (!f) return;
  const data: DocumentData = { status, updatedAt: f.serverTimestamp() };
  if (counterAmount !== undefined) data.counterAmountETB = counterAmount;
  await f.updateDoc(f.doc(f.db, COL.offers, id), data);
}

// ---- Escrow ----
export async function saveEscrow(order: EscrowTransaction): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.escrow, order.id), { ...order, updatedAt: f.serverTimestamp() });
}

export async function updateEscrow(id: string, data: Partial<EscrowTransaction>): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.updateDoc(f.doc(f.db, COL.escrow, id), { ...data, updatedAt: f.serverTimestamp() });
}

// ---- Chats ----
export async function saveChatThread(thread: ChatThread): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.chats, thread.id), { ...thread, updatedAt: f.serverTimestamp() });
}

export async function addMessageToThread(threadId: string, message: ChatThread['messages'][number]): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.updateDoc(f.doc(f.db, COL.chats, threadId), {
    messages: f.arrayUnion(message),
    lastMessage: message.text,
    updatedAt: f.serverTimestamp(),
  });
}

// ---- Reviews ----
export async function saveReview(review: SellerReview): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.reviews, review.id), { ...review, updatedAt: f.serverTimestamp() });
}

// ---- Alerts ----
export async function saveAlert(alert: AlertNotification): Promise<void> {
  const f = await fs();
  if (!f) return;
  await f.setDoc(f.doc(f.db, COL.alerts, alert.id), { ...alert, updatedAt: f.serverTimestamp() });
}

// ---- User settings (watchlist, alert settings) ----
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

export default {
  saveListing, updateListing, deleteListingDoc, fetchListings, subscribeToListings,
  saveOffer, updateOfferStatus, saveEscrow, updateEscrow,
  saveChatThread, addMessageToThread, saveReview, saveAlert,
  saveUserSettings, fetchUserSettings,
};
