import { useState } from "react";
import { Zap, Loader2, MemoryStick, CheckCircle2 } from "lucide-react";
import { useToast } from "./Toast";

const apps = [
  { v: "chrome", label: "Google Chrome" },
  { v: "firefox", label: "Mozilla Firefox" },
  { v: "edge", label: "Microsoft Edge" },
  { v: "office", label: "Microsoft Office" },
  { v: "photoshop", label: "Adobe Photoshop" },
  { v: "any", label: "Any Other Application" },
];
const actions = [
  { v: "repair", label: "Repair & Restart" },
  { v: "cache", label: "Clear Cache & Restart" },
  { v: "reset", label: "Reset Settings & Restart" },
  { v: "reinstall", label: "Quick Reinstall" },
];
const ramModes = [
  { v: "quick", label: "Quick Clean", color: "from-sky-500 to-blue-500" },
  { v: "deep", label: "Deep Clean", color: "from-violet-500 to-fuchsia-500" },
  { v: "game", label: "Gaming Mode", color: "from-rose-500 to-orange-500" },
  { v: "auto", label: "Auto Optimize", color: "from-emerald-500 to-teal-500" },
];

export function AntiCrashPanel() {
  const { notify } = useToast();
  const [app, setApp] = useState("chrome");
  const [action, setAction] = useState("repair");
  const [fixing, setFixing] = useState(false);
  const [fixDone, setFixDone] = useState(false);

  const [ramMode, setRamMode] = useState<string | null>(null);
  const [ramProgress, setRamProgress] = useState(0);

  const fixApp = () => {
    setFixing(true);
    setFixDone(false);
    notify(`Fixing ${apps.find((a) => a.v === app)?.label}...`, "info");
    setTimeout(() => {
      setFixing(false);
      setFixDone(true);
      notify("Application repaired. Restart it to apply.", "success");
    }, 2600);
  };

  const optimize = (mode: string) => {
    setRamMode(mode);
    setRamProgress(0);
    notify(`Starting ${mode} RAM optimization...`, "info");
    const interval = setInterval(() => {
      setRamProgress((p) => {
        const next = p + 10;
        if (next >= 100) {
          clearInterval(interval);
          notify("RAM optimized successfully", "success");
          setTimeout(() => setRamMode(null), 1500);
          return 100;
        }
        return next;
      });
    }, 280);
  };

  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl border border-emerald-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 shadow-lg">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Instant Crash Recovery</h3>
            <p className="text-sm text-slate-400">Pick a crashed app and an action to repair it.</p>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block font-medium text-slate-300">Crashed Software</span>
            <select value={app} onChange={(e) => setApp(e.target.value)} className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400">
              {apps.map((a) => <option key={a.v} value={a.v}>{a.label}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block font-medium text-slate-300">Action</span>
            <select value={action} onChange={(e) => setAction(e.target.value)} className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400">
              {actions.map((a) => <option key={a.v} value={a.v}>{a.label}</option>)}
            </select>
          </label>
        </div>
        <button
          onClick={fixApp}
          disabled={fixing}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {fixing ? <><Loader2 className="h-5 w-5 animate-spin" /> Fixing...</> : <><Zap className="h-5 w-5" /> Fix & Restart Now</>}
        </button>
        {fixDone && !fixing && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 animate-fade-up">
            <CheckCircle2 className="h-5 w-5" />
            Repaired. Please restart the application.
          </div>
        )}
      </div>

      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 shadow-lg">
            <MemoryStick className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">RAM Optimizer</h3>
            <p className="text-sm text-slate-400">Free up memory and boost PC speed.</p>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {ramModes.map((m) => (
            <button
              key={m.v}
              onClick={() => optimize(m.v)}
              disabled={ramMode !== null}
              className={`rounded-xl bg-gradient-to-r ${m.color} px-3 py-3 text-sm font-semibold text-white transition-all hover:scale-105 disabled:opacity-50`}
            >
              {m.label}
            </button>
          ))}
        </div>
        {ramMode && (
          <div className="animate-fade-up">
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="text-slate-300">Optimizing ({ramMode})...</span>
              <span className="font-bold text-white">{ramProgress}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300" style={{ width: `${ramProgress}%` }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
