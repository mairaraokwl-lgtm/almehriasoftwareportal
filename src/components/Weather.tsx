import { useState } from "react";
import {
  CloudSun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog, Sun,
  Search, MapPin, Droplets, Wind, Thermometer, Sunrise, Sunset, RefreshCw, Loader2,
} from "lucide-react";

type Current = {
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  weather_code: number;
  wind_speed_10m: number;
  is_day: number;
};

type Hourly = { time: string[]; temperature_2m: number[]; weather_code: number[] };
type Daily = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
  sunrise: string[];
  sunset: string[];
};

type WeatherData = { current: Current; hourly: Hourly; daily: Daily };
type Place = { name: string; latitude: number; longitude: number };

const DEFAULT_PLACE: Place = { name: "Makhdumpur Pahoran", latitude: 30.87, longitude: 73.66 };

const WMO: Record<number, { label: string; icon: typeof Sun }> = {
  0: { label: "صاف آسمان", icon: Sun },
  1: { label: "زیادہ تر صاف", icon: Sun },
  2: { label: "جزوی بادل", icon: CloudSun },
  3: { label: "بادل گھرائے ہوئے", icon: Cloud },
  45: { label: "دھند", icon: CloudFog },
  48: { label: "جمی ہوئی دھند", icon: CloudFog },
  51: { label: "ہلکی بونداباندی", icon: CloudRain },
  53: { label: "بونداباندی", icon: CloudRain },
  55: { label: "شدید بونداباندی", icon: CloudRain },
  61: { label: "ہلکی بارش", icon: CloudRain },
  63: { label: "بارش", icon: CloudRain },
  65: { label: "شدید بارش", icon: CloudRain },
  66: { label: "جمی ہوئی بارش", icon: CloudRain },
  67: { label: "شدید جمی ہوئی بارش", icon: CloudRain },
  71: { label: "ہلکی برفباری", icon: CloudSnow },
  73: { label: "برفباری", icon: CloudSnow },
  75: { label: "شدید برفباری", icon: CloudSnow },
  77: { label: "برف کے دانے", icon: CloudSnow },
  80: { label: "ہلکی بارش کی چیکن", icon: CloudRain },
  81: { label: "بارش کی چیکن", icon: CloudRain },
  82: { label: "شدید بارش کی چیکن", icon: CloudRain },
  85: { label: "برفباری کی چیکن", icon: CloudSnow },
  86: { label: "شدید برفباری کی چیکن", icon: CloudSnow },
  95: { label: "گرج کے ساتھ طوفان", icon: CloudLightning },
  96: { label: "ژالہ باری کے ساتھ طوفان", icon: CloudLightning },
  99: { label: "شدید ژالہ باری کے ساتھ طوفان", icon: CloudLightning },
};

function wmo(code: number) {
  return WMO[code] ?? { label: "موسم", icon: Cloud };
}

const URDU_DAYS = ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"];

function dayName(iso: string): string {
  return URDU_DAYS[new Date(iso + "T12:00:00").getDay()];
}

function hourLabel(iso: string): string {
  const h = new Date(iso).getHours();
  const period = h < 12 ? "صبح" : h < 17 ? "دوپہر" : h < 20 ? "شام" : "رات";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12} ${period}`;
}

function timeOnly(iso: string): string {
  const h = new Date(iso).getHours();
  const m = new Date(iso).getMinutes().toString().padStart(2, "0");
  const period = h < 12 ? "صبح" : h < 17 ? "دوپہر" : h < 20 ? "شام" : "رات";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${period}`;
}

