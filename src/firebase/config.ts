/**
 * Single source of truth for the Firebase app.
 *
 * Firebase is optional at runtime AND loaded lazily: the SDK (~450 KB) is only
 * downloaded when the project is configured and a feature actually needs it.
 * Without VITE_FIREBASE_* values the marketplace runs on its local cache.
 */
import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';

const env = import.meta.env;

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain:
    (env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) ||
    (env.VITE_FIREBASE_PROJECT_ID ? `${env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com` : undefined),
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined,
};

const isPlaceholder = (v?: string) => !v || v.startsWith('MY_') || v.includes('XXXX');

export const isFirebaseConfigured =
  !isPlaceholder(firebaseConfig.apiKey) &&
  !isPlaceholder(firebaseConfig.projectId) &&
  !isPlaceholder(firebaseConfig.appId);

export const useEmulator = env.VITE_USE_EMULATOR === 'true';

export const isFirebaseEnabled = isFirebaseConfigured || useEmulator;

let appPromise: Promise<FirebaseApp | null> | null = null;
let dbPromise: Promise<Firestore | null> | null = null;

export function getFirebaseApp(): Promise<FirebaseApp | null> {
  if (!isFirebaseEnabled) return Promise.resolve(null);
  appPromise ??= import('firebase/app').then(({ initializeApp, getApps }) => getApps()[0] ?? initializeApp(firebaseConfig));
  return appPromise;
}

export function getDb(): Promise<Firestore | null> {
  dbPromise ??= (async () => {
    const app = await getFirebaseApp();
    if (!app) return null;
    try {
      const { initializeFirestore, connectFirestoreEmulator } = await import('firebase/firestore');
      // ignoreUndefinedProperties: optional fields (e.g. flagReason: undefined) would otherwise reject writes.
      const db = initializeFirestore(app, { ignoreUndefinedProperties: true });
      if (useEmulator) connectFirestoreEmulator(db, 'localhost', 8080);
      return db;
    } catch (e) {
      console.warn('[firebase] Firestore unavailable:', e);
      return null;
    }
  })();
  return dbPromise;
}

if (!isFirebaseEnabled && import.meta.env.DEV) {
  console.info('[firebase] VITE_FIREBASE_* not set — running in offline demo mode (accounts disabled).');
}
