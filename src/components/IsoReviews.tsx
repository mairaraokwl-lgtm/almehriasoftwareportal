import { useCallback, useEffect, useState } from "react";
import { Star, Send, Loader2, MessageSquare, Cpu, Gauge, Shield, User } from "lucide-react";
import { supabase, type IsoReview } from "@/lib/supabase";
import { useToast } from "./Toast";

type Props = {
  isoName: string;
};

type NewReview = {
  reviewer_name: string;
  rating: number;
  performance: number;
  stability: number;
  comment: string;
  pc_spec: string;
};

const emptyForm: NewReview = {
  reviewer_name: "",
  rating: 5,
  performance: 5,
  stability: 5,
  comment: "",
  pc_spec: "",
};

function StarRow({
  value,
  onChange,
  label,
  icon: Icon,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
  icon: typeof Star;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-slate-400 shrink-0" />
      <span className="text-xs text-slate-400 w-20 shrink-0">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`h-4 w-4 ${
                n <= value ? "fill-amber-400 text-amber-400" : "text-slate-600"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function IsoReviews({ isoName }: Props) {
  const { notify } = useToast();
  const [reviews, setReviews] = useState<IsoReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<NewReview>(emptyForm);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("iso_reviews")
      .select("*")
      .eq("iso_name", isoName)
      .order("created_at", { ascending: false });
    if (error) {
      notify("Could not load reviews", "error");
    } else if (data) {
      setReviews(data as IsoReview[]);
    }
    setLoading(false);
  }, [isoName, notify]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;
  const avgPerf = reviews.length
    ? (reviews.reduce((s, r) => s + r.performance, 0) / reviews.length).toFixed(1)
    : null;
  const avgStab = reviews.length
    ? (reviews.reduce((s, r) => s + r.stability, 0) / reviews.length).toFixed(1)
    : null;

  const submit = async () => {
    if (!form.reviewer_name.trim()) {
      notify("Please enter your name", "error");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("iso_reviews").insert({
      iso_name: isoName,
      reviewer_name: form.reviewer_name.trim(),
      rating: form.rating,
      performance: form.performance,
      stability: form.stability,
      comment: form.comment.trim() || null,
      pc_spec: form.pc_spec.trim() || null,
    });
    if (error) {
      notify("Failed to submit review. Try again.", "error");
    } else {
      notify("Review submitted! Thank you.", "success");
      setForm(emptyForm);
      setShowForm(false);
      fetchReviews();
    }
    setSubmitting(false);
  };

  return (
    <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-4">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-sky-400" />
          <span className="text-sm font-bold text-white">User Reviews</span>
          {avg && (
            <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {avg}
            </span>
          )}
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-white/20"
        >
          {showForm ? "Cancel" : "Write Review"}
        </button>
      </div>

      {/* Avg breakdown */}
      {reviews.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-3 text-xs">
          <span className="flex items-center gap-1 text-slate-400">
            <Gauge className="h-3.5 w-3.5 text-emerald-400" />
            Performance: <span className="font-bold text-emerald-300">{avgPerf}</span>
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Shield className="h-3.5 w-3.5 text-sky-400" />
            Stability: <span className="font-bold text-sky-300">{avgStab}</span>
          </span>
          <span className="text-slate-500">{reviews.length} review(s)</span>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="mb-4 space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 animate-fade-up">
          <div>
            <label className="mb-1 flex items-center gap-1.5 text-xs text-slate-400">
              <User className="h-3.5 w-3.5" /> Your Name
            </label>
            <input
              value={form.reviewer_name}
              onChange={(e) => setForm({ ...form, reviewer_name: e.target.value })}
              maxLength={60}
              placeholder="e.g. Ahmed K."
              className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-1.5 text-xs text-slate-400">
              <Cpu className="h-3.5 w-3.5" /> Your PC Specs (optional)
            </label>
            <input
              value={form.pc_spec}
              onChange={(e) => setForm({ ...form, pc_spec: e.target.value })}
              maxLength={200}
              placeholder="e.g. Core i3, 4GB RAM, HDD"
              className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>
          <div className="space-y-2">
            <StarRow label="Overall" value={form.rating} onChange={(v) => setForm({ ...form, rating: v })} icon={Star} />
            <StarRow label="Performance" value={form.performance} onChange={(v) => setForm({ ...form, performance: v })} icon={Gauge} />
            <StarRow label="Stability" value={form.stability} onChange={(v) => setForm({ ...form, stability: v })} icon={Shield} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">Your Review (optional)</label>
            <textarea
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              maxLength={1000}
              rows={3}
              placeholder="Share your experience with this ISO..."
              className="w-full resize-none rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>
          <button
            onClick={submit}
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-105 disabled:opacity-50"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Submit Review
          </button>
        </div>
      )}

      {/* Reviews list */}
      {loading ? (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="h-5 w-5 animate-spin text-slate-500" />
        </div>
      ) : reviews.length === 0 ? (
        <p className="py-3 text-center text-xs text-slate-500">
          No reviews yet. Be the first to share your experience!
        </p>
      ) : (
        <div className="max-h-[280px] space-y-2 overflow-y-auto pr-1">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">{r.reviewer_name}</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-3 w-3 ${n <= r.rating ? "fill-amber-400 text-amber-400" : "text-slate-600"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-slate-500">
                {r.pc_spec && <span className="flex items-center gap-1"><Cpu className="h-3 w-3" /> {r.pc_spec}</span>}
                <span className="flex items-center gap-1"><Gauge className="h-3 w-3 text-emerald-400" /> {r.performance}/5</span>
                <span className="flex items-center gap-1"><Shield className="h-3 w-3 text-sky-400" /> {r.stability}/5</span>
              </div>
              {r.comment && <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{r.comment}</p>}
              <span className="mt-1 block text-[10px] text-slate-600">
                {new Date(r.created_at).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
