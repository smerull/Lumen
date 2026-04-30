# Althiera

Bilingual (ID/EN) mental-health self check-in app. An LSTM (TensorFlow.js, in-browser) classifies 17 questionnaire features into Normal / Depression / Bipolar Type-1 / Bipolar Type-2, with confidence and signal-strength explainability.

## Stack

- Vite + React 19
- TensorFlow.js (LSTM trained on a 120-row clinical CSV at app startup, in a Web Worker)
- Recharts for training curves
- Google Identity Services (Sign in with Google)

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in VITE_GOOGLE_CLIENT_ID (optional)
npm run dev
```

The model trains on first load (~5–15s, browser only — no download). The Google button renders only when `VITE_GOOGLE_CLIENT_ID` is set; otherwise the login screen falls back to a demo mode that skips straight into the dashboard.

## Set up Google sign-in

1. Open the [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials).
2. **Create credentials → OAuth client ID → Web application**.
3. Authorized JavaScript origins:
   - `http://localhost:5173` (dev)
   - your production URL (e.g. `https://althiera.vercel.app`)
4. Copy the Client ID into `.env.local` as `VITE_GOOGLE_CLIENT_ID`.
5. Restart `npm run dev`.

User profile (name, email, avatar) is persisted in `localStorage`. No backend, no server-side session.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build locally
```

## Deploy

Static site — works on Vercel, Netlify, Cloudflare Pages, or any static host.

For Vercel/Cloudflare Pages, add `VITE_GOOGLE_CLIENT_ID` as a build-time environment variable in the project settings, then redeploy.
