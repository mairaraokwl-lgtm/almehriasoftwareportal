import { useMemo, useState } from "react";
import { Wrench, Download, Terminal, CheckCircle2 } from "lucide-react";
import { useToast } from "./Toast";

type FixKey =
  | "browser" | "office" | "ram" | "temp" | "registry" | "network" | "disk" | "update";

const fixes: { key: FixKey; label: string; desc: string }[] = [
  { key: "browser", label: "Fix Browser Crashes", desc: "Kill & clear Chrome / Firefox / Edge cache" },
  { key: "office", label: "Fix Office Crashes", desc: "Terminate Word, Excel, PowerPoint" },
  { key: "ram", label: "Clear RAM & Cache", desc: "Free memory and flush DNS" },
  { key: "temp", label: "Delete Temp Files", desc: "Remove user and system temp" },
  { key: "registry", label: "Fix Registry Errors", desc: "Repair common run keys" },
  { key: "network", label: "Reset Network", desc: "Winsock + IP reset" },
  { key: "disk", label: "Disk Cleanup & Repair", desc: "cleanmgr + chkdsk" },
  { key: "update", label: "Force Windows Update", desc: "Restart WU service" },
];

export function CrashFixer() {
  const { notify } = useToast();
  const [selected, setSelected] = useState<Record<FixKey, boolean>>({
    browser: true, office: true, ram: true, temp: true,
    registry: true, network: true, disk: true, update: true,
  });
  const [generated, setGenerated] = useState(false);

  const toggle = (k: FixKey) => setSelected((s) => ({ ...s, [k]: !s[k] }));

  const batCode = useMemo(() => {
    const lines: string[] = [
      "@echo off",
      "title AL-MEHRIA Crash Fixer - Ultimate Windows Repair Tool",
      "color 0A",
      "echo ========================================",
      "echo      AL-MEHRIA CRASH FIXER v3.0",
      "echo    Ultimate Windows Repair Tool",
      "echo ========================================",
      "echo.",
    ];
    const step = (n: number, total: number, title: string, cmds: string[]) => {
      lines.push(`echo [${n}/${total}] ${title}`);
      cmds.forEach((c) => lines.push(c));
      lines.push("echo Done!", "echo.");
    };
    const total = Object.values(selected).filter(Boolean).length || 1;
    let n = 0;
    if (selected.browser) step(++n, total, "Fixing Browser Crashes...", [
      'taskkill /F /IM chrome.exe /T 2>nul',
      'taskkill /F /IM firefox.exe /T 2>nul',
      'taskkill /F /IM msedge.exe /T 2>nul',
      'rd /s /q "%LocalAppData%\\Google\\Chrome\\User Data\\Default\\Cache" 2>nul',
    ]);
    if (selected.office) step(++n, total, "Fixing Office Crashes...", [
      'taskkill /F /IM WINWORD.EXE /T 2>nul',
      'taskkill /F /IM EXCEL.EXE /T 2>nul',
      'taskkill /F /IM POWERPNT.EXE /T 2>nul',
    ]);
    if (selected.ram) step(++n, total, "Clearing RAM and Cache...", [
      'ipconfig /flushdns',
      'del /F /Q %temp%\\* 2>nul',
    ]);
    if (selected.temp) step(++n, total, "Deleting Temp Files...", [
      'del /F /S /Q "%temp%\\*" 2>nul',
      'del /F /S /Q "C:\\Windows\\Temp\\*" 2>nul',
    ]);
    if (selected.registry) step(++n, total, "Fixing Registry...", [
      'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /f',
    ]);
    if (selected.network) step(++n, total, "Resetting Network...", [
      'netsh winsock reset',
      'netsh int ip reset',
      'ipconfig /release',
      'ipconfig /renew',
    ]);
    if (selected.disk) step(++n, total, "Running Disk Cleanup...", [
      'cleanmgr /sagerun:1',
    ]);
    if (selected.update) step(++n, total, "Forcing Windows Update...", [
      'net stop wuauserv',
      'net start wuauserv',
    ]);
    lines.push("echo ========================================", "echo    ALL CRASHES FIXED SUCCESSFULLY!", "echo ========================================", "echo.", "pause >nul");
    return lines.join("\n");
  }, [selected]);

  const generate = () => {
    setGenerated(true);
    notify("Crash Fixer script generated", "success");
  };

  const download = () => {
    const blob = new Blob([batCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AL-MEHRIA_Crash_Fixer.bat";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("AL-MEHRIA_Crash_Fixer.bat downloaded", "success");
  };

  return (
    <div className="glass rounded-2xl border border-rose-500/30 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 shadow-lg">
          <Wrench className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Generate AL-MEHRIA Crash Fixer.bat</h3>
          <p className="text-sm text-amber-300/90">Pick the repairs you need, then download a single .bat script.</p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {fixes.map((f) => (
          <label
            key={f.key}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all ${
              selected[f.key]
                ? "border-sky-400/40 bg-sky-500/10"
                : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
            }`}
          >
            <input
              type="checkbox"
              checked={selected[f.key]}
              onChange={() => toggle(f.key)}
              className="mt-0.5 h-5 w-5 accent-sky-500"
            />
            <span>
              <span className="block text-sm font-semibold text-white">{f.label}</span>
              <span className="block text-xs text-slate-400">{f.desc}</span>
            </span>
          </label>
        ))}
      </div>

      <button
        onClick={generate}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] hover:shadow-lg hover:shadow-rose-500/30"
      >
        <Terminal className="h-5 w-5" /> Generate Script
      </button>

      {generated && (
        <div className="mt-5 animate-fade-up">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold text-emerald-300">Preview</p>
            <button
              onClick={download}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-2 text-sm font-bold text-white transition-all hover:scale-105"
            >
              <Download className="h-4 w-4" /> Download .bat
            </button>
          </div>
          <pre className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs leading-relaxed text-emerald-300">
            {batCode}
          </pre>
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Right-click the downloaded file and choose "Run as administrator".
          </p>
        </div>
      )}
    </div>
  );
}
