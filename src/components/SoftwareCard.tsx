import { useState } from "react";
import { Download, ExternalLink, BadgeCheck, Server, CheckCircle2, AlertCircle } from "lucide-react";
import type { SoftwareItem, DownloadMirror } from "@/data/categories";
import { IsoReviews } from "./IsoReviews";

type Props = {
  item: SoftwareItem;
  onAction: (item: SoftwareItem) => void;
  index?: number;
  showReviews?: boolean;
};

export function SoftwareCard({ item, onAction, index = 0, showReviews = false }: Props) {
  const [showMirrors, setShowMirrors] = useState(false);
  const isDownload = item.kind !== "open";
  const hasMirrors = item.mirrors && item.mirrors.length > 0;

  const openMirror = (m: DownloadMirror) => {
    window.open(m.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="group glass relative flex flex-col rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.07] animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 35, 400)}ms` }}
    >
      {item.badge && (
        <span className="absolute -top-2 right-3 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
          {item.badge}
        </span>
      )}
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-white leading-snug">{item.name}</h3>
        {item.badge && <BadgeCheck className="h-4 w-4 text-emerald-400 shrink-0" />}
      </div>
      <p className="mb-4 text-sm text-slate-400 leading-relaxed flex-1">{item.desc}</p>

      {hasMirrors && showMirrors && (
        <div className="mb-3 space-y-2 rounded-xl border border-white/10 bg-black/30 p-3 animate-fade-up">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-300">
            <Server className="h-3.5 w-3.5" />
            Select Download Server
          </div>
          {item.mirrors!.map((m, i) => (
            <button
              key={i}
              onClick={() => openMirror(m)}
              className="group/mirror flex w-full items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2 text-left transition-all hover:border-sky-400/40 hover:bg-white/[0.08]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Download className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">{m.label}</div>
                  <div className="text-[11px] text-slate-500 truncate">{m.region ?? "Global"}</div>
                </div>
              </div>
              {m.resume ? (
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 shrink-0">
                  <CheckCircle2 className="h-3 w-3" /> Resume
                </span>
              ) : (
                <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300 shrink-0">
                  <AlertCircle className="h-3 w-3" /> No Resume
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        {hasMirrors ? (
          <>
            <button
              onClick={() => setShowMirrors((s) => !s)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/30"
            >
              <Server className="h-4 w-4" />
              {showMirrors ? "Hide Servers" : "Download"}
            </button>
            {!showMirrors && (
              <button
                onClick={() => onAction(item)}
                className="flex items-center justify-center rounded-xl bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
                title="Open main link"
              >
                <ExternalLink className="h-4 w-4" />
              </button>
            )}
          </>
        ) : (
          <button
            onClick={() => onAction(item)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
              isDownload
                ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white hover:shadow-lg hover:shadow-sky-500/30"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {isDownload ? <Download className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
            {isDownload ? "Download" : "Open"}
          </button>
        )}
      </div>

      {showReviews && <IsoReviews isoName={item.name} />}
    </div>
  );
}
