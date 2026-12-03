import { useCallback, useEffect, useMemo, useState } from "react";
import {
  TrendingUp, BookOpen, Search, Clock, User, Star,
  ChevronDown, ChevronRight, Download, Loader2, Plus,
  Bitcoin, DollarSign, BarChart3, Megaphone, PenLine,
  Target, ShoppingBag, RefreshCw,
} from "lucide-react";
import { supabase, type IsoReview } from "@/lib/supabase";
import { useToast } from "./Toast";

type Lesson = { title: string; content: string };

type Course = {
  id: string;
  category: string;
  title: string;
  title_en: string;
  description: string;
  lessons: Lesson[];
  difficulty: string;
  duration: string;
  instructor: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

const categoryMeta: Record<string, { label: string; icon: typeof TrendingUp; color: string }> = {
  crypto: { label: "کریپٹو کرنسی", icon: Bitcoin, color: "from-amber-500 to-orange-500" },
  forex: { label: "فاریکس", icon: TrendingUp, color: "from-sky-500 to-blue-600" },
  binary: { label: "بینری آپشنز", icon: BarChart3, color: "from-rose-500 to-pink-500" },
  "digital-marketing": { label: "ڈیجیٹل مارکیٹنگ", icon: Megaphone, color: "from-emerald-500 to-teal-500" },
  "guest-posting": { label: "گیسٹ پوسٹنگ", icon: PenLine, color: "from-violet-500 to-purple-500" },
  "google-ads": { label: "گوگل ایڈز", icon: Target, color: "from-blue-500 to-indigo-500" },
  "meta-ads": { label: "میٹا ایڈز", icon: Target, color: "from-cyan-500 to-blue-500" },
  ebay: { label: "ای بے سیلز", icon: ShoppingBag, color: "from-red-500 to-rose-500" },
};

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald-500/15 text-emerald-300",
  intermediate: "bg-amber-500/15 text-amber-300",
  advanced: "bg-rose-500/15 text-rose-300",
};

const difficultyLabel: Record<string, string> = {
  beginner: "ابتدائی",
  intermediate: "درمیانی",
  advanced: "ایڈوانس",
};

