import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
export const firebaseReady = Boolean(config.apiKey && config.projectId && config.appId);

let app: FirebaseApp | undefined;
function getFirebaseApp(): FirebaseApp {
  if (app) return app;
  app = getApps().length ? getApp() : initializeApp(config);
  return app;
}

// Lazy proxies: importing this module during build/prerender must not
// require Firebase env vars. Real config is injected via Netlify env.
export const auth: Auth = new Proxy({} as Auth, {
  get(_t, prop) {
    const a = getAuth(getFirebaseApp());
    const value = (a as any)[prop];
    return typeof value === 'function' ? value.bind(a) : value;
  },
});
export const db: Firestore = new Proxy({} as Firestore, {
  get(_t, prop) {
    const d = getFirestore(getFirebaseApp());
    const value = (d as any)[prop];
    return typeof value === 'function' ? value.bind(d) : value;
  },
});
