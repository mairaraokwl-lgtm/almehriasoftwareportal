# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: academy info site + tool portal.
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- Target audience: local academy students/visitors; deployed on GitHub Pages.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. "Admission Open" badge.
- **TeachStudio tab**: standalone lecture-sharing tool (screen share via getDisplayMedia with canvas fallback, MediaRecorder webm recording with timer + recordings modal, Web Share API, students panel, live chat, news ticker, draggable overlays, join-link copy, shortcuts 1=start rec / 2=stop rec). All UI text in Urdu. Lives in `public/teachstudio.html`; standalone version opens it via iframe — both files must be uploaded together.
- **PC Doctor tab**: user types computer name or problem (e.g. HP drivers, WiFi, Windows update, printer, sound, virus, blue screen) → returns official update/download links; unmatched problems get general fix tools + WhatsApp help option.
- **Weather feature** exists (Mosam tab, per user).
- **News ticker** (new): breaking-news style Urdu ticker at very top of site — red band with blinking "BREAKING" badge, scrolling Urdu headlines (admission, courses, PC Doctor, TeachStudio, weather, contact number), pauses on hover. Added to both React and standalone versions.
- **Self-download button** (new): below ticker — "Poori website download karein (index.html)" — downloads the full standalone site as `index.html` with everything included (courses, weather, PC Doctor, software portal, admin panel, logo/background settings) ready for direct GitHub Pages upload. In React version, a sync script copies the standalone file into the build on every build so the button always serves the latest version.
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

- **Deployment — resolved**: primary path is the **single-file standalone `index.html`** (no build) — now self-downloadable via the new button. Deploy via **Deploy from a branch** (main). React version retains `.github/workflows/deploy.yml` + `VITE_BASE` fallback as alternative.
- **Two parallel versions maintained**: React project (src/) and standalone single-file HTML; feature updates must land in both. A **build-time sync script** copies standalone/index.html into the React build so the download button stays current.
- **i18n**: lightweight translation file, three locales, no i18n library (no extra packages).
- **WhatsApp admission flow**: each course CTA prefills a WhatsApp message to the instructor's number.
- **Admin Panel tab**: password-protected (default **7890**, changeable/resettable via localStorage); per-tab show/hide toggles; software-section show/hide in standalone; background changer (8 solid + 2/4/8/16/32-color gradients); settings persisted in browser.
- Standalone includes Software Portal (browsers, office, drivers, antivirus) alongside Academy Courses, Weather, PC Doctor, TeachStudio (iframe), Admin Panel.
- PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed packages: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components include OcrStudio, VideoGenerator, AI Website Builder (React-controlled `srcDoc` iframe), AcademyCourses, TeachStudio, Admin Panel.

## Open questions & assumptions

- Repo name unknown; Pages source not yet confirmed as set (branch deploy instructions given).
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only. Possible future PDF features: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich the Academy tab.
- PC Doctor link database is hardcoded; may need periodic expansion or future admin-managed entries.
- Ticker headlines are hardcoded; user may later want admin-editable/news-manageable headlines.