import { useState } from "react";
import {
  Phone, MapPin, User, Clock, Star, GraduationCap, CalendarCheck,
  BadgeCheck, MessageCircle, ChevronDown,
} from "lucide-react";
import { ACADEMY, COURSES, ADMISSION_INFO, WHATSAPP_URL } from "@/data/academy";

const levelColors: Record<string, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
  "Beginner–Pro": "bg-sky-500/15 text-sky-300 ring-sky-400/30",
  Intermediate: "bg-amber-500/15 text-amber-300 ring-amber-400/30",
};

export function AcademyCourses() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-8">
      {/* Hero contact card */}
      <div className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-amber-400/20 to-rose-500/20 ring-1 ring-amber-400/30">
            <GraduationCap className="h-10 w-10 text-amber-300" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{ACADEMY.name}</h2>
            <p className="mt-1 text-sm text-slate-300 sm:text-base">
              {ACADEMY.address} — computer courses jo aapko job aur freelancing ke liye tayyar banate hain.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`tel:${ACADEMY.phoneIntl}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 hover:shadow-emerald-400/30"
              >
                <Phone className="h-4 w-4" /> {ACADEMY.phone}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366]/90 px-4 py-2.5 text-sm font-bold text-[#052e16] transition hover:bg-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Instructor + address strip */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-sky-500/15 ring-1 ring-sky-400/30">
              <User className="h-5 w-5 text-sky-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">Instructor</p>
              <p className="font-bold text-white">{ACADEMY.instructor}</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-500/15 ring-1 ring-rose-400/30">
              <MapPin className="h-5 w-5 text-rose-300" />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-slate-400">Location</p>
              <p className="text-sm font-semibold text-white">{ACADEMY.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses accordion */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white">
            <GraduationCap className="h-5 w-5 text-amber-300" /> Available Courses
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
            <CalendarCheck className="h-3.5 w-3.5" /> Admission Open
          </span>
        </div>
        <div className="space-y-3">
          {COURSES.map((c, i) => {
            const open = openIdx === i;
            return (
              <div
                key={c.name}
                className={`glass overflow-hidden rounded-2xl transition-all ${open ? "ring-1 ring-sky-400/40" : ""}`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-white/[0.03]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-white">{c.name}</h4>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${levelColors[c.level] ?? levelColors.Intermediate}`}>
                        {c.level}
                      </span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5" /> Duration: {c.duration}
                    </p>
                  </div>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                </button>
                <div
                  className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/5 px-5 py-4">
                      <p className="text-sm text-slate-300">{c.desc}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {c.topics.map((t) => (
                          <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                            <Star className="h-3 w-3 text-amber-400" /> {t}
                          </span>
                        ))}
                      </div>
                      <a
                        href={`https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum! Mujhe "${c.name}" course mein admission chahiye.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-300 ring-1 ring-sky-400/30 transition hover:bg-sky-500/25"
                      >
                        <MessageCircle className="h-4 w-4" /> Is course ke liye rabta karein
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Admission info */}
      <div className="glass rounded-2xl p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-white">
          <BadgeCheck className="h-5 w-5 text-emerald-300" /> Admission Information
        </h3>
        <ul className="mt-4 space-y-2.5">
          {ADMISSION_INFO.map((info) => (
            <li key={info} className="flex items-start gap-2.5 text-sm text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              {info}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
