import { useCallback, useEffect, useRef, useState } from "react";
import * as Tesseract from "tesseract.js";
import {
  ScanText, Upload, Loader2, Download, Trash2, Copy, Check,
  Bold, Italic, Underline, Type, Palette, FileText, Image as ImageIcon,
} from "lucide-react";
import { useToast } from "./Toast";

type GalleryImage = {
  id: string;
  name: string;
  dataUrl: string;
  extracted: string;
  scanned: boolean;
};

const langs = [
  { v: "eng", label: "English" },
  { v: "urd", label: "Urdu" },
  { v: "ara", label: "Arabic" },
  { v: "hin", label: "Hindi" },
  { v: "chi_sim", label: "Chinese (Simplified)" },
  { v: "spa", label: "Spanish" },
  { v: "fra", label: "French" },
  { v: "deu", label: "German" },
];

export function OcrStudio() {
  const { notify } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lang, setLang] = useState("eng");
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [textColor, setTextColor] = useState("#e7eaf6");

  const active = images.find((i) => i.id === activeId) ?? null;

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const arr = Array.from(list).filter((f) => f.type.startsWith("image/"));
    arr.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img: GalleryImage = {
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          dataUrl: reader.result as string,
          extracted: "",
          scanned: false,
        };
        setImages((prev) => {
          const next = [...prev, img];
          if (!activeId) setActiveId(img.id);
          return next;
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const runOcr = useCallback(async (img: GalleryImage) => {
    setScanning(true);
    setProgress(0);
    try {
      const result = await Tesseract.recognize(img.dataUrl, lang, {
        logger: (m: { status: string; progress: number }) => {
          if (m.status === "recognizing text") {
            setProgress(Math.round(m.progress * 100));
          }
        },
      });
      const text = result.data.text.trim();
      setImages((prev) => prev.map((i) => (i.id === img.id ? { ...i, extracted: text, scanned: true } : i)));
      if (editorRef.current) editorRef.current.innerText = text;
      notify(`OCR complete — ${text.length} characters extracted`, "success");
    } catch {
      notify("OCR failed. Try a clearer image.", "error");
    } finally {
      setScanning(false);
    }
  }, [lang, notify]);

  const scanActive = () => {
    if (active) runOcr(active);
  };

  const scanAll = async () => {
    for (const img of images) {
      if (!img.scanned) await runOcr(img);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const next = prev.filter((i) => i.id !== id);
      if (id === activeId) setActiveId(next[0]?.id ?? null);
      return next;
    });
  };

  const exec = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
  };

  const onEditorInput = () => {
    if (!activeId || !editorRef.current) return;
    const text = editorRef.current.innerText;
    setImages((prev) => prev.map((i) => (i.id === activeId ? { ...i, extracted: text } : i)));
  };

  const downloadText = () => {
    const text = editorRef.current?.innerText ?? "";
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active?.name ?? "ocr"}-extracted.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Text file downloaded", "success");
  };

  const downloadPdf = () => {
    const text = editorRef.current?.innerText ?? "";
    const html = `<html><head><meta charset="utf-8"></head><body><pre style="font-family:monospace;font-size:${fontSize}px;color:${textColor};white-space:pre-wrap;">${text.replace(/</g, "&lt;")}</pre></body></html>`;
    const blob = new Blob([html], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active?.name ?? "ocr"}-extracted.pdf`;
    a.click();
    URL.revokeObjectURL(url);
    notify("PDF downloaded", "success");
  };

  const copyText = async () => {
    const text = editorRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      notify("Copied to clipboard", "success");
    } catch {
      notify("Copy failed", "error");
    }
  };

  useEffect(() => {
    if (active && editorRef.current) {
      editorRef.current.innerText = active.extracted;
    }
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-5">
      {/* Upload + controls */}
      <div className="glass rounded-2xl border border-sky-500/20 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 shadow-lg">
              <ScanText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">OCR Document Scanner</h3>
              <p className="text-xs text-slate-400">Upload any image, screenshot, or scanned document — extract editable text.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400">Language</label>
            <select value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg border border-white/10 bg-ink-800 px-3 py-1.5 text-sm text-white outline-none focus:border-sky-400">
              {langs.map((l) => <option key={l.v} value={l.v}>{l.label}</option>)}
            </select>
          </div>
        </div>

        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
          className="cursor-pointer rounded-xl border-2 border-dashed border-white/15 p-6 text-center transition-all hover:border-sky-400/50 hover:bg-white/[0.03]"
        >
          <Upload className="mx-auto mb-2 h-8 w-8 text-slate-400" />
          <p className="text-sm font-semibold text-white">Click or drag images here</p>
          <p className="text-xs text-slate-500">PNG, JPG, screenshots, scanned diplomas — multi-language OCR</p>
          <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
        </div>

        {images.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={scanAll} disabled={scanning} className="rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-105 disabled:opacity-50">
              {scanning ? "Scanning..." : "Scan All"}
            </button>
            <span className="self-center text-xs text-slate-500">{images.length} image(s) loaded</span>
          </div>
        )}
      </div>

      {images.length > 0 && (
        <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
          {/* Gallery */}
          <div className="glass rounded-2xl p-4">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><ImageIcon className="h-4 w-4 text-sky-400" /> Gallery</h4>
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {images.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setActiveId(img.id)}
                  className={`group relative cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${img.id === activeId ? "border-sky-400" : "border-white/10 hover:border-white/30"}`}
                >
                  <img src={img.dataUrl} alt={img.name} className="h-28 w-full object-cover" />
                  <div className="flex items-center justify-between px-2 py-1.5">
                    <span className="truncate text-xs text-slate-300">{img.name}</span>
                    {img.scanned && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}
                    className="absolute right-1 top-1 rounded bg-black/60 p-1 text-rose-400 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Editor */}
          <div className="glass rounded-2xl p-5">
            {active ? (
              <>
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-white"><FileText className="h-4 w-4 text-sky-400" /> {active.name}</h4>
                  <button
                    onClick={scanActive}
                    disabled={scanning}
                    className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {scanning ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> {progress}%</> : <><ScanText className="h-3.5 w-3.5" /> Extract Text</>}
                  </button>
                </div>

                {scanning && (
                  <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                )}

                <div className="mb-3 flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-2">
                  <button onClick={() => exec("bold")} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Bold"><Bold className="h-4 w-4" /></button>
                  <button onClick={() => exec("italic")} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Italic"><Italic className="h-4 w-4" /></button>
                  <button onClick={() => exec("underline")} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Underline"><Underline className="h-4 w-4" /></button>
                  <div className="mx-1 h-5 w-px bg-white/10" />
                  <label className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-slate-300">
                    <Type className="h-4 w-4" />
                    <input
                      type="number"
                      min={10}
                      max={48}
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="w-12 rounded bg-white/5 px-1 py-0.5 text-xs text-white outline-none"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-slate-300">
                    <Palette className="h-4 w-4" />
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
                    />
                  </label>
                  <div className="mx-1 h-5 w-px bg-white/10" />
                  <button onClick={copyText} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Copy">
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                  <button onClick={downloadText} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Download TXT"><Download className="h-4 w-4" /></button>
                  <button onClick={downloadPdf} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" title="Download PDF"><FileText className="h-4 w-4" /></button>
                </div>

                <div
                  ref={editorRef}
                  contentEditable
                  onInput={onEditorInput}
                  suppressContentEditableWarning
                  className="min-h-[300px] max-h-[500px] overflow-y-auto rounded-xl border border-white/10 bg-black/30 p-4 text-sm leading-relaxed outline-none focus:border-sky-400/50"
                  style={{ fontSize: `${fontSize}px`, color: textColor, lineHeight: 1.6 }}
                />
                {!active.scanned && !scanning && (
                  <p className="mt-2 text-xs text-slate-500">Click "Extract Text" to run OCR on this image.</p>
                )}
              </>
            ) : (
              <div className="grid h-full min-h-[300px] place-items-center text-center">
                <div>
                  <ScanText className="mx-auto mb-3 h-10 w-10 text-slate-600" />
                  <p className="text-sm text-slate-400">Select an image from the gallery to start editing.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
