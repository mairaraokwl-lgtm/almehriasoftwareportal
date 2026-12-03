# Project memory

## Product intent & audience

- Web app rebranded as **AL-MEHRIA Computer Academy** (Makhdumpur Pahoran) — dual purpose: computer academy info site + tool portal (existing tools retained).
- Academy contact: Instructor **M Kashif Ismail**, phone **0302 7822058** (tel: link + WhatsApp deep link), address: Purana Lari Adda, Meezan Bank wali Gali, Makhdumpur Pahoran.
- Target audience: local academy students/visitors; user plans to deploy on GitHub Pages.
- 8 academy courses with expandable topics + per-course WhatsApp admission message: Basic Computer, Graphic Designing, Urdu Typing & InPage, MS Office, Web Development, Video Editing, Hardware & Repairing, Freelancing. Includes "Admission Open" badge and admission info.
- User communicates in Roman Urdu; respond in Roman Urdu.

## Brand personality & voice

- Local academy identity: welcoming, trustworthy, admission-driven; polished and professional, not minimal demo.

## Visual design & UX direction

- Very large header title (academy name, oversized font), contact card in header, phone/address in footer, browser tab title + meta description updated for SEO.
- Language switcher in header: **English / اردو / Roman Urdu**; i18n via translation file; Urdu renders in Nastaliq font (CSS added).
- "Academy Courses" is the first tab; tab/category navigation driven by categories array + tool type union in App.tsx.
- Tailwind CSS; lucide-react icons; `@/` alias to `src/`.

## Decisions, constraints & rationale

- **i18n approach**: lightweight translation file with three locales rather than an i18n library (no extra packages).
- **WhatsApp admission flow**: each course's CTA prefills a WhatsApp message to the instructor's number.
- **GitHub Pages readiness**: `vite.config` supports base path via `VITE_BASE` env; deploy via `VITE_BASE=/<repo>/ npm run build` then publish `dist` (e.g. `npx gh-pages -d dist`); GitHub Actions workflow offered but not yet created.
- Prior decisions retained: AI Website Builder iframe uses React-controlled `srcDoc`; PDF Editor uses pdfjs-dist (excluded from optimizeDeps) + pdf-lib; installed packages: `pdfjs-dist`, `pdf-lib`, `react-pdf`; components: OcrStudio, VideoGenerator, AI Website Builder, AcademyCourses.

## Open questions & assumptions

- GitHub Actions auto-deploy workflow offered — awaiting user confirmation; repo name unknown (guide assumed `al-mehria-academy`).
- PDF editor font support limited to base PDF fonts; watermark removal is visual cover-over only.
- Possible future PDF features: merge/split, rotate, delete pages.
- Academy info (fees, timings, photos) not yet provided — could enrich the Academy tab.