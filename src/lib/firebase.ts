import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore/lite';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;
let initPromise: Promise<Firestore | null> | null = null;

/**
 * Lazily initializes Firebase App and Firestore only when a lead submission needs them.
 */
export async function getFirestoreDb(): Promise<Firestore | null> {
  if (!isFirebaseConfigured) return null;
  if (cachedDb) return cachedDb;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const [{ getApp, getApps, initializeApp }, { getFirestore }] =
      await Promise.all([
        import('firebase/app'),
        import('firebase/firestore/lite'),
      ]);
    cachedApp =
      getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    cachedDb = getFirestore(cachedApp);
    return cachedDb;
  })();

  return initPromise;
}

export function getFirebaseApp(): FirebaseApp | null {
  return cachedApp;
}
