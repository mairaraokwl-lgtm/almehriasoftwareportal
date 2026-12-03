import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Briefcase, Search, MapPin, Calendar, DollarSign, Building2,
  Mail, Share2, ExternalLink, Loader2, RefreshCw, Clock,
  GraduationCap, FileText, ChevronDown, ChevronRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useToast } from "./Toast";

type JobPost = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string;
  salary: string;
  job_type: string;
  category: string;
  apply_url: string;
  newspaper: string;
  deadline: string | null;
  contact_email: string;
  is_active: boolean;
  posted_date: string;
  created_at: string;
};

const categoryMeta: Record<string, { label: string; icon: typeof Briefcase; color: string }> = {
  all: { label: "All Jobs", icon: Briefcase, color: "from-sky-500 to-indigo-500" },
  it: { label: "IT & Software", icon: FileText, color: "from-emerald-500 to-teal-500" },
  government: { label: "Government", icon: Building2, color: "from-blue-500 to-indigo-600" },
  bank: { label: "Banking", icon: DollarSign, color: "from-amber-500 to-orange-500" },
  engineering: { label: "Engineering", icon: Briefcase, color: "from-rose-500 to-pink-500" },
  teaching: { label: "Teaching", icon: GraduationCap, color: "from-violet-500 to-purple-500" },
  medical: { label: "Medical", icon: Briefcase, color: "from-red-500 to-rose-500" },
  business: { label: "Business", icon: Briefcase, color: "from-cyan-500 to-blue-500" },
  other: { label: "Other", icon: Briefcase, color: "from-slate-500 to-slate-600" },
};

const jobTypeColors: Record<string, string> = {
  "full-time": "bg-emerald-500/15 text-emerald-300",
  "part-time": "bg-sky-500/15 text-sky-300",
  internship: "bg-violet-500/15 text-violet-300",
  contract: "bg-amber-500/15 text-amber-300",
  government: "bg-blue-500/15 text-blue-300",
};

