# Campusly Prototype

Campusly is a polished browser prototype for a private college student community.

## Run locally

From this folder, run:

```sh
npm start
```

Then open `http://127.0.0.1:5173`.

The app has no package dependencies and can also be opened directly from `index.html`.

## Included flows

- Student sign in, account creation, sign out, and profile editing
- Feed posts, optional image links, likes, comments, reports, and deletion of your own posts
- Student discovery with department, level, and community filters
- Community browsing, joining, and leaving
- Notifications with read states and campus announcements
- Moderator demo for reports, post removal, and student suspension controls
- Browser-local persistence through `localStorage`

## Demo accounts

Use the buttons in the sign-in dialog, or enter either email with any password of six or more characters:

- `maya@northbridge.demo` for the student experience
- `rina@northbridge.demo` for the moderator workspace

## Appwrite and voting setup

The prototype now reads elections, positions, and candidates from the `school_voting` Appwrite database and submits ballots, votes, and participation rows through the Appwrite Web SDK. The public IDs are in `config.js`; the Appwrite server API key is never used in browser code.

Before testing cloud voting, configure authenticated-user read access for `elections`, `positions`, and `candidates`, plus create access for `ballots`, `votes`, and `voter_participation`. Keep administrative writes restricted to a server-side integration. The Appwrite election table uses the generated ID `6b22e4e8002cb98da32c`.

## Flutterwave on Vercel

The Vercel API routes are:

- `POST /api/flutterwave/initiate` to create a hosted checkout link
- `GET` or `POST /api/flutterwave/verify` to verify a transaction before delivering value
- `POST /api/flutterwave/webhook` for signed Flutterwave notifications

Copy `.env.example` into Vercel Project Settings → Environment Variables and add the real Flutterwave test/live secret key and webhook hash there. Never put `FLW_SECRET_KEY`, `FLW_SECRET_HASH`, or `APPWRITE_API_KEY` in `config.js` or frontend JavaScript. In Flutterwave Settings → Webhooks, use `https://your-domain.vercel.app/api/flutterwave/webhook`.

The `payments` table is now present in `school_voting`. Successful verified transactions are written server-side when the Appwrite environment variables are configured, using the Flutterwave `tx_ref`, transaction ID, amount, currency, user, optional election, purpose, and verification timestamps. The payment routes remain separate from vote submission until the fee amount and payment gate are explicitly decided.

## Prototype boundary

Community feed and moderation data still use browser-local storage, while the voting workspace uses Appwrite. A production release should move community data, roles, moderation, and payment reconciliation fully server-side with authenticated permissions and audit logging.
