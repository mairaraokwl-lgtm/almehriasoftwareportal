import { MonitorPlay } from "lucide-react";

export function TeachStudio() {
  return (
    <div className="space-y-4">
      <div className="glass-strong flex flex-wrap items-center gap-3 rounded-2xl p-4">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-sky-500/15 ring-1 ring-sky-400/30">
          <MonitorPlay className="h-5 w-5 text-sky-300" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-white">TeachStudio Pro — Online Class Room</h3>
          <p className="text-xs text-slate-400">
            Lecture record karein, screen share karein, students add karein, live chat aur news ticker — sab kuch aik jagah.
          </p>
        </div>
      </div>
      <div className="glass overflow-hidden rounded-3xl p-1.5">
        <iframe
          src="teachstudio.html"
          title="TeachStudio Pro — Online Class Room"
          className="h-[calc(100vh-160px)] min-h-[620px] w-full rounded-2xl border-0 bg-[#070b14]"
          allow="camera; microphone; display-capture; fullscreen; autoplay"
        />
      </div>
    </div>
  );
}