export function Weather() {
  const [place, setPlace] = useState<Place>(DEFAULT_PLACE);
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cityInput, setCityInput] = useState("");

  const fetchWeather = async (p: Place) => {
    setLoading(true);
    setError("");
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day` +
        `&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset` +
        `&timezone=auto&forecast_days=7`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("bad response");
      const json = await res.json();
      if (!json?.current || !json?.daily || !json?.hourly) throw new Error("bad shape");
      setData({ current: json.current, hourly: json.hourly, daily: json.daily });
    } catch {
      setError("موسم حاصل نہیں ہو سکا — انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const searchCity = async () => {
    const q = cityInput.trim();
    if (!q) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=ur&format=json`
      );
      const json = await res.json();
      const hit = json?.results?.[0];
      if (!hit) {
        setError("شہر نہیں ملا — نام دوبارہ لکھ کر کوشش کریں۔");
        return;
      }
      const p: Place = { name: hit.name, latitude: hit.latitude, longitude: hit.longitude };
      setPlace(p);
      await fetchWeather(p);
    } catch {
      setError("شہر تلاش نہیں ہو سکا — دوبارہ کوشش کریں۔");
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => fetchWeather(place);

  const nowIdx = data
    ? Math.max(0, data.hourly.time.findIndex((t) => new Date(t).getTime() >= Date.now() - 3600_000))
    : 0;
  const next24 = data ? data.hourly.time.slice(nowIdx, nowIdx + 24) : [];
  const next24Temp = data ? data.hourly.temperature_2m.slice(nowIdx, nowIdx + 24) : [];
  const next24Code = data ? data.hourly.weather_code.slice(nowIdx, nowIdx + 24) : [];

  return (
    <div className="space-y-6" dir="rtl">
      {/* Urdu display font */}
      <style>{`.mosam-urdu { font-family: "Noto Nastaliq Urdu", serif; line-height: 2; }`}</style>

      {/* Search + controls */}
      <div className="glass-strong rounded-2xl p-5">
        <h3 className="flex items-center gap-2 text-lg font-bold text-white mosam-urdu">
          <CloudSun className="h-6 w-6 text-sky-300" /> موسم کا حال — {place.name}
        </h3>
        <p className="mt-1 text-xs text-slate-400 mosam-urdu">
          کسی بھی شہر کا موجودہ حال، اگلے 24 گھنٹے اور 7 دن کی مکمل پیشگی خبر
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1" dir="ltr">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchCity()}
              placeholder="مثلاً: Lahore, Okara, Karachi…"
              dir="rtl"
              className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-2.5 pl-10 pr-4 text-white placeholder:text-slate-500 outline-none focus:border-sky-400/50 mosam-urdu"
            />
          </div>
          <button
            type="button"
            onClick={searchCity}
            disabled={loading}
            className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-400 disabled:opacity-50 mosam-urdu"
          >
            تلاش کریں
          </button>
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 ring-1 ring-white/10 transition hover:bg-white/10 disabled:opacity-50 mosam-urdu"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> تازہ کریں
          </button>
        </div>
      </div>

      {loading && !data && (
        <div className="glass flex items-center justify-center gap-3 rounded-2xl p-10 mosam-urdu">
          <Loader2 className="h-6 w-6 animate-spin text-sky-400" />
          <span className="text-slate-300">موسم لوڈ ہو رہا ہے…</span>
        </div>
      )}

      {error && (
        <div className="glass rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-center mosam-urdu">
          <p className="text-rose-200">{error}</p>
          <button
            type="button"
            onClick={refresh}
            className="mt-3 rounded-xl bg-rose-500/20 px-4 py-2 text-sm font-bold text-rose-100 ring-1 ring-rose-400/40 hover:bg-rose-500/30"
          >
            دوبارہ کوشش
          </button>
        </div>
      )}

      {data && (
        <>
          {/* Current */}
          <div className="glass-strong rounded-3xl bg-gradient-to-br from-sky-500/10 to-indigo-500/5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                {(() => {
                  const W = wmo(data.current.weather_code).icon;
                  return <W className="h-20 w-20 text-amber-300" />;
                })()}
                <div>
                  <p className="text-6xl font-black text-white" dir="ltr">
                    {Math.round(data.current.temperature_2m)}°C
                  </p>
                  <p className="mt-1 text-xl font-bold text-sky-200 mosam-urdu">{wmo(data.current.weather_code).label}</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-400 mosam-urdu">
                    <MapPin className="h-3.5 w-3.5" /> {place.name}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400 mosam-urdu"><Thermometer className="h-3.5 w-3.5 text-rose-300" /> محسوس ہوتا ہے</p>
                  <p className="mt-1 text-lg font-bold text-white" dir="ltr">{Math.round(data.current.apparent_temperature)}°C</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400 mosam-urdu"><Droplets className="h-3.5 w-3.5 text-sky-300" /> نمی</p>
                  <p className="mt-1 text-lg font-bold text-white" dir="ltr">{Math.round(data.current.relative_humidity_2m)}%</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400 mosam-urdu"><Wind className="h-3.5 w-3.5 text-emerald-300" /> ہوا</p>
                  <p className="mt-1 text-lg font-bold text-white" dir="ltr">{Math.round(data.current.wind_speed_10m)} km/h</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400 mosam-urdu">
                    {data.current.is_day ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Cloud className="h-3.5 w-3.5 text-slate-300" />} وقت
                  </p>
                  <p className="mt-1 text-lg font-bold text-white mosam-urdu">{data.current.is_day ? "دن" : "رات"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next 24 hours */}
          <div className="glass rounded-2xl p-5">
            <h4 className="text-base font-bold text-white mosam-urdu">اگلے 24 گھنٹے</h4>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {next24.map((t, i) => {
                const W = wmo(next24Code[i]).icon;
                return (
                  <div key={t} className="flex w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-xl bg-white/5 px-2 py-3 ring-1 ring-white/10">
                    <span className="text-[10px] text-slate-400 mosam-urdu">{hourLabel(t)}</span>
                    <W className="h-6 w-6 text-sky-300" />
                    <span className="text-sm font-bold text-white" dir="ltr">{Math.round(next24Temp[i])}°</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7-day */}
          <div className="glass rounded-2xl p-5">
            <h4 className="text-base font-bold text-white mosam-urdu">7 دن کی پیشگی خبر</h4>
            <div className="mt-4 space-y-2">
              {data.daily.time.map((d, i) => {
                const W = wmo(data.daily.weather_code[i]).icon;
                const min = Math.round(data.daily.temperature_2m_min[i]);
                const max = Math.round(data.daily.temperature_2m_max[i]);
                const pop = data.daily.precipitation_probability_max?.[i] ?? 0;
                return (
                  <div key={d} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition hover:bg-white/10">
                    <span className="w-20 shrink-0 text-sm font-bold text-white mosam-urdu">{dayName(d)}</span>
                    <W className="h-6 w-6 shrink-0 text-sky-300" />
                    <span className="hidden flex-1 text-xs text-slate-400 sm:block mosam-urdu">{wmo(data.daily.weather_code[i]).label}</span>
                    {pop > 0 && (
                      <span className="flex shrink-0 items-center gap-1 text-xs text-sky-300 mosam-urdu">
                        <Droplets className="h-3.5 w-3.5" /> {pop}%
                      </span>
                    )}
                    <span className="ms-auto flex shrink-0 items-center gap-2 text-sm font-bold" dir="ltr">
                      <span className="text-slate-400">{min}°</span>
                      <span className="text-white">{max}°</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sun times */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass flex items-center gap-3 rounded-2xl p-4">
              <Sunrise className="h-8 w-8 text-amber-300" />
              <div>
                <p className="text-xs text-slate-400 mosam-urdu">طلوعِ آفتاب</p>
                <p className="text-lg font-bold text-white" dir="ltr">{timeOnly(data.daily.sunrise[0])}</p>
              </div>
            </div>
            <div className="glass flex items-center gap-3 rounded-2xl p-4">
              <Sunset className="h-8 w-8 text-rose-300" />
              <div>
                <p className="text-xs text-slate-400 mosam-urdu">غروبِ آفتاب</p>
                <p className="text-lg font-bold text-white" dir="ltr">{timeOnly(data.daily.sunset[0])}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
