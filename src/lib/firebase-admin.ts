import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let app: App | undefined;
function getApp(): App {
  if (app) return app;
  if (getApps().length) { app = getApps()[0]; return app; }
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Firebase Admin environment variables are missing');
  }
  app = initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
  return app;
}

export const adminAuth: Auth = new Proxy({} as Auth, {
  get(_t, prop) {
    const auth = getAuth(getApp());
    const value = (auth as any)[prop];
    return typeof value === 'function' ? value.bind(auth) : value;
  },
});
export const adminDb: Firestore = new Proxy({} as Firestore, {
  get(_t, prop) {
    const db = getFirestore(getApp());
    const value = (db as any)[prop];
    return typeof value === 'function' ? value.bind(db) : value;
  },
});
