import { useMemo, useState } from "react";
import {
  Newspaper, Search, Globe, ExternalLink, TrendingUp,
  Building2, Cpu, Briefcase, Languages, RefreshCw,
} from "lucide-react";
import { useToast } from "./Toast";

type NewsSource = {
  name: string;
  desc: string;
  url: string;
  language: "english" | "urdu" | "hindi" | "arabic" | "chinese" | "multi";
  category: "general" | "it" | "business" | "tech" | "newspaper";
  country: string;
  isFree: boolean;
};

const newsSources: NewsSource[] = [
  // IT & Tech News
  { name: "TechCrunch", desc: "IT & startup news", url: "https://techcrunch.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "The Verge", desc: "Technology & science news", url: "https://www.theverge.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "Ars Technica", desc: "In-depth tech reporting", url: "https://arstechnica.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "Wired", desc: "Tech, science & culture", url: "https://www.wired.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "Hacker News", desc: "Developer & startup community", url: "https://news.ycombinator.com/", language: "english", category: "it", country: "Global", isFree: true },
  { name: "MIT Technology Review", desc: "Advanced tech analysis", url: "https://www.technologyreview.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "CNET", desc: "Tech reviews & news", url: "https://www.cnet.com/", language: "english", category: "it", country: "USA", isFree: true },
  { name: "ZDNet", desc: "Enterprise IT news", url: "https://www.zdnet.com/", language: "english", category: "it", country: "Global", isFree: true },
  { name: "TechRadar", desc: "Tech buying guides & news", url: "https://www.techradar.com/", language: "english", category: "it", country: "UK", isFree: true },
  { name: "IT Pro", desc: "IT professional news", url: "https://www.itpro.com/", language: "english", category: "it", country: "UK", isFree: true },

  // Business News
  { name: "Bloomberg", desc: "Global business & finance", url: "https://www.bloomberg.com/", language: "english", category: "business", country: "USA", isFree: true },
  { name: "Forbes", desc: "Business & entrepreneurship", url: "https://www.forbes.com/", language: "english", category: "business", country: "USA", isFree: true },
  { name: "Business Insider", desc: "Business & tech analysis", url: "https://www.businessinsider.com/", language: "english", category: "business", country: "USA", isFree: true },
  { name: "CNBC", desc: "Markets & business news", url: "https://www.cnbc.com/", language: "english", category: "business", country: "USA", isFree: true },
  { name: "Financial Times", desc: "Global financial news", url: "https://www.ft.com/", language: "english", category: "business", country: "UK", isFree: false },
  { name: "Reuters Business", desc: "Reuters business section", url: "https://www.reuters.com/business/", language: "english", category: "business", country: "Global", isFree: true },
  { name: "Wall Street Journal", desc: "US business & finance", url: "https://www.wsj.com/", language: "english", category: "business", country: "USA", isFree: false },
  { name: "The Economist", desc: "Global economics & politics", url: "https://www.economist.com/", language: "english", category: "business", country: "UK", isFree: false },
  { name: "Inc.com", desc: "Small business & startups", url: "https://www.inc.com/", language: "english", category: "business", country: "USA", isFree: true },
  { name: "Entrepreneur", desc: "Business growth & leadership", url: "https://www.entrepreneur.com/", language: "english", category: "business", country: "USA", isFree: true },

  // Urdu News
  { name: "BBC Urdu", desc: "BBC Urdu news — global", url: "https://www.bbc.com/urdu", language: "urdu", category: "general", country: "Global", isFree: true },
  { name: "Dawn News Urdu", desc: "Pakistan's leading English+Urdu", url: "https://www.dawn.com/urdu", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Jang News", desc: "Urdu newspaper — Pakistan", url: "https://jang.com.pk/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Express News Urdu", desc: "Urdu news & newspaper", url: "https://www.express.pk/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Dunya News", desc: "Urdu news channel", url: "https://dunyanews.tv/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Geo News Urdu", desc: "Geo TV Urdu news", url: "https://urdu.geo.tv/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "ARY News Urdu", desc: "ARY Urdu news", url: "https://urdu.arynews.tv/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Nawa-e-Waqt", desc: "Urdu newspaper", url: "https://www.nawaiwaqt.com.pk/", language: "urdu", category: "newspaper", country: "Pakistan", isFree: true },

  // Hindi News
  { name: "BBC Hindi", desc: "BBC Hindi news", url: "https://www.bbc.com/hindi", language: "hindi", category: "general", country: "Global", isFree: true },
  { name: "Dainik Bhaskar", desc: "Hindi newspaper — India's largest", url: "https://www.bhaskar.com/", language: "hindi", category: "newspaper", country: "India", isFree: true },
  { name: "Aaj Tak", desc: "Hindi news channel", url: "https://www.aajtak.in/", language: "hindi", category: "newspaper", country: "India", isFree: true },
  { name: "NDTV Hindi", desc: "NDTV Hindi news", url: "https://khabar.ndtv.com/", language: "hindi", category: "newspaper", country: "India", isFree: true },
  { name: "ABP News Hindi", desc: "ABP Hindi news", url: "https://hindi.abplive.com/", language: "hindi", category: "newspaper", country: "India", isFree: true },

  // Arabic News
  { name: "Al Jazeera Arabic", desc: "Arabic news — global", url: "https://www.aljazeera.net/", language: "arabic", category: "general", country: "Qatar", isFree: true },
  { name: "BBC Arabic", desc: "BBC Arabic news", url: "https://www.bbc.com/arabic", language: "arabic", category: "general", country: "Global", isFree: true },
  { name: "Sky News Arabia", desc: "Arabic news channel", url: "https://www.skynewsarabia.com/", language: "arabic", category: "newspaper", country: "UAE", isFree: true },

  // Chinese News
  { name: "Xinhua News", desc: "China's official news agency", url: "https://www.xinhuanet.com/english/", language: "chinese", category: "general", country: "China", isFree: true },
  { name: "South China Morning Post", desc: "Hong Kong English+Chinese", url: "https://www.scmp.com/", language: "multi", category: "business", country: "China", isFree: true },

  // English General
  { name: "BBC News", desc: "Global English news", url: "https://www.bbc.com/news", language: "english", category: "general", country: "UK", isFree: true },
  { name: "CNN", desc: "US & world news", url: "https://www.cnn.com/", language: "english", category: "general", country: "USA", isFree: true },
  { name: "Reuters", desc: "Wire service — global", url: "https://www.reuters.com/", language: "english", category: "general", country: "Global", isFree: true },
  { name: "Associated Press", desc: "AP news wire", url: "https://apnews.com/", language: "english", category: "general", country: "USA", isFree: true },
  { name: "The Guardian", desc: "UK & world news", url: "https://www.theguardian.com/", language: "english", category: "general", country: "UK", isFree: true },
  { name: "Al Jazeera English", desc: "Global perspective news", url: "https://www.aljazeera.com/", language: "english", category: "general", country: "Qatar", isFree: true },
  { name: "Dawn News English", desc: "Pakistan English newspaper", url: "https://www.dawn.com/", language: "english", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "The News International", desc: "Pakistan English newspaper", url: "https://www.thenews.com.pk/", language: "english", category: "newspaper", country: "Pakistan", isFree: true },
  { name: "Times of India", desc: "India's largest English daily", url: "https://timesofindia.indiatimes.com/", language: "english", category: "newspaper", country: "India", isFree: true },
  { name: "The Hindu", desc: "India English newspaper", url: "https://www.thehindu.com/", language: "english", category: "newspaper", country: "India", isFree: true },
];

const langFlags: Record<string, string> = {
  english: "🇬🇧",
  urdu: "🇵🇰",
  hindi: "🇮🇳",
  arabic: "🇸🇦",
  chinese: "🇨🇳",
  multi: "🌍",
};

const categoryMeta: Record<string, { label: string; icon: typeof Newspaper; color: string }> = {
  all: { label: "All News", icon: Newspaper, color: "from-sky-500 to-indigo-500" },
  it: { label: "IT & Tech", icon: Cpu, color: "from-emerald-500 to-teal-500" },
  business: { label: "Business", icon: Briefcase, color: "from-amber-500 to-orange-500" },
  general: { label: "General News", icon: Globe, color: "from-sky-500 to-blue-600" },
  newspaper: { label: "Newspapers", icon: Newspaper, color: "from-rose-500 to-pink-500" },
  tech: { label: "Technology", icon: Cpu, color: "from-violet-500 to-purple-500" },
};

export function OnlineNews() {
  const { notify } = useToast();
  const [activeCat, setActiveCat] = useState<string>("all");
  const [activeLang, setActiveLang] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let list = newsSources;
    if (activeCat !== "all") list = list.filter((s) => s.category === activeCat);
    if (activeLang !== "all") list = list.filter((s) => s.language === activeLang);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((s) => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.country.toLowerCase().includes(q));
    return list;
  }, [activeCat, activeLang, query]);

  const openSource = (s: NewsSource) => {
    window.open(s.url, "_blank", "noopener,noreferrer");
    notify(`${s.name} opening`, "success");
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg">
            <Newspaper className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Online News Portal</h3>
            <p className="text-sm text-slate-400">IT · Business · Newspapers — English, Urdu, Hindi, Arabic, Chinese</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news sources... 'BBC', 'tech', 'business', 'Urdu'"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400/50"
          />
        </div>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(categoryMeta).map(([key, meta]) => {
          const Icon = meta.icon;
          return (
            <button
              key={key}
              onClick={() => setActiveCat(key)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                activeCat === key ? `bg-gradient-to-r ${meta.color} text-white` : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" /> {meta.label}
            </button>
          );
        })}
      </div>

      {/* Language filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1 text-xs text-slate-400">
          <Languages className="h-3.5 w-3.5" /> Language:
        </span>
        {["all", "english", "urdu", "hindi", "arabic", "chinese"].map((lang) => (
          <button
            key={lang}
            onClick={() => setActiveLang(lang)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all capitalize ${
              activeLang === lang ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            {lang === "all" ? "All" : `${langFlags[lang]} ${lang}`}
          </button>
        ))}
      </div>

      {/* News sources grid */}
      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-slate-400">No news sources found. Try another search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((s, i) => {
            const meta = categoryMeta[s.category] ?? categoryMeta.general;
            const Icon = meta.icon;
            return (
              <button
                key={i}
                onClick={() => openSource(s)}
                className="group glass flex flex-col rounded-2xl border border-white/10 p-4 text-left transition-all hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.07] animate-fade-up"
                style={{ animationDelay: `${Math.min(i * 25, 300)}ms` }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${meta.color} shadow`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg">{langFlags[s.language]}</span>
                </div>
                <h4 className="text-sm font-bold text-white">{s.name}</h4>
                <p className="mt-0.5 text-xs text-slate-400">{s.desc}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {s.country}</span>
                  {s.isFree ? (
                    <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-300">FREE</span>
                  ) : (
                    <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 font-bold text-amber-300">PAID</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
