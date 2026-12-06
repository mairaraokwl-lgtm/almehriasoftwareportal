# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: academy info site + tool portal.
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- Target audience: local academy students/visitors; deployed on GitHub Pages.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. "Admission Open" badge.
- **TeachStudio tab**: standalone lecture-sharing tool (screen share via getDisplayMedia with canvas fallback, MediaRecorder webm recording, recordings modal, Web Share API, students panel, live chat, news ticker, draggable overlays, join-link copy, shortcuts 1=start rec / 2=stop rec). All UI text in Urdu; now inline in the standalone file.
- **PC Doctor tab**: user types computer name/problem → official update/download links; unmatched problems get general fix tools + WhatsApp help option.
- **Mosam tab**: weather feature.
- **News ticker**: red band, blinking "BREAKING" badge, scrolling Urdu headlines, pauses on hover.
- **Self-download button**: downloads the full standalone site as `index.html`; sync script copies it into the React build.
- Admin Panel controls show/hide for every tab AND the download button; download button also lives inside Admin Panel.
- User communicates in Roman Urdu; respond in Roman Urdu.

## Brand personality & voice

- Local academy identity: welcoming, trustworthy, admission-driven; polished, news-channel flair for ticker.

## Visual design & UX direction

- Very large header title, contact card in header, phone/address in footer, SEO title + meta description.
- Language switcher: **English / اردو / Roman Urdu**; lightweight i18n translation file; Urdu in Nastaliq.
- "Academy Courses" first tab; tab navigation via categories array + tool type union in App.tsx.
- Ticker: red surkh band, animated BREAKING badge, marquee, hover-pause.
- TeachStudio: dark studio palette (slate/studio-950 cards, rose rec/stop, emerald actions), rounded-xl cards, small bold buttons, toasts, REC timer badge.
- Tailwind CSS; lucide-react icons; `@/` alias to `src/`.

## Decisions, constraints & rationale

- **Deployment — resolved**: workflow no longer builds the React app; it deploys the **standalone index.html (+ teachstudio.html) directly** via GitHub Actions, eliminating build failures, base-path issues, and broken features. User must set Settings → Pages → Source: "GitHub Actions" and re-run jobs. Branch-deploy (`Deploy from a branch`) documented earlier as alternative.
- Feature updates should target the standalone file as source of truth; React version kept in parallel (workflows + `VITE_BASE` fallback remain as legacy).
- **Admin Panel controls**: per-tab show/hide (Academy, Mosam, PC Doctor, TeachStudio, Software Portal, Admin Panel); software-section show/hide; download-button show/hide.
- **Settings persistence caveat (told to user)**: toggles, logo, ticker, password save per-browser (localStorage); downloaded file opens with defaults on new browsers.
- **WhatsApp admission flow**: each course CTA prefills a WhatsApp message to instructor's number.
- Admin Panel password default **7890**, changeable/resettable via localStorage.
- Standalone includes Software Portal (browsers, office, drivers, antivirus) alongside Academy Courses, Weather, PC Doctor, TeachStudio, Admin Panel.
- PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components include OcrStudio, VideoGenerator, AI Website Builder (`srcDoc` iframe), AcademyCourses, TeachStudio, AdminPanel.

## Open questions & assumptions

- Pages source not yet confirmed as switched to "GitHub Actions" by user; re-run of workflow pending.
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only. Possible future: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich Academy tab.
- PC Doctor link database hardcoded; may need expansion or admin-managed entries.
- Ticker headlines hardcoded; may later become admin-editable.