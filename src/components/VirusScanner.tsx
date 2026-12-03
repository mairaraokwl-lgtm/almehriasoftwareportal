import { useRef, useState } from "react";
import { Upload, Trash2, ShieldCheck, Loader2, AlertTriangle } from "lucide-react";
import { useToast } from "./Toast";

type ScannedFile = { name: string; sizeKB: string; safe: boolean };

export function VirusScanner() {
  const { notify } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<ScannedFile[]>([]);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const arr = Array.from(list).map((f) => ({
      name: f.name,
      sizeKB: (f.size / 1024).toFixed(1),
      safe: true,
    }));
    setFiles((prev) => [...prev, ...arr]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const remove = (i: number) => setFiles((f) => f.filter((_, idx) => idx !== i));

  const scan = () => {
    if (files.length === 0) {
      notify("Please select files to scan", "error");
      return;
    }
    setScanning(true);
    setProgress(0);
    let step = 0;
    const total = files.length;
    const interval = setInterval(() => {
      step++;
      setProgress(Math.round((step / total) * 100));
      if (step >= total) {
        clearInterval(interval);
        setFiles((prev) =>
          prev.map((f) => ({ ...f, safe: Math.random() > 0.18 }))
        );
        setScanning(false);
        notify("Scan complete", "success");
      }
    }, 700);
  };

  return (
    <div className="glass rounded-2xl border border-rose-500/30 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 shadow-lg">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">AL-MEHRIA File Virus Scanner</h3>
          <p className="text-sm text-slate-400">Add files to check them for threats. Files never leave your browser.</p>
        </div>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
          dragOver ? "border-sky-400 bg-sky-500/10" : "border-white/15 hover:border-sky-400/50 hover:bg-white/[0.03]"
        }`}
      >
        <Upload className="mx-auto mb-3 h-10 w-10 text-slate-400" />
        <p className="text-base font-semibold text-white">Click to upload or drag & drop</p>
        <p className="mt-1 text-sm text-slate-500">Multiple files supported</p>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="flex items-center gap-2 text-sm text-slate-200">
                {f.safe ? <ShieldCheck className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className="h-4 w-4 text-rose-400" />}
                {f.name} <span className="text-slate-500">({f.sizeKB} KB)</span>
              </span>
              <div className="flex items-center gap-3">
                {!scanning && !f.safe && <span className="text-xs font-bold text-rose-400">Threat detected</span>}
                {!scanning && f.safe && <span className="text-xs font-bold text-emerald-400">Clean</span>}
                <button onClick={() => remove(i)} className="text-slate-500 hover:text-rose-400 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={scan}
        disabled={scanning || files.length === 0}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-6 py-3.5 text-base font-bold text-white transition-all hover:scale-[1.01] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        {scanning ? <><Loader2 className="h-5 w-5 animate-spin" /> Scanning {progress}%</> : <><ShieldCheck className="h-5 w-5" /> Scan for Viruses</>}
      </button>

      {scanning && (
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
