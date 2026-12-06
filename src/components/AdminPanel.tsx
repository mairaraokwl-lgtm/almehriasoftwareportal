import { useEffect, useState } from "react";
import {
  Lock, Eye, EyeOff, ShieldCheck, KeyRound, Palette, Check, RotateCcw, Layers, ImagePlus, Trash2, GraduationCap, Newspaper, Download,
} from "lucide-react";
import { useToast } from "@/components/Toast";

const STORAGE_KEY = "almehria_admin_v1";

export type AdminSettings = {
  password: string;
  hiddenTabs: string[];
  background: string;
  logo?: string;
  tickerEnabled?: boolean;
  tickerSpeed?: number;
  tickerSize?: number;
  tickerPosition?: "top" | "bottom";
  tickerCount?: number;
  downloadEnabled?: boolean;
};

export const DEFAULT_ADMIN: AdminSettings = {
  password: "7890",
  hiddenTabs: [],
  background: "default",
  tickerEnabled: true,
  tickerSpeed: 40,
  tickerSize: 14,
  tickerPosition: "top",
  tickerCount: 1,
  downloadEnabled: true,
};

export function loadAdmin(): AdminSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ADMIN };
    return { ...DEFAULT_ADMIN, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_ADMIN };
  }
}

export function saveAdmin(s: AdminSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("almehria-admin-changed"));
}

/** Solid colors + 2/4/8/16/32-color gradients */
export const BACKGROUNDS: { id: string; label: string; css: string }[] = [
  { id: "default", label: "Default (Dark Navy Glow)", css: "radial-gradient(circle at 20% 20%, #0f1b3d 0%, #050816 55%)" },
  { id: "solid-midnight", label: "Solid — Midnight", css: "#050816" },
  { id: "solid-ink", label: "Solid — Ink Blue", css: "#0a0f24" },
  { id: "solid-charcoal", label: "Solid — Charcoal", css: "#111827" },
  { id: "solid-black", label: "Solid — Pure Black", css: "#000000" },
  { id: "solid-emerald", label: "Solid — Deep Emerald", css: "#022c22" },
  { id: "solid-maroon", label: "Solid — Deep Maroon", css: "#3f0d12" },
  { id: "solid-navy", label: "Solid — Royal Navy", css: "#111a3a" },
  { id: "grad2", label: "2-Color Gradient (Sky→Indigo)", css: "linear-gradient(135deg, #0284c7, #4f46e5)" },
  { id: "grad2-gold", label: "2-Color Gradient (Gold→Rose)", css: "linear-gradient(135deg, #f59e0b, #e11d48)" },
  { id: "grad2-emerald", label: "2-Color Gradient (Emerald→Cyan)", css: "linear-gradient(135deg, #059669, #06b6d4)" },
  { id: "grad4", label: "4-Color Gradient", css: "linear-gradient(135deg, #0284c7, #7c3aed, #db2777, #ea580c)" },
  { id: "grad4-sunset", label: "4-Color Gradient (Sunset)", css: "linear-gradient(135deg, #f97316, #db2777, #7c3aed, #1e1b4b)" },
  { id: "grad8", label: "8-Color Gradient", css: "linear-gradient(135deg, #ef4444, #f97316, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899)" },
  { id: "grad16", label: "16-Color Gradient", css: "linear-gradient(135deg, #ff0055, #ff7700, #ffdd00, #44ff00, #00ffaa, #00aaff, #4400ff, #cc00ff, #ff0055, #ff7700, #ffdd00, #44ff00, #00ffaa, #00aaff, #4400ff, #cc00ff)" },
  { id: "grad32", label: "32-Color Gradient", css: "linear-gradient(135deg, #0ea5e9, #6366f1, #ec4899, #f59e0b, #10b981, #06b6d4, #8b5cf6, #ef4444, #f97316, #eab308, #84cc16, #22c55e, #14b8a6, #06b6d4, #3b82f6, #6366f1, #8b5cf6, #a855f7, #d946ef, #ec4899, #f43f5e, #fb7185, #fda4af, #fdba74, #fcd34d, #a3e635, #86efac, #5eead4, #7dd3fc, #a5b4fc, #c4b5fd, #f0abfc)" },
];

export function backgroundCss(id: string): string {
  return BACKGROUNDS.find((b) => b.id === id)?.css ?? BACKGROUNDS[0].css;
}

/** Applies the stored logo to the browser tab icon. Call once at app start and after changes. */
export function applyLogoFavicon(logo?: string) {
  let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = logo || "/vite.svg";
}

function GraduationCapPlaceholder() {
  return <GraduationCap className="h-8 w-8 text-amber-300" />;
}

