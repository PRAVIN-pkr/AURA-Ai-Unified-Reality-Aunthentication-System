# AURA — AI Unified Reality Authentication System

**Live Demo:** [aura-reality-authentication.vercel.app](https://aura-reality-authentication.vercel.app/)

AURA (AI Unified Reality Authentication System) is a full-stack web and mobile application designed to verify digital content authenticity, detect AI-generated media, and provide structured analysis reports with user authentication and history tracking.

## ✨ Key Features
- **Multi-Module Reality Analysis:** Dedicated analysis workflows for inspecting media and generating confidence/authenticity reports.
- **User Authentication & Profiles:** Secure email/password authentication, verification, password reset, and user profile management powered by Supabase.
- **Analysis History & Dashboard:** Track past analyses, revisit detailed reports, and manage results from a unified dashboard.
- **Cross-Platform Ready:** Built as a responsive web app with Capacitor support for Android builds.

## 🛠️ Tech Stack
- **Frontend:** React, TypeScript, Vite, TanStack Router, Tailwind CSS, shadcn/ui
- **Backend & Auth:** Supabase
- **Mobile:** Capacitor (Android)

## 🚀 Run Locally

### 1. Clone & Install
```bash
git clone https://github.com/PRAVIN-pkr/aura-truth-guard.git
cd aura-truth-guard
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
```bash
cp .env.example .env
```

### 3. Start Development Server
```bash
npm run dev
```

## 📦 Build for Production
```bash
npm run build
```

## 🌐 Deployment
Hosted on **Vercel** at [aura-reality-authentication.vercel.app](https://aura-reality-authentication.vercel.app/).
