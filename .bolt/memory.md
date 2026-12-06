# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: academy info site + tool portal.
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- Target audience: local academy students/visitors; deployed on GitHub Pages.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. "Admission Open" badge.
- **TeachStudio tab**: standalone lecture-sharing tool (screen share via getDisplayMedia with canvas fallback, MediaRecorder webm recording with timer + recordings modal, Web Share API, students panel, live chat, news ticker, draggable overlays, join-link copy, shortcuts 1=start rec / 2=stop rec). All UI text in Urdu. Now embedded fully in the standalone single file — no separate iframe file needed.
- **PC Doctor tab**: user types computer name or problem (HP drivers, WiFi, Windows update, printer, sound, virus, blue screen) → returns official update/download links; unmatched problems get general fix tools + WhatsApp help option.
- **Weather feature** exists (Mosam tab).
- **News ticker**: breaking-news style Urdu ticker at top — red band with blinking "BREAKING" badge, scrolling Urdu headlines, pauses on hover.
- **Self-download button**: downloads the full standalone site as `index.html` with everything included, ready for direct GitHub Pages upload. Sync script copies the standalone file into the React build so the button always serves the latest version.
- **Latest (per user request)**: all sections must run from the single index.html in any browser; Admin Panel now controls show/hide for every tab AND the download button itself; a download button also lives inside the Admin Panel ("Abhi index.html Download Karein").
- User communicates in Roman Urdu; respond in Roman Urdu.

## Brand personality & voice

- Local academy identity: welcoming, trustworthy, admission-driven; polished and professional, news-channel-style flair for the ticker.

## Visual design & UX direction

- Very large header title (academy name), contact card in header, phone/address in footer, SEO title + meta description.
- Language switcher in header: **English / اردو / Roman Urdu**; i18n via translation file; Urdu in Nastaliq font.
- "Academy Courses" first tab; tab navigation via categories array + tool type union in App.tsx.
- Ticker style: red surkh band, animated "BREAKING" badge, marquee scroll, hover-to-pause.
- TeachStudio UI: dark "studio" palette (slate/studio-950 cards, rose for rec/stop, emerald for actions), rounded-xl cards, small bold buttons, toasts, REC timer badge.
- Tailwind CSS; lucide-react icons; `@/` alias to `src/`.

## Decisions, constraints & rationale

- **Deployment — resolved**: primary path is the **single-file standalone `index.html`** (no build) — self-downloadable. Deploy via **Deploy from a branch** (main). React version retains `.github/workflows/deploy.yml` + `VITE_BASE` fallback as alternative.
- **Two parallel versions maintained**: React project (src/) and standalone single-file HTML; feature updates must land in both. Build-time sync script copies standalone/index.html into the React build.
- **Admin Panel controls (latest)**: per-tab show/hide (Academy, Mosam, PC Doctor, TeachStudio, Software Portal, Admin Panel) in both versions; software-section show/hide; **new: download-button show/hide control**; download button also added inside Admin Panel itself.
- **Settings persistence caveat (told to user)**: visibility toggles, logo, ticker, password are saved per-browser (localStorage); downloaded file opens with default settings on new browsers.
- **i18n**: lightweight translation file, three locales, no i18n library (no extra packages).
- **WhatsApp admission flow**: each course CTA prefills a WhatsApp message to the instructor's number.
- Admin Panel password default **7890**, changeable/resettable via localStorage.
- Standalone includes Software Portal (browsers, office, drivers, antivirus) alongside Academy Courses, Weather, PC Doctor, TeachStudio (now inline), Admin Panel.
- PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed packages: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components include OcrStudio, VideoGenerator, AI Website Builder (React-controlled `srcDoc` iframe), AcademyCourses, TeachStudio, AdminPanel.

## Open questions & assumptions

- Repo name unknown; Pages source not yet confirmed as set (branch deploy instructions given).
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only. Possible future PDF features: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich the Academy tab.
- PC Doctor link database is hardcoded; may need periodic expansion or future admin-managed entries.
- Ticker headlines are hardcoded; user may later want admin-editable/news-manageable headlines.