import { useEffect, useMemo, useState } from "react";
import { Search, Zap, X, ShieldAlert, Github, Heart, Phone, MapPin, User, MessageCircle, Languages, GraduationCap, Download, Radio } from "lucide-react";
import { ACADEMY, WHATSAPP_URL } from "@/data/academy";
import { translations, LANGUAGES, type Lang } from "@/data/i18n";
import { categories, type SoftwareItem, type CategoryDef } from "@/data/categories";
import { ToastProvider, useToast } from "@/components/Toast";
import { SoftwareGroupView } from "@/components/SoftwareGroupView";
import { CrashFixer } from "@/components/CrashFixer";
import { VirusScanner } from "@/components/VirusScanner";
import { ActivatorPanel } from "@/components/ActivatorPanel";
import { PortableCreator } from "@/components/PortableCreator";
import { AntiCrashPanel } from "@/components/AntiCrashPanel";
import { OcrStudio } from "@/components/OcrStudio";
import { ImageStudio } from "@/components/ImageStudio";
import { AiWebsiteBuilder } from "@/components/AiWebsiteBuilder";
import { PdfEditor } from "@/components/PdfEditor";
import { VideoGenerator } from "@/components/VideoGenerator";
import { WindowsCommands } from "@/components/WindowsCommands";
import { TradingCourses } from "@/components/TradingCourses";
import { NewsTicker } from "@/components/NewsTicker";
import { MoviesPortal } from "@/components/MoviesPortal";
import { OnlineNews } from "@/components/OnlineNews";
import { Weather } from "@/components/Weather";
import { JobPortal } from "@/components/JobPortal";
import { LanguageStudio } from "@/components/LanguageStudio";
import { AcademyCourses } from "@/components/AcademyCourses";
import { TeachStudio } from "@/components/TeachStudio";
import { AdminPanel, loadAdmin, applyLogoFavicon, backgroundCss, type AdminSettings } from "@/components/AdminPanel";
import { fetch92News } from "@/lib/news92";

