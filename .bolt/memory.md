# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: computer academy info site + tool portal (existing tools retained).
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: link + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- Target audience: local academy students/visitors; user deploys on GitHub Pages.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. Includes "Admission Open" badge.
- **TeachStudio tab**: standalone lecture-sharing tool (screen share via getDisplayMedia with canvas fallback, MediaRecorder webm recording with timer + recordings modal, share via Web Share API, students panel, live chat, news ticker, draggable overlays, join-link copy, keyboard shortcuts 1=start rec / 2=stop rec). All UI text in Urdu.
- User communicates in Roman Urdu; respond in Roman Urdu.

## Brand personality & voice

- Local academy identity: welcoming, trustworthy, admission-driven; polished and professional, not minimal demo.

## Visual design & UX direction

- Very large header title (academy name, oversized font), contact card in header, phone/address in footer, browser tab title + meta description for SEO.
- Language switcher in header: **English / اردو / Roman Urdu**; i18n via translation file; Urdu renders in Nastaliq font.
- "Academy Courses" is the first tab; tab/category navigation driven by categories array + tool type union in App.tsx.
- TeachStudio UI: dark "studio" palette (slate/studio-950 cards, rose for rec/stop, emerald for actions), rounded-xl cards, small bold buttons, toast notifications, REC timer badge.
- Tailwind CSS; lucide-react icons; `@/` alias to `src/`.

## Decisions, constraints & rationale

- **i18n**: lightweight translation file with three locales rather than an i18n library (no extra packages).
- **WhatsApp admission flow**: each course CTA prefills a WhatsApp message to the instructor's number.
- **Deployment**: GitHub Actions workflow `.github/workflows/deploy.yml` created — user must set repo Pages source to "GitHub Actions"; `vite.config` supports base path via `VITE_BASE` env as fallback (manual `VITE_BASE=/<repo>/ npm run build` + gh-pages). Repo name still unknown (guide assumed `al-mehria-academy`).
- **Admin Panel tab**: password-protected (default **7890**, changeable/resettable via localStorage); per-tab show/hide visibility toggles; background changer (8 solid colors + 2/4/8/16/32-color gradients); settings persisted in browser.
- Prior decisions retained: AI Website Builder iframe uses React-controlled `srcDoc`; PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed packages: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components include OcrStudio, VideoGenerator, AI Website Builder, AcademyCourses, TeachStudio, Admin Panel.

## Open questions & assumptions

- User may still want a **single-file standalone index.html** (no build) — offered but awaiting confirmation; GitHub Actions approach recommended.
- Repo name unknown; Pages source not yet confirmed as set to GitHub Actions.
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only. Possible future PDF features: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich the Academy tab.