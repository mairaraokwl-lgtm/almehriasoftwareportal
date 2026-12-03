import { useState } from "react";
import { Package, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "./Toast";

export function PortableCreator() {
  const { notify } = useToast();
  const [name, setName] = useState("");
  const [path, setPath] = useState("");
  const [opts, setOpts] = useState({ registry: true, appdata: true, plugins: true, settings: true });
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const toggle = (k: keyof typeof opts) => setOpts((o) => ({ ...o, [k]: !o[k] }));

  const create = () => {
    if (!name.trim()) {
      notify("Please enter a software name", "error");
      return;
    }
    setBusy(true);
    setDone(false);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 25;
        if (next >= 100) {
          clearInterval(interval);
          setBusy(false);
          setDone(true);
          notify(`${name} portable version ready`, "success");
          return 100;
        }
        return next;
      });
    }, 700);
  };

  return (
    <div className="glass rounded-2xl border border-violet-500/30 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg">
          <Package className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Make Any Software Portable</h3>
          <p className="text-sm text-slate-400">Convert an installed app into a portable package you can run from USB.</p>
        </div>
      </div>

      <div className="mb-4 space-y-3">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-slate-300">Software Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. MyApplication" className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-slate-300">Installation Path (optional)</span>
          <input value={path} onChange={(e) => setPath(e.target.value)} placeholder="C:\Program Files\MyApp" className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400" />
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(opts) as (keyof typeof opts)[]).map((k) => (
            <label key={k} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-all ${opts[k] ? "border-sky-400/40 bg-sky-500/10 text-white" : "border-white/10 bg-white/[0.03] text-slate-300"}`}>
              <input type="checkbox" checked={opts[k]} onChange={() => toggle(k)} className="h-4 w-4 accent-sky-500" />
              <span className="capitalize">{k === "appdata" ? "Include AppData" : k === "registry" ? "Export Registry" : k === "plugins" ? "Include Plugins" : "Preserve Settings"}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={create}
        disabled={busy}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
      >
        {busy ? <><Loader2 className="h-5 w-5 animate-spin" /> Creating... {progress}%</> : <><Package className="h-5 w-5" /> Create Portable Version</>}
      </button>

      {busy && (
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      )}

      {done && !busy && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 animate-fade-up">
          <CheckCircle2 className="h-5 w-5" />
          <span><span className="font-bold">{name}</span> is now portable. Run it from any USB drive without installation.</span>
        </div>
      )}
    </div>
  );
}
