# HavenlySwipe — Web + Mobile (Scaffold)

**this project was implemented using a lot of AI**

This archive contains a full scaffold for **HavenlySwipe** (Tinder-style house-browsing app),
including:
- Web app (React) using `react-tinder-card`
- Mobile app (Expo) using `react-native-deck-swiper`
- Firebase placeholders (Auth, Firestore, Storage) with Google Sign-in prepared
- Importer script (functions/importer.js) for JSON/CSV datasets you have rights to
- Seed/sample listings using Unsplash images (legal to use)

IMPORTANT: This package **does not** include any scraping or redistribution of Realtor.ca or MLS data.
If you have a licensed feed or CSV export you may import it using `functions/importer.js`.

## Quickstart (Web)
1. Extract the zip.
2. Create a Firebase project and enable Authentication (Email + Google), Firestore (native mode), Storage.
3. In `web/.env.local` add your Firebase config (see `web/.env.sample`).
4. Install and run:
   ```
   cd web
   npm install
   npm start
   ```
5. Optionally import sample listings:
   ```
   node ../functions/importer.js seed/sample_listings.json
   ```

## Quickstart (Mobile/Expo)
1. In `mobile/.env` add Firebase config keys (see `mobile/.env.sample`).
2. Install & run:
   ```
   cd mobile
   npm install
   npx expo start
   ```
3. Open Expo Go on your phone and scan the QR code.

## Deploy
- Web: Vercel or Netlify — set environment variables in deploy dashboard.
- Mobile: Expo EAS builds or publish via app stores (configure app.json).

## Google Sign-In
This scaffold includes Google sign-in hooks for Firebase. After enabling Google provider in Firebase console, update the OAuth redirect URIs and environment variables.

