# AURA — Authenticity & Media Forensics Analyzer

AURA is a prototype web app that helps users check whether an image is likely authentic or manipulated. Users sign in, upload an image, run an analysis, and review or manage their saved reports in a personal history.

> **Note:** AURA currently uses **simulated scoring** for analysis results. It is intended for prototype/demo purposes and does not perform real forensic detection.

## Features

- Email/password sign-up and sign-in
- Image upload with simulated authenticity analysis (score, verdict, findings, technical details)
- Automatic saving of analysis reports to a personal history
- Report detail view with Download and Delete actions
- Informational pages: Tools, How It Works, About

## Tech Stack

- TanStack Start (React 19, TypeScript) with Vite
- TanStack Router & TanStack Query
- Tailwind CSS v4 + shadcn-style components
- Lovable Cloud (Supabase) for auth, database, and storage

## Setup

You need Node.js (v20+) and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

The dev server starts on the port printed in the terminal (usually `http://localhost:8080`).

### Environment variables

Copy `.env.example` to `.env` and fill in the values:

```sh
cp .env.example .env
```

**Lovable Cloud / Supabase configuration is required** for authentication, file storage, and saved-report history. Without valid `VITE_SUPABASE_*` values, sign-in, uploads, and history will not work.

## Demo Flow

1. Open the app and create an account (or sign in).
2. Go to **Image Analysis** and upload a sample image.
3. Click **Run Analysis** — a simulated score and verdict are generated.
4. The report is saved automatically; open **History** to see it.
5. Click **View Details** on a report, then try **Download** and **Delete**.

## Build Android APK

AURA can be packaged as a real Android app with [Capacitor](https://capacitorjs.com/). The web app itself is unchanged — the Android build wraps the same UI and features.

Steps on Windows:

1. Install **Node.js LTS** (v20+) from https://nodejs.org.
2. Install **Android Studio** from https://developer.android.com/studio (include the Android SDK and a JDK during setup).
3. Download/extract this project and open a terminal in the project folder.
4. Create `.env` from `.env.example` and fill in your Lovable Cloud / Supabase values.
5. `npm install`
6. `npm run build:mobile` — builds the static app bundle used by the Android app (`dist/mobile`).
7. `npx cap add android` — creates the native `android/` project (only needed the first time).
8. `npx cap sync android` — copies the latest web build and plugins into the Android project.
9. `npx cap open android` — opens the project in Android Studio.
10. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
11. The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. Copy it to your phone, allow installs from unknown sources, and tap it to install.

Notes:

- `npm run build` produces the **web/server** deployment; `npm run build:mobile` produces the **static bundle Capacitor needs**. Run `build:mobile` before `cap sync`.
- Shortcuts: `npm run android:sync` (build + sync) and `npm run android:open`.
- App identity: app name **AURA**, package ID **com.aura.realityauthentication** (see `capacitor.config.ts`).
- The Android app talks to the same Lovable Cloud backend, so an internet connection is required for sign-in, uploads, and history.

## Project Notes

- This project was built with [Lovable](https://lovable.dev). It can be connected to GitHub for two-way sync from the Lovable editor.
- No secret keys are stored in the frontend code; all credentials are read from environment variables.

## Credits

AURA Project Team — Pravin Kumar S, Subanesh B, Kishore Kumar V