export function TradingCourses() {
  const { notify } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("trading_courses")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) {
      notify("کورسز لوڈ نہیں ہو سکے", "error");
    } else if (data) {
      setCourses(data as unknown as Course[]);
      setLastUpdate(new Date().toLocaleString("ur-PK"));
    }
    setLoading(false);
  }, [notify]);

  useEffect(() => {
    fetchCourses();
    // Auto-refresh every 60 seconds for daily updates
    const interval = setInterval(fetchCourses, 60000);
    return () => clearInterval(interval);
  }, [fetchCourses]);

  const categories = useMemo(() => {
    const cats = new Set(courses.map((c) => c.category));
    return Array.from(cats);
  }, [courses]);

  const filtered = useMemo(() => {
    let list = courses;
    if (activeCat !== "all") list = list.filter((c) => c.category === activeCat);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.title_en.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [courses, activeCat, query]);

  const downloadCourseTxt = (course: Course) => {
    const lines = [
      "========================================",
      `  ${course.title}`,
      `  ${course.title_en}`,
      "========================================",
      "",
      `استاد: ${course.instructor}`,
      `مدت: ${course.duration}`,
      `سطح: ${difficultyLabel[course.difficulty] ?? course.difficulty}`,
      "",
      course.description,
      "",
      "----------------------------------------",
      "            سبق تفصیل",
      "----------------------------------------",
      "",
    ];
    course.lessons.forEach((lesson, i) => {
      lines.push(`سبق ${i + 1}: ${lesson.title}`);
      lines.push("".padStart(40, "-"));
      lines.push(lesson.content);
      lines.push("");
    });
    lines.push("========================================");
    lines.push("  AL-MEHRIA Trading Academy");
    lines.push("========================================");

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${course.title_en.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("کورس TXT فائل ڈاؤن لوڈ ہو گیا", "success");
  };

  if (loading && courses.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
      </div>
    );
  }

  return (
    <div className="space-y-4" dir="rtl">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-600 shadow-lg">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">ٹریڈنگ و مارکیٹنگ اکیڈمی</h3>
            <p className="text-sm text-slate-400">
              کریپٹو، فاریکس، بینری، ڈیجیٹل مارکیٹنگ — مکمل اردو کورسز
            </p>
          </div>
        </div>

        {/* Search + refresh */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="کورس تلاش کریں..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pr-12 pl-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400/50 text-right"
            />
          </div>
          <button
            onClick={fetchCourses}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            ریفریش
          </button>
        </div>

        {lastUpdate && (
          <p className="mt-2 text-xs text-slate-500">
            آخری اپ ڈیٹ: {lastUpdate} · ہر منٹ خودکار اپ ڈیٹ
          </p>
        )}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCat("all")}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            activeCat === "all"
              ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
              : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
          }`}
        >
          <DollarSign className="h-4 w-4" />
          سب
        </button>
        {categories.map((cat) => {
          const meta = categoryMeta[cat];
          if (!meta) return null;
          const Icon = meta.icon;
          const isActive = activeCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? `bg-gradient-to-r ${meta.color} text-white`
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* Courses */}
      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-slate-400">کوئی کورس نہیں ملا۔ دوسرا لفظ آزمائیں۔</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((course) => {
            const meta = categoryMeta[course.category];
            const Icon = meta?.icon ?? BookOpen;
            const isOpen = expandedCourse === course.id;
            return (
              <div
                key={course.id}
                className="glass rounded-2xl border border-white/10 overflow-hidden transition-all hover:border-sky-400/20"
              >
                {/* Course header */}
                <button
                  onClick={() => setExpandedCourse(isOpen ? null : course.id)}
                  className="flex w-full items-center gap-4 p-4 transition-all hover:bg-white/[0.03]"
                >
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${meta?.color ?? "from-sky-500 to-indigo-500"} shadow-lg shrink-0`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      {course.is_featured && (
                        <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          نمایاں
                        </span>
                      )}
                      <h4 className="text-base font-bold text-white">{course.title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{course.title_en}</p>
                    <div className="mt-1.5 flex items-center gap-3 justify-end text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" /> {course.instructor}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" /> {course.lessons.length} سبق
                      </span>
                      <span className={`rounded-full px-2 py-0.5 font-semibold ${difficultyColors[course.difficulty] ?? "bg-white/10 text-slate-300"}`}>
                        {difficultyLabel[course.difficulty] ?? course.difficulty}
                      </span>
                    </div>
                  </div>
                  {isOpen ? <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" /> : <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />}
                </button>

                {/* Course content */}
                {isOpen && (
                  <div className="border-t border-white/5 p-4 animate-fade-up">
                    <p className="mb-4 text-sm text-slate-300 leading-relaxed text-right">
                      {course.description}
                    </p>

                    {/* Lessons */}
                    <div className="space-y-2">
                      {course.lessons.map((lesson, i) => {
                        const lessonKey = `${course.id}-${i}`;
                        const isLessonOpen = expandedLesson === lessonKey;
                        return (
                          <div
                            key={i}
                            className="rounded-xl border border-white/5 bg-white/[0.02] overflow-hidden"
                          >
                            <button
                              onClick={() => setExpandedLesson(isLessonOpen ? null : lessonKey)}
                              className="flex w-full items-center gap-3 p-3 text-right transition-all hover:bg-white/[0.04]"
                            >
                              <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-500/15 text-xs font-bold text-sky-300 shrink-0">
                                {i + 1}
                              </span>
                              <span className="flex-1 text-sm font-semibold text-white">{lesson.title}</span>
                              {isLessonOpen ? <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" /> : <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />}
                            </button>
                            {isLessonOpen && (
                              <div className="border-t border-white/5 p-4 animate-fade-up">
                                <p className="text-sm text-slate-300 leading-relaxed text-right">
                                  {lesson.content}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Download */}
                    <button
                      onClick={() => downloadCourseTxt(course)}
                      className="mt-4 flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105"
                    >
                      <Download className="h-4 w-4" />
                      TXT ڈاؤن لوڈ
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Auto-update notice */}
      <div className="glass rounded-2xl border border-emerald-500/20 p-4">
        <div className="flex items-start gap-3">
          <RefreshCw className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p className="text-sm text-slate-300">
            <span className="font-bold text-white">خودکار اپ ڈیٹ:</span> یہ کورسز ہر منٹ خودکار ریفریش ہوتے ہیں۔ جب نئے کورسز شائع ہوتے ہیں، وہ فوراً یہاں ظاہر ہو جاتے ہیں۔
          </p>
        </div>
      </div>
    </div>
  );
}