export function AdminPanel() {
  const { notify } = useToast();
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [settings, setSettings] = useState<AdminSettings>(() => loadAdmin());
  const [tabList, setTabList] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    import("@/data/categories").then((m) => {
      setTabList(m.categories.map((c) => ({ id: c.id, label: c.label })));
    });
  }, []);

  const update = (next: Partial<AdminSettings>) => {
    const merged = { ...settings, ...next };
    setSettings(merged);
    saveAdmin(merged);
  };

  const toggleTab = (id: string) => {
    const hidden = settings.hiddenTabs.includes(id)
      ? settings.hiddenTabs.filter((x) => x !== id)
      : [...settings.hiddenTabs, id];
    update({ hiddenTabs: hidden });
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md">
        <div className="glass-strong rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-sky-500/15 ring-1 ring-sky-400/30">
            <Lock className="h-8 w-8 text-sky-300" />
          </div>
          <h3 className="text-xl font-bold text-white">Admin Panel</h3>
          <p className="mt-1 text-sm text-slate-400">Password daal kar andar dakhil huein.</p>
          <div className="relative mt-6">
            <input
              type={showPw ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (pw === loadAdmin().password) setUnlocked(true);
                  else notify("Ghalat password — dobara koshish karein", "error");
                }
              }}
              placeholder="Password"
              dir="ltr"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.05] py-3.5 pl-4 pr-12 text-center text-lg font-bold tracking-widest text-white outline-none transition focus:border-sky-400/50"
            />
            <button
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              type="button"
            >
              {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              if (pw === loadAdmin().password) {
                setUnlocked(true);
                notify("Welcome Admin!", "success");
              } else {
                notify("Ghalat password — dobara koshish karein", "error");
              }
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 font-bold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-indigo-400"
          >
            <ShieldCheck className="h-5 w-5" /> Unlock
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-strong flex flex-wrap items-center gap-3 rounded-2xl p-5">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/15 ring-1 ring-emerald-400/30">
          <ShieldCheck className="h-6 w-6 text-emerald-300" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-white">Admin Dashboard</h3>
          <p className="text-sm text-slate-400">Tabs, password aur website ka background yahan control karein.</p>
        </div>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="rounded-xl bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300 ring-1 ring-white/10 hover:bg-white/10"
        >
          Lock
        </button>
      </div>

      {/* Logo upload */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <ImagePlus className="h-5 w-5 text-sky-300" /> Academy Logo
        </h4>
        <p className="mt-1 text-xs text-slate-400">
          Apna logo upload karein — yeh header aur browser tab icon (favicon) dono par lag jayega. PNG/JPG/SVG sab chalta hai.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
            {settings.logo ? (
              <img src={settings.logo} alt="Academy logo" className="h-full w-full object-contain" />
            ) : (
              <GraduationCapPlaceholder />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-400">
              <ImagePlus className="h-4 w-4" /> Upload Logo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (file.size > 2 * 1024 * 1024) {
                    notify("Logo 2MB se chhota hona chahiye", "error");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => {
                    update({ logo: String(reader.result) });
                    applyLogoFavicon(String(reader.result));
                    notify("Logo lag gaya — header aur tab icon dono update ho gaye", "success");
                  };
                  reader.readAsDataURL(file);
                  e.target.value = "";
                }}
              />
            </label>
            {settings.logo && (
              <button
                type="button"
                onClick={() => {
                  update({ logo: undefined });
                  applyLogoFavicon(undefined);
                  notify("Default logo wapas laga diya", "success");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-300 ring-1 ring-rose-400/30 transition hover:bg-rose-500/20"
              >
                <Trash2 className="h-4 w-4" /> Remove Logo
              </button>
            )}
          </div>
        </div>
      </div>

      {/* News ticker controls */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <Newspaper className="h-5 w-5 text-rose-300" /> News Ticker (92 News)
        </h4>
        <p className="mt-1 text-xs text-slate-400">
          92news.pk se live headlines ticker par chalti hain. Speed, size, jagah (upar/neeche) aur tickers ki taydad yahan control karein.
        </p>
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => update({ tickerEnabled: settings.tickerEnabled === false })}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ring-1 transition ${
                settings.tickerEnabled === false
                  ? "bg-rose-500/10 text-rose-300 ring-rose-400/30 hover:bg-rose-500/20"
                  : "bg-emerald-500/10 text-emerald-300 ring-emerald-400/30 hover:bg-emerald-500/20"
              }`}
            >
              {settings.tickerEnabled === false ? <EyeOff className="mr-1.5 inline h-4 w-4" /> : <Eye className="mr-1.5 inline h-4 w-4" />}
              {settings.tickerEnabled === false ? "Ticker Band Hai — Wapas Layein" : "Ticker Chal Raha Hai — Chhupayein"}
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-300">
                Speed — {(() => { const s = settings.tickerSpeed ?? 40; return s <= 20 ? "Bohat tez" : s <= 35 ? "Tez" : s <= 55 ? "Normal" : "Aahista"; })()}
              </label>
              <input
                type="range" min={10} max={90} step={5}
                value={settings.tickerSpeed ?? 40}
                onChange={(e) => update({ tickerSpeed: Number(e.target.value) })}
                className="mt-2 w-full accent-sky-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300">Size — {settings.tickerSize ?? 14}px</label>
              <input
                type="range" min={12} max={26} step={1}
                value={settings.tickerSize ?? 14}
                onChange={(e) => update({ tickerSize: Number(e.target.value) })}
                className="mt-2 w-full accent-sky-400"
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-300">Jagah:</span>
              {["top", "bottom"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => update({ tickerPosition: p as "top" | "bottom" })}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold ring-1 transition ${
                    (settings.tickerPosition ?? "top") === p
                      ? "bg-sky-500/20 text-sky-200 ring-sky-400/40"
                      : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  {p === "top" ? "Upar (Top)" : "Neeche (Bottom)"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-300">Tickers:</span>
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => update({ tickerCount: n })}
                  className={`h-9 w-9 rounded-xl text-sm font-bold ring-1 transition ${
                    (settings.tickerCount ?? 1) === n
                      ? "bg-sky-500/20 text-sky-200 ring-sky-400/40"
                      : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background picker */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <Palette className="h-5 w-5 text-amber-300" /> Website Background
        </h4>
        <p className="mt-1 text-xs text-slate-400">
          Solid colors aur 2/4/8/16/32-color gradients — site ka poora background foran badal jayega.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {BACKGROUNDS.map((bg) => {
            const selected = settings.background === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => update({ background: bg.id })}
                className={`group relative h-20 overflow-hidden rounded-xl ring-2 transition ${selected ? "ring-emerald-400" : "ring-white/10 hover:ring-white/30"}`}
                style={{ background: bg.css }}
              >
                <span className="absolute inset-x-0 bottom-0 bg-black/60 px-1.5 py-1 text-[10px] font-semibold text-white">
                  {bg.label}
                </span>
                {selected && (
                  <span className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Show / Hide tabs */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <Layers className="h-5 w-5 text-sky-300" /> Tabs — Show / Hide
        </h4>
        <p className="mt-1 text-xs text-slate-400">
          Click karke tab chhupayein ya wapas layein. Chhupi hui tabs website par kisi ko nahi dikhti.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tabList.map((tab) => {
            const hidden = settings.hiddenTabs.includes(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => toggleTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ring-1 transition ${
                  hidden
                    ? "bg-rose-500/10 text-rose-300 ring-rose-400/30 hover:bg-rose-500/20"
                    : "bg-emerald-500/10 text-emerald-300 ring-emerald-400/30 hover:bg-emerald-500/20"
                }`}
              >
                {hidden ? <EyeOff className="mr-1.5 inline h-4 w-4" /> : <Eye className="mr-1.5 inline h-4 w-4" />}
                {tab.label}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Sabz = visible (show) · Surkh = hidden (hide). Abhi {tabList.length - settings.hiddenTabs.length} of {tabList.length} tabs nazar aa rahe hain.
        </p>
      </div>

      {/* Download button control */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <Download className="h-5 w-5 text-emerald-300" /> Download Button
        </h4>
        <p className="mt-1 text-xs text-slate-400">
          Website ke upar wala download button chhupayein ya wapas layein — aur yahan se bhi index.html download kar sakte hain.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => update({ downloadEnabled: settings.downloadEnabled === false })}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ring-1 transition ${
              settings.downloadEnabled === false
                ? "bg-rose-500/10 text-rose-300 ring-rose-400/30 hover:bg-rose-500/20"
                : "bg-emerald-500/10 text-emerald-300 ring-emerald-400/30 hover:bg-emerald-500/20"
            }`}
          >
            {settings.downloadEnabled === false ? <EyeOff className="mr-1.5 inline h-4 w-4" /> : <Eye className="mr-1.5 inline h-4 w-4" />}
            {settings.downloadEnabled === false ? "Download Button Chhupa Hai — Wapas Layein" : "Download Button Nazar Aa Raha Hai — Chhupayein"}
          </button>
          <button
            type="button"
            onClick={() => {
              const a = document.createElement("a");
              a.href = "full-site.html";
              a.download = "index.html";
              document.body.appendChild(a);
              a.click();
              a.remove();
              notify("Poori website index.html ke naam se download ho rahi hai", "success");
            }}
            className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-400"
          >
            Abhi index.html Download Karein
          </button>
        </div>
      </div>

      {/* Change password */}
      <div className="glass rounded-2xl p-5">
        <h4 className="flex items-center gap-2 text-lg font-bold text-white">
          <KeyRound className="h-5 w-5 text-rose-300" /> Change Password
        </h4>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            dir="ltr"
            maxLength={20}
            value={settings.password}
            onChange={(e) => update({ password: e.target.value.replace(/\s/g, "") })}
            placeholder="Naya password"
            className="flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-white outline-none focus:border-sky-400/50"
          />
          <button
            type="button"
            onClick={() => notify("Password save ho gaya — agli dafa yahi password lagega", "success")}
            className="rounded-xl bg-emerald-500 px-5 py-2.5 font-bold text-white transition hover:bg-emerald-400"
          >
            Save Password
          </button>
          <button
            type="button"
            onClick={() => update({ password: DEFAULT_ADMIN.password })}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/10 hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" /> Reset (7890)
          </button>
        </div>
      </div>
    </div>
  );
}
