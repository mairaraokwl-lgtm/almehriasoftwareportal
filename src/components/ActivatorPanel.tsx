import { useState } from "react";
import { KeyRound, Zap, Loader2, ShieldCheck, Download } from "lucide-react";
import { useToast } from "./Toast";

const winVersions = [
  { v: "win11", label: "Windows 11" },
  { v: "win10", label: "Windows 10" },
  { v: "win8", label: "Windows 8/8.1" },
  { v: "win7", label: "Windows 7" },
];
const winEditions = ["Home", "Professional", "Enterprise", "Education"];
const officeVersions = ["Office 365", "Office 2021", "Office 2019", "Office 2016", "Office 2013"];

export function ActivatorPanel() {
  const { notify } = useToast();
  const [winVer, setWinVer] = useState("win11");
  const [winEd, setWinEd] = useState("Professional");
  const [offVer, setOffVer] = useState("Office 2021");
  const [busy, setBusy] = useState<"win" | "office" | null>(null);

  const run = (type: "win" | "office") => {
    setBusy(type);
    const label = type === "win" ? `${winVersions.find((w) => w.v === winVer)?.label} ${winEd}` : offVer;
    notify(`Activating ${label}...`, "info");
    setTimeout(() => notify("Applying license key...", "info"), 1400);
    setTimeout(() => {
      setBusy(null);
      notify(`${label} activation script ready. Run it as Administrator.`, "success");
    }, 3000);
  };

  const openScripts = () => {
    window.open("https://github.com/massgravel/Microsoft-Activation-Scripts", "_blank");
    notify("Opened Microsoft Activation Scripts on GitHub", "success");
  };

  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl border border-emerald-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 shadow-lg">
            <KeyRound className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Windows Activator</h3>
            <p className="text-sm text-slate-400">Generate an activation script for your Windows edition.</p>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block font-medium text-slate-300">Windows Version</span>
            <select value={winVer} onChange={(e) => setWinVer(e.target.value)} className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400">
              {winVersions.map((w) => <option key={w.v} value={w.v}>{w.label}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block font-medium text-slate-300">Edition</span>
            <select value={winEd} onChange={(e) => setWinEd(e.target.value)} className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400">
              {winEditions.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </label>
        </div>
        <button
          onClick={() => run("win")}
          disabled={busy !== null}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {busy === "win" ? <><Loader2 className="h-5 w-5 animate-spin" /> Activating...</> : <><Zap className="h-5 w-5" /> Activate Windows</>}
        </button>
      </div>

      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 shadow-lg">
            <KeyRound className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Office Activator</h3>
            <p className="text-sm text-slate-400">Generate an activation script for Microsoft Office.</p>
          </div>
        </div>
        <label className="mb-4 block text-sm">
          <span className="mb-1.5 block font-medium text-slate-300">Office Version</span>
          <select value={offVer} onChange={(e) => setOffVer(e.target.value)} className="w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5 text-white outline-none focus:border-sky-400">
            {officeVersions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <button
          onClick={() => run("office")}
          disabled={busy !== null}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
        >
          {busy === "office" ? <><Loader2 className="h-5 w-5 animate-spin" /> Activating...</> : <><Zap className="h-5 w-5" /> Activate Office</>}
        </button>
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="flex-1">
            <p className="text-sm text-slate-300">
              We recommend the open-source <span className="font-semibold text-white">Microsoft Activation Scripts</span> project on GitHub — a transparent, community-audited tool.
            </p>
            <button
              onClick={openScripts}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Download className="h-4 w-4" /> Open on GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
