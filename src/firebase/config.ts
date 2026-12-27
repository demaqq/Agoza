/**
 * Single source of truth for the Firebase app.
 *
 * Firebase is optional at runtime AND loaded lazily: the SDK (~450 KB) is only
 * downloaded when the project is configured and a feature actually needs it.
 * Without VITE_FIREBASE_* values the marketplace runs on its local cache.
 */
import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';

// Each variable is named in full so that Vite inlines only these values.
// Reading `import.meta.env` as a whole object would copy every VITE_* value
// (including keys meant for local development) into the production bundle.
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain:
    (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) ||
    (projectId ? `${projectId}.firebaseapp.com` : undefined),
  projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined,
};

const isPlaceholder = (v?: string) => !v || v.startsWith('MY_') || v.includes('XXXX');

export const isFirebaseConfigured =
  !isPlaceholder(firebaseConfig.apiKey) &&
  !isPlaceholder(firebaseConfig.projectId) &&
  !isPlaceholder(firebaseConfig.appId);

export const useEmulator = import.meta.env.VITE_USE_EMULATOR === 'true';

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
