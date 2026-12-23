import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
const [uid]=process.argv.slice(2);
if(!uid){console.error('Usage: npm run set-admin -- FIREBASE_AUTH_UID');process.exit(1)}
const privateKey=process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g,'\n');
if(!process.env.FIREBASE_PROJECT_ID||!process.env.FIREBASE_CLIENT_EMAIL||!privateKey){console.error('Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY first.');process.exit(1)}
const app=initializeApp({credential:cert({projectId:process.env.FIREBASE_PROJECT_ID,clientEmail:process.env.FIREBASE_CLIENT_EMAIL,privateKey})});
await getAuth(app).setCustomUserClaims(uid,{admin:true});
console.log(`Admin claim assigned to ${uid}. Sign out and sign in again to refresh the token.`);
