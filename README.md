# Rang Mahal — Premium Saree Boutique

A responsive Next.js App Router storefront with Firebase Authentication, Firestore and a server-verified cash-on-delivery order API. Designed in deep maroon, champagne gold and warm cream.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- A Firebase project with Firestore and Email/Password Authentication enabled
- A Netlify account and a GitHub/GitLab/Bitbucket repository

## 1. Install and run locally
```bash
npm install
cp .env.example .env.local
# Fill in the Firebase web config and server Admin credentials in .env.local
npm run dev
```
Open http://localhost:3000.

## 2. Firebase setup
1. Create a project at https://console.firebase.google.com/.
2. Add a Web App. Copy its config into the `NEXT_PUBLIC_FIREBASE_*` values in `.env.local`.
3. Authentication → Sign-in method → enable Email/Password.
4. Firestore Database → create a database in production mode.
5. Firestore → Rules → paste `firestore.rules` and publish.
6. Project settings → Service accounts → Generate new private key. Keep this JSON private. Set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` from it in `.env.local` (the private key must preserve newlines; use `\n` in environment dashboards).
7. In Firestore create collections `products` and `collections`, then add documents as described below.

### Product document fields
```json
{
  "name": "Royal Maroon Banarasi",
  "slug": "royal-maroon-banarasi",
  "description": "Intricate zari work on a rich silk blend.",
  "price": 2499,
  "compareAtPrice": 3200,
  "image": "https://your-image-host/saree.jpg",
  "category": "Silk Sarees",
  "active": true,
  "bestSeller": true,
  "newArrival": false,
  "stock": 12,
  "createdAt": "Use Firestore server timestamp"
}
```
`createdAt` should be a Firestore Timestamp. Categories should match one of: `Bridal Sarees`, `Silk Sarees`, `Cotton Sarees`, `Party Wear`.

### Collection document fields
```json
{
  "name": "Bridal Sarees",
  "slug": "bridal-sarees",
  "image": "https://your-image-host/bridal.jpg",
  "description": "For your forever moments",
  "active": true
}
```

## 3. Create the first administrator
1. Register a normal account on your deployed/local site.
2. Firebase Console → Authentication → Users → copy that user's UID.
3. Set the three Firebase Admin environment variables in your local shell (or use a private service-account JSON file locally).
4. Run:
```bash
npm run set-admin -- YOUR_FIREBASE_AUTH_UID
```
5. Sign out and sign back in. Visit `/admin` to add products. Never expose service-account credentials in browser code or commit them to Git.

## 4. How to add saree products
- Sign in using the admin account and open `/admin`.
- Fill in product name, URL slug, description, BDT price, image URL, stock and collection.
- Click **Save Product**. The item is stored in Firestore `products` and becomes available on the storefront.
- To mark best sellers, edit the product document in Firestore and set `bestSeller: true`; for new arrivals set `newArrival: true`.
- Upload product photos to Firebase Storage or another image host and paste the resulting HTTPS URL into `image`.
- For collection tiles, add documents to Firestore `collections` using the fields above.

## 5. Netlify deployment
1. Push the complete project to a Git provider (GitHub recommended). Do not commit `.env.local`, service-account JSON or private keys.
2. In Netlify choose **Add new site → Import an existing project** and select the repository.
3. Netlify detects Next.js. Build command: `npm run build`; publish directory: `.next`. `netlify.toml` already includes these settings. Netlify's current Next.js runtime supports App Router and server route handlers.
4. Site configuration → Environment variables: add every `NEXT_PUBLIC_FIREBASE_*` variable plus the server-only `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`. Set them for Production and Deploy Previews as appropriate. Do not prefix admin credentials with `NEXT_PUBLIC_`.
5. Trigger **Deploy site**. After deployment, open the generated Netlify URL and test account registration, login, product browsing, newsletter signup and a test COD order.
6. In Firebase Authentication → Settings → Authorized domains, add your Netlify domain (and your custom domain once connected).
7. In Netlify → Domain management, add your custom domain and follow its DNS instructions. HTTPS is provisioned by Netlify.
8. Every push to the connected production branch triggers a new deployment.

## 6. Production checklist
- Replace all demo Unsplash images and sample product records with licensed, actual product photography.
- Configure Firebase App Check and appropriate email verification / password reset flows.
- Add rate limiting or bot protection to newsletter and order endpoints before running paid campaigns.
- Add an email/SMS order notification provider, shipping integration, and payment gateway if online payment is required. The starter currently supports cash on delivery only.
- Configure privacy, returns, shipping and terms pages before accepting real orders.
- Review Firestore rules and test with Firebase Emulator Suite before launch.
- Set real stock values and implement stock decrement/transaction logic before high-volume sales.

## Notes
This is a deployable commerce starter, not a fully audited payment/ERP platform. Order totals are recalculated on the server from Firestore product prices and the API verifies Firebase ID tokens. The storefront cart is currently held in memory and resets on refresh; add persistent cart storage if desired. The admin UI can add products; edit/delete and collection management can be performed in the Firebase Console.

### Optional Firebase Storage image uploads
Enable Storage in Firebase Console and publish `storage.rules`. Upload product images under the `products/` folder while signed in with an admin custom claim. Copy each file's download URL into the product's `image` field. The admin form currently accepts image URLs; Storage uploads can also be managed in Firebase Console.