export function JobPortal() {
  const { notify } = useToast();
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState<string>("all");
  const [lastUpdate, setLastUpdate] = useState("");

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("job_posts")
      .select("*")
      .eq("is_active", true)
      .order("posted_date", { ascending: false });
    if (error) {
      notify("Jobs load nahi ho sake", "error");
    } else if (data) {
      setJobs(data as unknown as JobPost[]);
      setLastUpdate(new Date().toLocaleString("en-PK"));
    }
    setLoading(false);
  }, [notify]);

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 120000);
    return () => clearInterval(interval);
  }, [fetchJobs]);

  const filtered = useMemo(() => {
    let list = jobs;
    if (activeCat !== "all") list = list.filter((j) => j.category === activeCat);
    if (dateFilter !== "all") {
      const today = new Date();
      const days = parseInt(dateFilter);
      const cutoff = new Date(today.getTime() - days * 24 * 60 * 60 * 1000);
      list = list.filter((j) => new Date(j.posted_date) >= cutoff);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [jobs, activeCat, query, dateFilter]);

  const shareByEmail = (job: JobPost) => {
    const subject = `Job Opportunity: ${job.title}`;
    const body = `${job.title}\n${job.company} — ${job.location}\n\n${job.description}\n\nSalary: ${job.salary}\nDeadline: ${job.deadline ?? "N/A"}\n\nApply: ${job.apply_url}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    notify("Email share ho raha hai", "success");
  };

  const shareByWhatsApp = (job: JobPost) => {
    const text = `Job: ${job.title}\n${job.company} — ${job.location}\nSalary: ${job.salary}\nApply: ${job.apply_url || "(see newspaper)"}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    notify("WhatsApp share ho raha hai", "success");
  };

  const applyNow = (job: JobPost) => {
    if (job.apply_url) {
      window.open(job.apply_url, "_blank", "noopener,noreferrer");
      notify("Apply page opening", "success");
    } else if (job.contact_email) {
      window.location.href = `mailto:${job.contact_email}?subject=Application: ${encodeURIComponent(job.title)}`;
      notify("Email compose ho raha hai", "success");
    } else {
      notify("Is job ke liye newspaper mein apply karein", "error");
    }
  };

  const formatDate = (date: string) => {
    try {
      return new Date(date).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return date;
    }
  };

  if (loading && jobs.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-emerald-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Student Job Portal</h3>
            <p className="text-sm text-slate-400">Daily newspaper jobs — IT, Government, Banking, Engineering & more</p>
          </div>
        </div>

        {/* Search + refresh + date filter */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs... 'developer', 'government', 'Karachi'"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/50"
            />
          </div>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none focus:border-emerald-400"
          >
            <option value="all">All Dates</option>
            <option value="1">Last 1 day</option>
            <option value="3">Last 3 days</option>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
          </select>
          <button
            onClick={fetchJobs}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {lastUpdate && (
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <Clock className="h-3 w-3" /> Last updated: {lastUpdate} · Auto-refresh every 2 min
          </p>
        )}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(categoryMeta).map(([key, meta]) => {
          const Icon = meta.icon;
          const count = key === "all" ? jobs.length : jobs.filter((j) => j.category === key).length;
          return (
            <button
              key={key}
              onClick={() => setActiveCat(key)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                activeCat === key ? `bg-gradient-to-r ${meta.color} text-white` : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" /> {meta.label}
              {count > 0 && <span className="ml-1 rounded-full bg-black/20 px-1.5 text-xs">{count}</span>}
            </button>
          );
        })}
      </div>

      {/* Jobs list */}
      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-slate-400">No jobs found. Try another search or check back tomorrow for new listings.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((job) => {
            const meta = categoryMeta[job.category] ?? categoryMeta.other;
            const Icon = meta.icon;
            const isOpen = expandedJob === job.id;
            const daysAgo = Math.floor((Date.now() - new Date(job.posted_date).getTime()) / (1000 * 60 * 60 * 24));
            return (
              <div
                key={job.id}
                className="glass rounded-2xl border border-white/10 overflow-hidden transition-all hover:border-emerald-400/20"
              >
                {/* Job header */}
                <button
                  onClick={() => setExpandedJob(isOpen ? null : job.id)}
                  className="flex w-full items-start gap-3 p-4 text-left transition-all hover:bg-white/[0.03]"
                >
                  <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${meta.color} shadow-lg shrink-0`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-white">{job.title}</h4>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${jobTypeColors[job.job_type] ?? "bg-white/10 text-slate-300"}`}>
                        {job.job_type}
                      </span>
                      {daysAgo === 0 && <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">NEW TODAY</span>}
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-400 flex-wrap">
                      <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> {job.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatDate(job.posted_date)}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs">
                      {job.salary && <span className="flex items-center gap-1 text-emerald-300"><DollarSign className="h-3 w-3" /> {job.salary}</span>}
                      {job.newspaper && <span className="text-slate-500">Source: {job.newspaper}</span>}
                      {daysAgo > 0 && <span className="text-slate-600">{daysAgo} day(s) ago</span>}
                    </div>
                  </div>
                  {isOpen ? <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" /> : <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />}
                </button>

                {/* Job details */}
                {isOpen && (
                  <div className="border-t border-white/5 p-4 animate-fade-up">
                    <p className="text-sm text-slate-300 leading-relaxed mb-3">{job.description}</p>

                    {job.requirements && (
                      <div className="mb-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                        <span className="text-xs font-bold text-sky-300">Requirements:</span>
                        <p className="mt-1 text-sm text-slate-400">{job.requirements}</p>
                      </div>
                    )}

                    {job.deadline && (
                      <p className="mb-3 text-xs text-amber-300 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> Deadline: {formatDate(job.deadline)}
                      </p>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => applyNow(job)}
                        className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105"
                      >
                        <ExternalLink className="h-4 w-4" /> Apply Now
                      </button>
                      <button
                        onClick={() => shareByWhatsApp(job)}
                        className="flex items-center gap-2 rounded-lg bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-300 transition-all hover:bg-green-500/30"
                      >
                        <Share2 className="h-4 w-4" /> WhatsApp
                      </button>
                      <button
                        onClick={() => shareByEmail(job)}
                        className="flex items-center gap-2 rounded-lg bg-sky-500/20 px-4 py-2 text-sm font-semibold text-sky-300 transition-all hover:bg-sky-500/30"
                      >
                        <Mail className="h-4 w-4" /> Email
                      </button>
                    </div>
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
            <span className="font-bold text-white">Daily Updates:</span> Jobs are updated daily from newspaper listings. The portal auto-refreshes every 2 minutes so you always see the latest opportunities. Check back every day for new jobs.
          </p>
        </div>
      </div>
    </div>
  );
}
