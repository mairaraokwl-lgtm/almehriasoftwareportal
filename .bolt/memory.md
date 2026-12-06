# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: academy info site + tool portal. Deployed on GitHub Pages.
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. "Admission Open" badge.
- Tabs: Academy Courses, **TeachStudio** (lecture-sharing: getDisplayMedia + canvas fallback, MediaRecorder webm, recordings modal, Web Share API, students panel, live chat, news ticker, draggable overlays, join-link copy, shortcuts 1=start rec / 2=stop rec; all UI text Urdu, inline in standalone file), **PC Doctor** (problem → official download links + WhatsApp help), **Mosam** (weather), Software Portal (browsers, office, drivers, antivirus), Admin Panel.
- **Self-download button**: Admin Panel button downloads full standalone site as `index.html` (TeachStudio included inline — no separate teachstudio.html needed for deploy). User's preferred deploy method: download via Admin Panel → upload to GitHub Pages.
- News ticker: red band, blinking "BREAKING" badge, scrolling Urdu headlines, pauses on hover.
- User communicates in Roman Urdu; respond in Roman Urdu.

## Brand personality & voice

- Local academy identity: welcoming, trustworthy, admission-driven; polished, news-channel flair for ticker.

## Visual design & UX direction

- Very large header title, contact card in header, phone/address in footer, SEO title + meta description.
- Language switcher: **English / اردو / Roman Urdu**; lightweight i18n file; Urdu in Nastaliq.
- Ticker: red surkh band, animated BREAKING badge, marquee, hover-pause.
- TeachStudio: dark studio palette (slate/studio-950 cards, rose rec/stop, emerald actions), rounded-xl cards, small bold buttons, toasts, REC timer badge.
- Tailwind CSS; lucide-react icons; `@/` alias to `src/`.

## Decisions, constraints & rationale

- **White-screen root cause (resolved)**: GitHub Pages root `index.html` was the React dev entry (`/src/main.tsx`) which doesn't exist on Pages → blank page. Fix: root `index.html` now contains the full standalone site itself (self-opening fallback), so both deploy paths work — direct upload of downloaded file, or GitHub Actions push.
- **Standalone file is source of truth** for feature updates; React version kept in parallel as legacy (workflows + `VITE_BASE` fallback remain).
- Admin Panel: per-tab show/hide (Academy, Mosam, PC Doctor, TeachStudio, Software Portal, Admin Panel), software-section show/hide, download-button show/hide.
- Settings persistence caveat (told to user): toggles, logo, ticker, password saved per-browser via localStorage; downloaded file opens with defaults on new browsers.
- Admin Panel password default **7890**, changeable/resettable via localStorage.
- PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components include OcrStudio, VideoGenerator, AI Website Builder (`srcDoc` iframe), AcademyCourses, TeachStudio, AdminPanel.
- Pages Source must be set to **"GitHub Actions"**; after prior deploys, "Re-run all jobs" needed for the fixed version to go live.

## Open questions & assumptions

- User has not yet confirmed successful Pages deploy after fix (download-and-upload path or re-run of Actions).
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only. Possible future: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich Academy tab.
- PC Doctor link database hardcoded; may need expansion or admin-managed entries.
- Ticker headlines hardcoded; may later become admin-editable.