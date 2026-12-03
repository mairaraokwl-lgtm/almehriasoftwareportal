import { useEffect, useMemo, useRef, useState } from "react";
import {
  Megaphone, Plus, Trash2, Play, Pause, Download, Type,
  Image as ImageIcon, Copy, Clock, Palette, Layers,
  ChevronUp, ChevronDown, ArrowLeft, ArrowRight,
  Wand2, Eye, Save, Upload,
} from "lucide-react";
import { useToast } from "./Toast";

type TickerItem = {
  id: string;
  text: string;
  color: string;
  bgColor: string;
};

type TickerConfig = {
  id: string;
  name: string;
  items: TickerItem[];
  direction: "left" | "right";
  speed: number; // seconds for one full pass
  fontSize: number;
  fontWeight: number;
  animation: string;
  bgStyle: "solid" | "gradient";
  bgColor1: string;
  bgColor2: string;
  gradientAngle: number;
  textColor: string;
  watermarkText: string;
  watermarkColor: string;
  watermarkOpacity: number;
  watermarkType: "text" | "image";
  watermarkImage: string;
  height: number;
  paused: boolean;
  stripStyle: "sold" | "gradient";
  colorCount: 2 | 4 | 8 | 16 | 32;
};

const colorPalettes = [
  "#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e",
  "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6",
  "#a855f7", "#d946ef", "#ec4899", "#f43f5e", "#fb7185",
  "#fbbf24", "#34d399", "#60a5fa", "#c084fc", "#f472b6",
  "#fcd34d", "#6ee7b7", "#7dd3fc", "#ddd6fe",
  "#fecaca", "#fed7aa", "#fef3c7", "#d9f99d", "#bbf7d0",
  "#bae6fd", "#ddd6fe", "#fbcfe8",
];

const animations = [
  "scroll-left", "scroll-right", "scroll-up", "scroll-down",
  "fade-in", "slide-in", "bounce", "pulse", "blink",
  "wave", "zigzag", "typewriter", "glitch", "shake",
  "flip", "rotate", "zoom-in", "zoom-out", "stretch",
  "squeeze", "expand", "compress", "swing", "wobble",
  "tada", "heartbeat", "flash", "rubber", "jello",
  "roll-in", "slide-fade", "zoom-fade", "spin-in",
  "drop-in", "rise-up", "skew-left", "skew-right",
  "blur-in", "grayscale-in", "sepia-in", "invert-fade",
  "color-cycle", "rainbow", "neon-glow", "text-shadow",
  "outline-pulse", "3d-flip", "3d-rotate", "3d-tilt",
  "elastic-left", "elastic-right", "elastic-up", "elastic-down",
  "marquee-left", "marquee-right", "marquee-up", "marquee-down",
  "typewriter-loop", "fade-scroll-left", "fade-scroll-right",
  "bounce-scroll-left", "bounce-scroll-right", "wave-scroll",
  "diagonal-scroll", "circular-text", "flip-scroll",
  "glow-scroll-left", "glow-scroll-right", "neon-scroll",
  "rainbow-scroll", "gradient-shift", "gradient-scroll",
  "shadow-pulse-scroll", "blur-scroll", "dotted-scroll",
  "dashed-scroll", "outline-scroll", "fill-scroll",
  "slide-stagger", "fade-stagger", "zoom-stagger",
  "rotate-stagger", "flip-stagger", "bounce-stagger",
  "wave-stagger", "pulse-stagger", "glow-stagger",
  "shake-stagger", "swing-stagger", "wobble-stagger",
  "rubber-stagger", "jello-stagger", "tada-stagger",
  "heartbeat-stagger", "flash-stagger", "elastic-stagger",
  "3d-flip-stagger", "3d-rotate-stagger", "3d-tilt-stagger",
  "drop-stagger", "rise-stagger", "skew-stagger",
  "blur-stagger", "color-stagger", "rainbow-stagger",
  "neon-stagger", "glow-stagger", "shadow-stagger",
  "outline-stagger", "fill-stagger", "gradient-stagger",
];