function AppInner() {
  const { notify } = useToast();
  const [activeId, setActiveId] = useState(categories[0].id);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [admin, setAdmin] = useState<AdminSettings>(() => loadAdmin());
  const [newsHeadlines, setNewsHeadlines] = useState<string[]>([]);
  const t = translations[lang];

  useEffect(() => {
    let alive = true;
    const load = () => {
      fetch92News().then((h) => { if (alive && h.length) setNewsHeadlines(h); });
    };
    load();
    const iv = setInterval(load, 5 * 60 * 1000);
    return () => { alive = false; clearInterval(iv); };
  }, []);

  useEffect(() => {
    const refresh = () => setAdmin(loadAdmin());
    window.addEventListener("almehria-admin-changed", refresh);
    return () => window.removeEventListener("almehria-admin-changed", refresh);
  }, []);

  useEffect(() => {
    applyLogoFavicon(admin.logo);
  }, [admin.logo]);

  useEffect(() => {
    if (!admin.hiddenTabs.includes(activeId)) return;
    const firstVisible = categories.find((c) => !admin.hiddenTabs.includes(c.id));
    if (firstVisible) setActiveId(firstVisible.id);
  }, [admin.hiddenTabs, activeId]);

  const visibleCategories = useMemo(
    () => categories.filter((c) => !admin.hiddenTabs.includes(c.id)),
    [admin.hiddenTabs]
  );

  const active = visibleCategories.find((c) => c.id === activeId) ?? visibleCategories[0];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const results: { cat: CategoryDef; items: SoftwareItem[] }[] = [];
    for (const cat of visibleCategories) {
      const matches: SoftwareItem[] = [];
      for (const g of cat.groups) {
        for (const item of g.items) {
          if (item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || cat.label.toLowerCase().includes(q)) {
            matches.push(item);
          }
        }
      }
      if (matches.length) results.push({ cat, items: matches });
    }
    return results;
  }, [query, visibleCategories]);

  const handleAction = (item: SoftwareItem) => {
    window.open(item.url, "_blank", "noopener,noreferrer");
    notify(
      `${item.name} — opening official ${item.kind === "open" ? "page" : "download"} page`,
      "success"
    );
  };

  const totalSoftware = useMemo(
    () => visibleCategories.reduce((sum, c) => sum + c.groups.reduce((s, g) => s + g.items.length, 0), 0),
    [visibleCategories]
  );

  const downloadSite = () => {
    const a = document.createElement("a");
    a.href = "full-site.html";
    a.download = "index.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    notify("Poori website index.html ke naam se download ho rahi hai — GitHub Pages par seedha upload kar lein", "success");
  };

  const headlines = newsHeadlines;

  const tickerItems = (n: number) => Array.from({ length: n }, (_, i) => headlines.map((h, j) => ({ h, k: `${i}-${j}` }))).flat();
  const renderTickerBar = () => {
    if (admin.tickerEnabled === false) return null;
    const speed = admin.tickerSpeed ?? 40;
    const size = admin.tickerSize ?? 14;
    const count = admin.tickerCount ?? 1;
    const bar = (k: string) => (
      <div key={k} className="relative z-30 flex items-stretch overflow-hidden bg-gradient-to-r from-rose-600 via-red-600 to-rose-600 text-white">
        <span className="flex shrink-0 items-center gap-1.5 bg-black/30 px-3 py-1.5 text-xs font-black uppercase tracking-wider sm:px-4">
          <Radio className="h-3.5 w-3.5 animate-pulse" /> Breaking
        </span>
        <div className="relative flex-1 overflow-hidden py-1.5">
          <span
            className="ticker-track urdu-font font-semibold"
            style={{ fontSize: size, animationDuration: `${speed}s` }}
          >
            {(headlines.length ? headlines : ["92 News se khabrein load ho rahi hain…"]).join("  ●  ")}
          </span>
        </div>
      </div>
    );
    return Array.from({ length: count }, (_, i) => bar(`t-${i}`));
  };
  const tickerBlock = renderTickerBar();
  const tickerTop = (admin.tickerPosition ?? "top") === "top";

  const renderTools = () => {
    // Tool-based categories render custom interactive tools
    if (active.tool === "ocr") return <OcrStudio />;
    if (active.tool === "image-studio") return <ImageStudio />;
    if (active.tool === "ai-builder") return <AiWebsiteBuilder />;
    if (active.tool === "pdf-editor") return <PdfEditor />;
    if (active.tool === "video-generator") return <VideoGenerator />;

    switch (active.id) {
      case "movies":
        return <MoviesPortal />;
      case "online-news":
        return <OnlineNews />;
      case "weather":
        return <Weather />;
      case "job-portal":
        return <JobPortal />;
      case "language-studio":
        return <LanguageStudio />;
      case "academy":
        return <AcademyCourses />;
      case "teach-studio":
        return <TeachStudio />;
      case "admin-panel":
        return <AdminPanel />;
      case "win-commands":
        return <WindowsCommands />;
      case "trading-courses":
        return <TradingCourses />;
      case "news-ticker":
        return <NewsTicker />;
      case "crashfixer":
        return <CrashFixer />;
      case "viruscleaner":
        return (
          <div className="space-y-6">
            <VirusScanner />
            {active.groups.map((g) => (
              <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
            ))}
          </div>
        );
      case "activator":
        return (
          <div className="space-y-6">
            <ActivatorPanel />
            {active.groups.map((g) => (
              <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
            ))}
          </div>
        );
      case "portable":
        return (
          <div className="space-y-6">
            <PortableCreator />
            {active.groups.map((g) => (
              <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
            ))}
          </div>
        );
      case "anticrash":
        return (
          <div className="space-y-6">
            <AntiCrashPanel />
            {active.groups.map((g) => (
              <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
            ))}
          </div>
        );
      case "darkweb":
        return (
          <div className="space-y-6">
            <div className="glass rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <p className="text-sm text-amber-100">
                  <span className="font-bold">Warning:</span> Use these tools only for legal, privacy-respecting purposes. Many are intended for researchers and users in censored regions.
                </p>
              </div>
            </div>
            {active.groups.map((g) => (
              <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
            ))}
          </div>
        );
      default:
        return active.groups.map((g) => (
          <SoftwareGroupView key={g.title} group={g} onAction={handleAction} />
        ));
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {tickerTop && tickerBlock}

      {admin.downloadEnabled !== false && (
        <div className="relative z-30 flex justify-center pt-4">
          <button
            onClick={downloadSite}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-2 text-xs font-bold text-emerald-200 shadow-lg shadow-emerald-500/10 transition hover:bg-emerald-500/30 hover:text-white"
          >
            <Download className="h-4 w-4" />
            Poori website download karein (index.html) — GitHub Pages par deploy karein
          </button>
        </div>
      )}

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: backgroundCss(admin.background) }} />
        <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-sky-600/20 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-violet-600/15 blur-[130px] animate-float-slow-2" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-emerald-600/10 blur-[120px] animate-float-slow" />
      </div>

      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6">
          <div className="glass-strong rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex flex-col items-center text-center">
              {/* Language switcher */}
              <div className="mb-5 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                <Languages className="ml-2 h-3.5 w-3.5 text-slate-400" />
                {LANGUAGES.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLang(l.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      lang === l.id ? "bg-sky-500/30 text-white ring-1 ring-sky-400/40" : "text-slate-400 hover:text-white"
                    } ${l.id === "ur" ? "urdu-font" : ""}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              {admin.logo && (
                <img src={admin.logo} alt="Academy logo" className="mb-4 h-24 w-24 rounded-3xl object-contain ring-1 ring-white/10 sm:h-28 sm:w-28" />
              )}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
                <Zap className="h-3.5 w-3.5 text-sky-400" />
                {t.badge}
              </div>
              <h1 className="bg-gradient-to-r from-amber-300 via-rose-400 to-sky-400 bg-clip-text text-6xl font-black leading-[1.05] tracking-tight text-transparent drop-shadow-[0_2px_20px_rgba(251,191,36,0.15)] sm:text-7xl md:text-8xl">
                {t.titleLine1}
              </h1>
              <h2 className={`mt-2 text-3xl font-bold tracking-wide text-white sm:text-4xl md:text-5xl ${lang === "ur" ? "urdu-font" : ""}`}>
                {t.titleLine2}
              </h2>
              <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                {t.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1.5"><span className="font-bold text-white">{visibleCategories.length}</span> {t.categoriesLabel}</span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="flex items-center gap-1.5"><span className="font-bold text-white">{totalSoftware}+</span> {t.softwareTitles}</span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="flex items-center gap-1.5">{t.officialSources}</span>
              </div>

              {/* Contact strip */}
              <div className="mt-6 flex w-full max-w-2xl flex-col items-stretch gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1.5 text-left text-sm text-slate-200 sm:gap-0">
                  <span className="flex items-center gap-2"><User className="h-4 w-4 shrink-0 text-amber-300" /> {t.contactInstructor}: <b className="text-white">{ACADEMY.instructor}</b></span>
                  <span className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-emerald-300" /> <a href={`tel:${ACADEMY.phoneIntl}`} className="font-bold text-white hover:text-emerald-300" dir="ltr">{ACADEMY.phone}</a></span>
                  <span className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" /> {ACADEMY.address}</span>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" /> {t.contactWhatsapp}
                </a>
              </div>

              {/* Search */}
              <div className="relative mt-6 w-full max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-12 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-sky-400/50 focus:bg-white/[0.07]"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search results */}
      {searchResults ? (
        <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              {t.resultsFor} "{query}" <span className="text-slate-500">— {searchResults.reduce((s, r) => s + r.items.length, 0)} {t.found}</span>
            </h2>
            <button onClick={() => setQuery("")} className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-slate-300 hover:bg-white/10">
              Clear
            </button>
          </div>
          {searchResults.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <p className="text-slate-400">{t.noResults}</p>
            </div>
          ) : (
            <div className="space-y-8">
              {searchResults.map(({ cat, items }) => (
                <SoftwareGroupView
                  key={cat.id}
                  group={{ title: cat.label, items }}
                  onAction={handleAction}
                />
              ))}
            </div>
          )}
        </main>
      ) : (
        <>
          {/* Tabs */}
          <nav className="sticky top-0 z-40 border-b border-white/5 bg-[#050816]/80 backdrop-blur-xl">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {visibleCategories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = cat.id === activeId;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveId(cat.id)}
                      className={`group flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-sky-500/20 to-indigo-500/20 text-white ring-1 ring-sky-400/40"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "text-sky-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* Active category */}
          <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6">
            <div className="mb-6 animate-fade-up">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 ring-1 ring-white/10">
                  <active.icon className="h-6 w-6 text-sky-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{active.label}</h2>
                  <p className="text-sm text-slate-400">{active.tagline}</p>
                </div>
              </div>
            </div>
            <div key={active.id} className="animate-fade-up">
              {renderTools()}
            </div>
          </main>
        </>
      )}

      {!tickerTop && tickerBlock}

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#050816]/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-center text-center">
            <h3 className="bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-xl font-bold text-transparent">
              {ACADEMY.name}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{t.footerTagline}</p>
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-300">
              <a href={`tel:${ACADEMY.phoneIntl}`} className="inline-flex items-center gap-1.5 font-semibold hover:text-emerald-300"><Phone className="h-4 w-4 text-emerald-400" /> {ACADEMY.phone}</a>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-rose-400" /> {ACADEMY.address}</span>
            </p>
            <p className="mt-4 max-w-xl text-sm text-slate-400">
              {t.footerNote}
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <Heart className="h-3.5 w-3.5 text-rose-400" />
              {t.madeFor}
              <span className="mx-1">·</span>
              <a href="https://github.com/massgravel/Microsoft-Activation-Scripts" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-slate-300">
                <Github className="h-3.5 w-3.5" /> MAS
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-600">{ACADEMY.name} © {ACADEMY.since} — {t.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}
