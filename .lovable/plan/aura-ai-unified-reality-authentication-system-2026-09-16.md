# AURA — AI Unified Reality Authentication System

A dark, premium forensics platform where signed-in users upload images, video, audio, or documents and get an authenticity score, verdict, findings, and a saved report history.

## What gets built

**Look and feel**
Near-black navy base, electric blue / cyan / violet accents, glass cards, soft glows, scan-line animation on analysis states, green / amber / red verdict colors. Fully responsive, accessible contrast, keyboard-friendly controls, loading / empty / error states everywhere.

**Public pages**
- Home: nav (logo, Home, Detection Tools, How It Works, About, Sign In, Get Started), hero with the specified heading, description, "Start Analysis" and "Explore Detection Tools", plus a generated forensic-scanning visual; 4 feature cards; 3-step How AURA Works; benefits; disclaimer; footer with quick links, Privacy Policy, Contact, and a credits placeholder.
- How It Works, About, Privacy Policy, Contact.
- Detection Tools (public and signed-in): 4 modules with icon, name, description, supported formats, "Analyze Now".

**Accounts**
Real accounts with email + password. Sign In (show/hide password, remember me, forgot password), Create Account (name, email, password, confirm, strength meter), email verification code screen (6 boxes, resend with countdown), Forgot Password, Reset Password. Success and error toasts throughout. Signed-in nav switches to Dashboard, Detection Tools, History, About, Profile, Logout.

**Dashboard**
Welcome with the user's name, subtitle, "Start New Analysis". Four summary cards (total, likely authentic, suspicious, potentially manipulated) computed from real saved analyses. Four quick-access cards. Recent analyses list with file name, module, date, score, verdict, View Report. Three charts: activity over time, file-type distribution, verdict distribution.

**Four analysis workspaces**
Shared upload component: drag-and-drop plus browse, format list, size limit, preview (image / video player / audio player with animated waveform / document preview), the module's explanation text, "Start Analysis", animated scanning progress.

Results per module, all with score meter, verdict badge, confidence, findings cards, "Why this result?" plain-language section, expandable Technical Indicators, recommendation, Download Report, Save to History, Analyze Another File.
- Image: metadata, compression artifacts, visual anomalies, AI-generation signals.
- Video: deepfake probability, suspicious-segment timeline, facial consistency, frame stability, lip-sync, temporal, artifacts.
- Audio: human vs synthetic probability, spectral chart, voice consistency, spectral traits, synthetic speech, waveform anomalies.
- Document: integrity score, metadata findings, highlighted suspicious regions, font irregularities, text alteration, structure, editing inconsistencies.

Scores, verdicts, and findings are generated realistically per upload (seeded from the file) and saved, so history is consistent. Swappable for your Python service later.

**History**
Search by file name; filters for module, verdict, date range; sorting by newest, oldest, highest risk, lowest authenticity. Table on desktop, expandable cards on mobile. Per item: View Report, Download Report, Delete (confirmation modal with the exact wording requested). Empty state with illustration, message, and "Start New Analysis".

**Profile and settings**
Name, email, account status, change password, notification preferences, privacy and data-retention settings, delete all uploads and history, "Clear All History" with confirmation, and the privacy assurance message.

**Disclaimers**
The screening disclaimer appears on the landing page, every result page, and reports.

## Technical notes

- Backend: Lovable Cloud (accounts, database, private file storage).
- `analyses` table with the listed columns; row-level security so each user reads, creates, and deletes only their own rows.
- Private buckets `user-uploads` and `analysis-reports`, with per-user path policies so files stay private.
- A retention field plus documented 30-day deletion design; summary rows can outlive files.
- Analysis calls go through one client module with the exact endpoint shapes requested (`/api/analyze/*`, `/api/analyses`, etc.), currently backed by the simulated scorer so a Flask service can be swapped in without touching UI code.
- Reports download as generated PDF/JSON from the stored analysis record.
- Reusable components: nav, glass card, score meter, verdict badge, upload zone, findings card, scan overlay, charts, confirmation modal.
- Per-page titles and descriptions for sharing and search.

## Open item

Footer credits are a placeholder ("Department / Project credits") until you give me the real text.