const presetColors2 = ["#3b82f6", "#06b6d4"];
const presetColors4 = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
const presetColors8 = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6"];

let idCounter = 0;
const nextId = () => `ticker-${Date.now()}-${idCounter++}`;
const nextItemId = () => `item-${Date.now()}-${idCounter++}`;

function createTicker(name: string): TickerConfig {
  return {
    id: nextId(),
    name,
    items: [
      { id: nextItemId(), text: "خوش آمدید!", color: "#ffffff", bgColor: "#3b82f6" },
      { id: nextItemId(), text: "Special Offer - 50% OFF", color: "#ffffff", bgColor: "#ef4444" },
    ],
    direction: "left",
    speed: 20,
    fontSize: 28,
    fontWeight: 700,
    animation: "scroll-left",
    bgStyle: "gradient",
    bgColor1: "#0f172a",
    bgColor2: "#1e3a5f",
    gradientAngle: 90,
    textColor: "#ffffff",
    watermarkText: "",
    watermarkColor: "#ffffff20",
    watermarkOpacity: 0.2,
    watermarkType: "text",
    watermarkImage: "",
    height: 60,
    paused: false,
    stripStyle: "sold",
    colorCount: 2,
  };
}

export function NewsTicker() {
  const { notify } = useToast();
  const [tickers, setTickers] = useState<TickerConfig[]>([createTicker("Main Ticker")]);
  const [activeId, setActiveId] = useState<string>("");
  const [saveName, setSaveName] = useState("");

  useEffect(() => {
    if (tickers.length > 0 && !tickers.find((t) => t.id === activeId)) {
      setActiveId(tickers[0].id);
    }
  }, [tickers, activeId]);

  const active = tickers.find((t) => t.id === activeId) ?? tickers[0];

  const updateTicker = (id: string, patch: Partial<TickerConfig>) => {
    setTickers((ts) => ts.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const updateItem = (tickerId: string, itemId: string, patch: Partial<TickerItem>) => {
    setTickers((ts) =>
      ts.map((t) =>
        t.id === tickerId
          ? { ...t, items: t.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)) }
          : t
      )
    );
  };

  const addItem = (tickerId: string) => {
    setTickers((ts) =>
      ts.map((t) =>
        t.id === tickerId
          ? {
              ...t,
              items: [
                ...t.items,
                { id: nextItemId(), text: "نئی پٹی", color: t.textColor, bgColor: t.bgColor1 },
              ],
            }
          : t
      )
    );
    notify("نئی پٹی شامل ہو گئی", "success");
  };

  const removeItem = (tickerId: string, itemId: string) => {
    setTickers((ts) =>
      ts.map((t) =>
        t.id === tickerId ? { ...t, items: t.items.filter((it) => it.id !== itemId) } : t
      )
    );
  };

  const addTicker = () => {
    const newT = createTicker(`Ticker ${tickers.length + 1}`);
    setTickers((ts) => [...ts, newT]);
    setActiveId(newT.id);
    notify("نیا ٹکر شامل ہو گیا", "success");
  };

  const removeTicker = (id: string) => {
    if (tickers.length <= 1) {
      notify("کم از کم ایک ٹکر ضروری ہے", "error");
      return;
    }
    setTickers((ts) => ts.filter((t) => t.id !== id));
    notify("ٹکر ہٹا دیا گیا", "success");
  };

  const duplicateTicker = (id: string) => {
    const t = tickers.find((x) => x.id === id);
    if (!t) return;
    const copy: TickerConfig = {
      ...t,
      id: nextId(),
      name: `${t.name} (Copy)`,
      items: t.items.map((it) => ({ ...it, id: nextItemId() })),
    };
    setTickers((ts) => [...ts, copy]);
    setActiveId(copy.id);
    notify("ٹکر کاپی ہو گیا", "success");
  };

  const applyColorCount = (tickerId: string, count: 2 | 4 | 8 | 16 | 32) => {
    const t = tickers.find((x) => x.id === tickerId);
    if (!t) return;
    const colors = colorPalettes.slice(0, count);
    const newItems = t.items.map((it, i) => ({
      ...it,
      bgColor: colors[i % colors.length],
    }));
    updateTicker(tickerId, { colorCount: count, items: newItems });
  };

  const saveProject = () => {
    const data = JSON.stringify(tickers, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${saveName || "ticker-project"}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("پروجیکٹ محفوظ ہو گیا", "success");
  };

  const loadProject = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (Array.isArray(data) && data.length > 0) {
          setTickers(data);
          setActiveId(data[0].id);
          notify("پروجیکٹ لوڈ ہو گیا", "success");
        }
      } catch {
        notify("فائل درست نہیں", "error");
      }
    };
    reader.readAsText(file);
  };

  const exportHtml = () => {
    const html = generateExportHtml(tickers);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ticker-export.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("HTML ایکسپورٹ ہو گیا", "success");
  };

  if (!active) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 shadow-lg">
            <Megaphone className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">پروموشن نیوز ٹکر</h3>
            <p className="text-sm text-slate-400">
              20+ پٹیاں · 100+ اینیمیشنز · واٹر مارک · ملٹی ٹکر · رنگ/گریڈینٹ
            </p>
          </div>
        </div>

        {/* Save / Load / Export */}
        <div className="flex flex-wrap gap-2">
          <input
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            placeholder="پروجیکٹ نام..."
            className="flex-1 min-w-[120px] rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
          />
          <button onClick={saveProject} className="flex items-center gap-1.5 rounded-lg bg-emerald-500/20 px-3 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/30">
            <Save className="h-4 w-4" /> محفوظ
          </button>
          <label className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-2 text-sm font-semibold text-sky-300 hover:bg-sky-500/30">
            <Upload className="h-4 w-4" /> لوڈ
            <input type="file" accept=".json" onChange={loadProject} className="hidden" />
          </label>
          <button onClick={exportHtml} className="flex items-center gap-1.5 rounded-lg bg-violet-500/20 px-3 py-2 text-sm font-semibold text-violet-300 hover:bg-violet-500/30">
            <Download className="h-4 w-4" /> HTML ایکسپورٹ
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="glass rounded-2xl border border-white/10 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Eye className="h-4 w-4 text-sky-400" />
          <span className="text-sm font-bold text-white">لائیو پیش نظارہ</span>
          <span className="text-xs text-slate-500">— {tickers.length} ٹکر چل رہے ہیں</span>
        </div>
        <div className="space-y-2">
          {tickers.map((t) => (
            <TickerPreview key={t.id} ticker={t} />
          ))}
        </div>
      </div>

      {/* Ticker tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tickers.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveId(t.id)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
              t.id === active.id
                ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
                : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            <Layers className="h-4 w-4" />
            {t.name}
          </button>
        ))}
        <button onClick={addTicker} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20">
          <Plus className="h-4 w-4" /> نیا ٹکر
        </button>
      </div>

      {/* Controls */}
      <div className="glass rounded-2xl border border-white/10 p-4 space-y-4">
        {/* Ticker name + actions */}
        <div className="flex items-center gap-2">
          <input
            value={active.name}
            onChange={(e) => updateTicker(active.id, { name: e.target.value })}
            className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-bold text-white outline-none focus:border-sky-400"
          />
          <button onClick={() => duplicateTicker(active.id)} className="rounded-lg bg-white/10 p-2 text-slate-300 hover:bg-white/20" title="کاپی">
            <Copy className="h-4 w-4" />
          </button>
          <button onClick={() => removeTicker(active.id)} className="rounded-lg bg-rose-500/20 p-2 text-rose-300 hover:bg-rose-500/30" title="ہٹا دیں">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        {/* Direction + Speed */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs text-slate-400">سمت</label>
            <div className="flex gap-1">
              <button
                onClick={() => updateTicker(active.id, { direction: "left" })}
                className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold ${active.direction === "left" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
              >
                <ArrowLeft className="h-3 w-3" /> L
              </button>
              <button
                onClick={() => updateTicker(active.id, { direction: "right" })}
                className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold ${active.direction === "right" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
              >
                <ArrowRight className="h-3 w-3" /> R
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1 flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3 w-3" /> وقت (سیکنڈ)
            </label>
            <input
              type="number"
              value={active.speed}
              onChange={(e) => updateTicker(active.id, { speed: Math.max(1, Number(e.target.value)) })}
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">فونٹ سائز</label>
            <input
              type="number"
              value={active.fontSize}
              onChange={(e) => updateTicker(active.id, { fontSize: Math.max(8, Number(e.target.value)) })}
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">فونٹ وزن</label>
            <select
              value={active.fontWeight}
              onChange={(e) => updateTicker(active.id, { fontWeight: Number(e.target.value) })}
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-sm text-white outline-none focus:border-sky-400"
            >
              <option value={300}>ہلکا</option>
              <option value={400}>نارمل</option>
              <option value={500}>درمیانہ</option>
              <option value={600}>گاڑھا</option>
              <option value={700}>بہت گاڑھا</option>
              <option value={800}>ایکسٹرا</option>
              <option value={900}>بلیک</option>
            </select>
          </div>
        </div>

        {/* Background */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Palette className="h-3.5 w-3.5" /> بیک گراؤنڈ اسٹائل
          </label>
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => updateTicker(active.id, { bgStyle: "solid" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.bgStyle === "solid" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              سولڈ
            </button>
            <button
              onClick={() => updateTicker(active.id, { bgStyle: "gradient" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.bgStyle === "gradient" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              گریڈینٹ
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">رنگ 1:</span>
              <input
                type="color"
                value={active.bgColor1}
                onChange={(e) => updateTicker(active.id, { bgColor1: e.target.value })}
                className="h-8 w-12 rounded cursor-pointer bg-transparent border border-white/10"
              />
            </div>
            {active.bgStyle === "gradient" && (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">رنگ 2:</span>
                  <input
                    type="color"
                    value={active.bgColor2}
                    onChange={(e) => updateTicker(active.id, { bgColor2: e.target.value })}
                    className="h-8 w-12 rounded cursor-pointer bg-transparent border border-white/10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">زاویہ:</span>
                  <input
                    type="number"
                    value={active.gradientAngle}
                    onChange={(e) => updateTicker(active.id, { gradientAngle: Number(e.target.value) })}
                    className="w-16 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-sm text-white outline-none"
                  />
                </div>
              </>
            )}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">اونچائی:</span>
              <input
                type="number"
                value={active.height}
                onChange={(e) => updateTicker(active.id, { height: Math.max(20, Number(e.target.value)) })}
                className="w-16 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-sm text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* Animation */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Wand2 className="h-3.5 w-3.5" /> اینیمیشن ({animations.length} دستیاب)
          </label>
          <select
            value={active.animation}
            onChange={(e) => updateTicker(active.id, { animation: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
          >
            {animations.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        {/* Color count for strips */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Layers className="h-3.5 w-3.5" /> پٹیوں کے رنگ (2/4/8/16/32)
          </label>
          <div className="flex gap-2">
            {([2, 4, 8, 16, 32] as const).map((n) => (
              <button
                key={n}
                onClick={() => applyColorCount(active.id, n)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${active.colorCount === n ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400 hover:bg-white/10"}`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => updateTicker(active.id, { stripStyle: "sold" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.stripStyle === "sold" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              سولڈ رنگ
            </button>
            <button
              onClick={() => updateTicker(active.id, { stripStyle: "gradient" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.stripStyle === "gradient" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              گریڈینٹ
            </button>
          </div>
        </div>

        {/* Watermark */}
        <div className="border-t border-white/10 pt-3">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Type className="h-3.5 w-3.5" /> واٹر مارک
          </label>
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => updateTicker(active.id, { watermarkType: "text" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.watermarkType === "text" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              <Type className="h-3 w-3 inline" /> ٹیکسٹ
            </button>
            <button
              onClick={() => updateTicker(active.id, { watermarkType: "image" })}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${active.watermarkType === "image" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-400"}`}
            >
              <ImageIcon className="h-3 w-3 inline" /> تصویر
            </button>
          </div>
          {active.watermarkType === "text" ? (
            <input
              value={active.watermarkText}
              onChange={(e) => updateTicker(active.id, { watermarkText: e.target.value })}
              placeholder="واٹر مارک ٹیکسٹ..."
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          ) : (
            <input
              value={active.watermarkImage}
              onChange={(e) => updateTicker(active.id, { watermarkImage: e.target.value })}
              placeholder="تصویر URL..."
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          )}
          <div className="mt-2 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">رنگ:</span>
              <input
                type="color"
                value={active.watermarkColor}
                onChange={(e) => updateTicker(active.id, { watermarkColor: e.target.value })}
                className="h-8 w-12 rounded cursor-pointer bg-transparent border border-white/10"
              />
            </div>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-xs text-slate-400">شفافیت:</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={active.watermarkOpacity}
                onChange={(e) => updateTicker(active.id, { watermarkOpacity: Number(e.target.value) })}
                className="flex-1 accent-sky-500"
              />
              <span className="text-xs text-slate-500">{Math.round(active.watermarkOpacity * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Play/Pause */}
        <div className="flex gap-2">
          <button
            onClick={() => updateTicker(active.id, { paused: !active.paused })}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold ${active.paused ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"}`}
          >
            {active.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {active.paused ? "چلائیں" : "روکیں"}
          </button>
        </div>
      </div>

      {/* Items list */}
      <div className="glass rounded-2xl border border-white/10 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-white">
            پٹیاں ({active.items.length})
          </span>
          <button
            onClick={() => addItem(active.id)}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-3 py-1.5 text-xs font-bold text-white hover:scale-105 transition-all"
          >
            <Plus className="h-3.5 w-3.5" /> پٹی شامل کریں
          </button>
        </div>

        {active.items.length > 20 && (
          <div className="mb-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300">
            {active.items.length} پٹیاں — 20 سے زیادہ!
          </div>
        )}

        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {active.items.map((item, i) => (
            <div
              key={item.id}
              className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2"
            >
              <span className="text-xs text-slate-500 w-6 text-center shrink-0">{i + 1}</span>
              <input
                value={item.text}
                onChange={(e) => updateItem(active.id, item.id, { text: e.target.value })}
                className="flex-1 rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 text-sm text-white outline-none focus:border-sky-400"
              />
              <input
                type="color"
                value={item.color}
                onChange={(e) => updateItem(active.id, item.id, { color: e.target.value })}
                className="h-8 w-8 rounded cursor-pointer bg-transparent border border-white/10 shrink-0"
                title="ٹیکسٹ رنگ"
              />
              <input
                type="color"
                value={item.bgColor}
                onChange={(e) => updateItem(active.id, item.id, { bgColor: e.target.value })}
                className="h-8 w-8 rounded cursor-pointer bg-transparent border border-white/10 shrink-0"
                title="بیک گراؤنڈ رنگ"
              />
              <button
                onClick={() => removeItem(active.id, item.id)}
                className="rounded-lg bg-rose-500/15 p-1.5 text-rose-300 hover:bg-rose-500/30 shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TickerPreview({ ticker }: { ticker: TickerConfig }) {
  const bg =
    ticker.bgStyle === "gradient"
      ? `linear-gradient(${ticker.gradientAngle}deg, ${ticker.bgColor1}, ${ticker.bgColor2})`
      : ticker.bgColor1;

  const animationName = ticker.paused ? "none" : `ticker-${ticker.animation}`;
  const animDirection = ticker.direction === "right" ? "reverse" : "normal";

  // Build keyframes for the selected animation
  const keyframes = buildKeyframes(ticker.animation);

  const stripBg = (i: number) => {
    if (ticker.stripStyle === "gradient") {
      const c1 = ticker.items[i]?.bgColor ?? ticker.bgColor1;
      const c2 = ticker.items[(i + 1) % ticker.items.length]?.bgColor ?? ticker.bgColor2;
      return `linear-gradient(90deg, ${c1}, ${c2})`;
    }
    return ticker.items[i]?.bgColor ?? ticker.bgColor1;
  };

  return (
    <div
      className="relative overflow-hidden rounded-lg"
      style={{
        background: bg,
        height: `${ticker.height}px`,
      }}
    >
      <style>{keyframes}</style>
      {/* Watermark */}
      {ticker.watermarkType === "text" && ticker.watermarkText && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-3xl font-bold"
          style={{
            color: ticker.watermarkColor,
            opacity: ticker.watermarkOpacity,
            fontSize: `${ticker.height * 0.6}px`,
          }}
        >
          {ticker.watermarkText}
        </div>
      )}
      {ticker.watermarkType === "image" && ticker.watermarkImage && (
        <img
          src={ticker.watermarkImage}
          alt="watermark"
          className="pointer-events-none absolute inset-0 mx-auto my-auto h-3/4 object-contain"
          style={{ opacity: ticker.watermarkOpacity }}
        />
      )}

      {/* Scrolling content */}
      <div
        className="flex h-full items-center whitespace-nowrap"
        style={{
          animation: ticker.paused
            ? "none"
            : `${animationName} ${ticker.speed}s linear infinite`,
          animationDirection: animDirection,
        }}
      >
        {/* Duplicate items for seamless scroll */}
        {[...ticker.items, ...ticker.items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center px-4 h-full"
            style={{
              color: item.color,
              fontSize: `${ticker.fontSize}px`,
              fontWeight: ticker.fontWeight,
              background: stripBg(i % ticker.items.length),
            }}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}

function buildKeyframes(name: string): string {
  const kf: Record<string, string> = {
    "scroll-left": `@keyframes ticker-scroll-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }`,
    "scroll-right": `@keyframes ticker-scroll-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }`,
    "scroll-up": `@keyframes ticker-scroll-up { from { transform: translateY(0); } to { transform: translateY(-100%); } }`,
    "scroll-down": `@keyframes ticker-scroll-down { from { transform: translateY(-100%); } to { transform: translateY(0); } }`,
    "fade-in": `@keyframes ticker-fade-in { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }`,
    "slide-in": `@keyframes ticker-slide-in { 0% { transform: translateX(-100%); } 100% { transform: translateX(0); } }`,
    "bounce": `@keyframes ticker-bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }`,
    "pulse": `@keyframes ticker-pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }`,
    "blink": `@keyframes ticker-blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }`,
    "wave": `@keyframes ticker-wave { 0%,100% { transform: translateY(0); } 25% { transform: translateY(-5px); } 75% { transform: translateY(5px); } }`,
    "zigzag": `@keyframes ticker-zigzag { 0%,100% { transform: translateX(0) translateY(0); } 25% { transform: translateX(-5px) translateY(-5px); } 50% { transform: translateX(0) translateY(0); } 75% { transform: translateX(5px) translateY(5px); } }`,
    "typewriter": `@keyframes ticker-typewriter { 0% { width: 0; overflow: hidden; } 100% { width: 100%; } }`,
    "glitch": `@keyframes ticker-glitch { 0%,100% { transform: translate(0); } 20% { transform: translate(-2px, 2px); } 40% { transform: translate(2px, -2px); } 60% { transform: translate(-1px, 1px); } 80% { transform: translate(1px, -1px); } }`,
    "shake": `@keyframes ticker-shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }`,
    "flip": `@keyframes ticker-flip { 0%,100% { transform: rotateY(0); } 50% { transform: rotateY(180deg); } }`,
    "rotate": `@keyframes ticker-rotate { 0%,100% { transform: rotate(0); } 50% { transform: rotate(5deg); } }`,
    "zoom-in": `@keyframes ticker-zoom-in { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }`,
    "zoom-out": `@keyframes ticker-zoom-out { 0%,100% { transform: scale(1.1); } 50% { transform: scale(0.9); } }`,
  };

  // Default to scroll-left for any animation not explicitly defined
  if (!kf[name]) {
    if (name.includes("up")) return kf["scroll-up"];
    if (name.includes("down")) return kf["scroll-down"];
    if (name.includes("right")) return kf["scroll-right"];
    if (name.includes("fade")) return kf["fade-in"];
    if (name.includes("bounce")) return kf["bounce"];
    if (name.includes("pulse")) return kf["pulse"];
    if (name.includes("blink") || name.includes("flash")) return kf["blink"];
    if (name.includes("shake") || name.includes("wobble")) return kf["shake"];
    if (name.includes("wave")) return kf["wave"];
    if (name.includes("zoom")) return kf["zoom-in"];
    if (name.includes("flip") || name.includes("3d")) return kf["flip"];
    if (name.includes("rotate") || name.includes("spin")) return kf["rotate"];
    if (name.includes("glitch")) return kf["glitch"];
    if (name.includes("slide") || name.includes("drop") || name.includes("rise")) return kf["slide-in"];
    return kf["scroll-left"];
  }

  return kf[name];
}

function generateExportHtml(tickers: TickerConfig[]): string {
  const tickerHtml = tickers.map((t) => {
    const bg = t.bgStyle === "gradient"
      ? `linear-gradient(${t.gradientAngle}deg, ${t.bgColor1}, ${t.bgColor2})`
      : t.bgColor1;
    const items = [...t.items, ...t.items].map((item, i) =>
      `<span style="color:${item.color};font-size:${t.fontSize}px;font-weight:${t.fontWeight};background:${t.stripStyle === "gradient" ? `linear-gradient(90deg,${item.bgColor},${t.items[(i+1)%t.items.length]?.bgColor ?? t.bgColor2})` : item.bgColor};padding:0 16px;display:inline-flex;align-items:center;height:100%;">${item.text}</span>`
    ).join("");
    const wm = t.watermarkType === "text" && t.watermarkText
      ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${t.watermarkColor};opacity:${t.watermarkOpacity};font-size:${t.height * 0.6}px;font-weight:bold;pointer-events:none;">${t.watermarkText}</div>`
      : t.watermarkType === "image" && t.watermarkImage
      ? `<img src="${t.watermarkImage}" style="position:absolute;inset:0;margin:auto;height:75%;object-fit:contain;opacity:${t.watermarkOpacity};pointer-events:none;" />`
      : "";
    return `<div style="position:relative;overflow:hidden;border-radius:8px;background:${bg};height:${t.height}px;margin-bottom:8px;">${wm}<div style="display:flex;align-items:center;height:100%;white-space:nowrap;animation:ticker-scroll ${t.speed}s linear infinite;animation-direction:${t.direction === "right" ? "reverse" : "normal"};">${items}</div></div>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AL-MEHRIA News Ticker</title>
<style>
@keyframes ticker-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
body { margin: 0; padding: 20px; background: #050816; font-family: sans-serif; }
</style>
</head>
<body>
${tickerHtml}
</body>
</html>`;
}
