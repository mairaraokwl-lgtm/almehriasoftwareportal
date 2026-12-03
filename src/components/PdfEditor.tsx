import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileText, Upload, Download, Loader2, Type, Palette,
  Bold, Italic, Underline, Plus, Trash2, Eye, Save,
  Droplet, RotateCw, RotateCcw, ZoomIn, ZoomOut, Layers,
  ArrowLeft, ArrowRight, LayoutGrid, GripVertical,
} from "lucide-react";
import { useToast } from "./Toast";
import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type TextOverlay = {
  id: string;
  page: number;
  x: number; // percentage 0-100
  y: number;
  text: string;
  fontSize: number;
  color: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  fontFamily: string;
};

type WatermarkRect = {
  id: string;
  page: number;
  x: number; // percentage
  y: number;
  width: number;
  height: number;
};

const fontFamilies = [
  { label: "Helvetica", value: "Helvetica" },
  { label: "Times Roman", value: "Times-Roman" },
  { label: "Courier", value: "Courier" },
];

const colorToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return rgb(r, g, b);
};

export function PdfEditor() {
  const { notify } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfDocRef = useRef<any>(null);
  const pdfBytesRef = useRef<Uint8Array | null>(null);

  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pageWidth, setPageWidth] = useState(800);

  const [overlays, setOverlays] = useState<TextOverlay[]>([]);
  const [watermarks, setWatermarks] = useState<WatermarkRect[]>([]);
  const [selectedOverlayId, setSelectedOverlayId] = useState<string | null>(null);
  const [selectedWmId, setSelectedWmId] = useState<string | null>(null);

  const [tool, setTool] = useState<"select" | "text" | "watermark">("select");
  const [fontSize, setFontSize] = useState(16);
  const [textColor, setTextColor] = useState("#000000");
  const [fontFamily, setFontFamily] = useState("Helvetica");
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [wmColor, setWmColor] = useState("#ffffff");
  const [pageRenderScale, setPageRenderScale] = useState(1.5);
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [rotations, setRotations] = useState<Record<number, number>>({});
  const [showPagePanel, setShowPagePanel] = useState(false);

  const origPageNum = pageOrder[currentPage - 1] !== undefined ? pageOrder[currentPage - 1] + 1 : currentPage;
  const currentOverlays = overlays.filter((o) => o.page === origPageNum);
  const currentWatermarks = watermarks.filter((w) => w.page === origPageNum);

  const renderPage = useCallback(async () => {
    if (!pdfDocRef.current || !canvasRef.current || pageOrder.length === 0) return;
    const origIdx = pageOrder[currentPage - 1];
    if (origIdx === undefined) return;
    const page = await pdfDocRef.current.getPage(origIdx + 1);
    const userRot = rotations[origIdx] || 0;
    const baseRot = page.rotate || 0;
    const viewport = page.getViewport({ scale: pageRenderScale * zoom, rotation: (baseRot + userRot) % 360 });
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.style.width = `${viewport.width / pageRenderScale}px`;
    canvas.style.height = `${viewport.height / pageRenderScale}px`;
    await page.render({ canvasContext: ctx, viewport }).promise;
    setPageWidth(viewport.width / pageRenderScale);
  }, [currentPage, zoom, pageRenderScale, pageOrder, rotations]);

  useEffect(() => {
    if (pdfDocRef.current) renderPage();
  }, [renderPage]);

  const handleFile = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      notify("Please upload a PDF file", "error");
      return;
    }
    setLoading(true);
    setOverlays([]);
    setWatermarks([]);
    setSelectedOverlayId(null);
    setSelectedWmId(null);
    try {
      const buf = await file.arrayBuffer();
      pdfBytesRef.current = new Uint8Array(buf);
      const loadingTask = pdfjsLib.getDocument({ data: buf });
      pdfDocRef.current = await loadingTask.promise;
      setNumPages(pdfDocRef.current.numPages);
      setPageOrder(Array.from({ length: pdfDocRef.current.numPages }, (_, i) => i));
      setRotations({});
      setShowPagePanel(false);
      setCurrentPage(1);
      setFileName(file.name);
      notify(`Loaded "${file.name}" — ${pdfDocRef.current.numPages} pages`, "success");
    } catch {
      notify("Failed to load PDF. It may be corrupted or encrypted.", "error");
    } finally {
      setLoading(false);
    }
  };

  const getPct = (e: React.MouseEvent | React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) };
  };

  const onCanvasClick = (e: React.MouseEvent) => {
    if (tool === "text") {
      const { x, y } = getPct(e);
      const id = `txt-${Date.now()}`;
      const ov: TextOverlay = {
        id, page: origPageNum, x, y,
        text: "New text", fontSize, color: textColor,
        bold, italic, underline, fontFamily,
      };
      setOverlays((prev) => [...prev, ov]);
      setSelectedOverlayId(id);
      setSelectedWmId(null);
      setTool("select");
    } else if (tool === "watermark") {
      const { x, y } = getPct(e);
      const id = `wm-${Date.now()}`;
      const wm: WatermarkRect = {
        id, page: origPageNum, x: x - 10, y: y - 5, width: 20, height: 10,
      };
      setWatermarks((prev) => [...prev, wm]);
      setSelectedWmId(id);
      setSelectedOverlayId(null);
      setTool("select");
    } else {
      setSelectedOverlayId(null);
      setSelectedWmId(null);
    }
  };

  const updateOverlay = (id: string, patch: Partial<TextOverlay>) => {
    setOverlays((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };

  const updateWatermark = (id: string, patch: Partial<WatermarkRect>) => {
    setWatermarks((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  };

  const deleteOverlay = (id: string) => {
    setOverlays((prev) => prev.filter((o) => o.id !== id));
    if (selectedOverlayId === id) setSelectedOverlayId(null);
  };

  const deleteWatermark = (id: string) => {
    setWatermarks((prev) => prev.filter((w) => w.id !== id));
    if (selectedWmId === id) setSelectedWmId(null);
  };

  const removeAllWatermarks = () => {
    setWatermarks([]);
    setSelectedWmId(null);
    notify("All watermark covers removed", "info");
  };

  const removeTextOverlays = () => {
    setOverlays([]);
    setSelectedOverlayId(null);
    notify("All text overlays removed", "info");
  };

  const applyToSelected = (patch: Partial<TextOverlay>) => {
    if (selectedOverlayId) updateOverlay(selectedOverlayId, patch);
  };

  const selectedOverlay = overlays.find((o) => o.id === selectedOverlayId);
  const selectedWm = watermarks.find((w) => w.id === selectedWmId);

  // Dragging logic
  const dragRef = useRef<{ id: string; type: "text" | "wm"; offsetX: number; offsetY: number } | null>(null);

  const onItemPointerDown = (e: React.PointerEvent, id: string, type: "text" | "wm") => {
    e.stopPropagation();
    if (type === "text") setSelectedOverlayId(id);
    else setSelectedWmId(id);
    const { x, y } = getPct(e);
    const item = type === "text"
      ? overlays.find((o) => o.id === id)
      : watermarks.find((w) => w.id === id);
    if (!item) return;
    dragRef.current = { id, type, offsetX: x - item.x, offsetY: y - item.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onItemPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const { x, y } = getPct(e);
    const { id, type, offsetX, offsetY } = dragRef.current;
    const nx = Math.max(0, Math.min(95, x - offsetX));
    const ny = Math.max(0, Math.min(95, y - offsetY));
    if (type === "text") updateOverlay(id, { x: nx, y: ny });
    else updateWatermark(id, { x: nx, y: ny });
  };

  const onItemPointerUp = () => { dragRef.current = null; };

  const movePage = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= pageOrder.length) return;
    setPageOrder((prev) => {
      const next = [...prev];
      const [item] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, item);
      return next;
    });
  };

  const rotatePage = (displayIdx: number, delta: number) => {
    const origIdx = pageOrder[displayIdx];
    if (origIdx === undefined) return;
    setRotations((prev) => ({
      ...prev,
      [origIdx]: ((prev[origIdx] || 0) + delta + 360) % 360,
    }));
  };

  const deletePage = (displayIdx: number) => {
    if (pageOrder.length <= 1) {
      notify("Cannot delete the last remaining page", "error");
      return;
    }
    const origIdx = pageOrder[displayIdx];
    setPageOrder((prev) => prev.filter((_, i) => i !== displayIdx));
    setOverlays((prev) => prev.filter((o) => o.page !== origIdx + 1));
    setWatermarks((prev) => prev.filter((w) => w.page !== origIdx + 1));
    setSelectedOverlayId(null);
    setSelectedWmId(null);
    const newLen = pageOrder.length - 1;
    setCurrentPage((p) => {
      if (displayIdx + 1 < p) return p - 1;
      if (displayIdx + 1 === p) return Math.max(1, Math.min(p, newLen));
      return p;
    });
    notify(`Page ${displayIdx + 1} deleted`, "info");
  };

  const savePdf = async () => {
    if (!pdfBytesRef.current) {
      notify("No PDF loaded", "error");
      return;
    }
    setSaving(true);
    try {
      const srcDoc = await PDFDocument.load(pdfBytesRef.current);
      const outDoc = await PDFDocument.create();

      for (const origIdx of pageOrder) {
        const [copied] = await outDoc.copyPages(srcDoc, [origIdx]);
        const userRot = rotations[origIdx] || 0;
        if (userRot) {
          const current = copied.getRotation().angle;
          copied.setRotation(degrees((current + userRot) % 360));
        }
        outDoc.addPage(copied);
      }

      const origToNew: Record<number, number> = {};
      pageOrder.forEach((origIdx, displayIdx) => { origToNew[origIdx] = displayIdx; });

      const pages = outDoc.getPages();
      const fontCache: Record<string, any> = {};
      const getFont = async (name: string) => {
        if (fontCache[name]) return fontCache[name];
        let f;
        if (name === "Times-Roman") f = await outDoc.embedFont(StandardFonts.TimesRoman);
        else if (name === "Courier") f = await outDoc.embedFont(StandardFonts.Courier);
        else f = await outDoc.embedFont(StandardFonts.Helvetica);
        fontCache[name] = f;
        return f;
      };

      // Draw watermark covers (white / colored rectangles over watermarks)
      for (const wm of watermarks) {
        const newIdx = origToNew[wm.page - 1];
        if (newIdx === undefined) continue;
        const page = pages[newIdx];
        if (!page) continue;
        const { width, height } = page.getSize();
        const c = colorToRgb(wmColor);
        page.drawRectangle({
          x: (wm.x / 100) * width,
          y: height - (wm.y / 100) * height - (wm.height / 100) * height,
          width: (wm.width / 100) * width,
          height: (wm.height / 100) * height,
          color: c,
        });
      }

      // Draw text overlays
      for (const ov of overlays) {
        const newIdx = origToNew[ov.page - 1];
        if (newIdx === undefined) continue;
        const page = pages[newIdx];
        if (!page) continue;
        const { width, height } = page.getSize();
        const font = await getFont(ov.fontFamily);
        let text = ov.text;
        let fontToUse = font;
        if (ov.bold && ov.italic) {
          if (ov.fontFamily === "Times-Roman") fontToUse = await outDoc.embedFont(StandardFonts.TimesRomanBoldItalic);
          else if (ov.fontFamily === "Courier") fontToUse = await outDoc.embedFont(StandardFonts.CourierBoldOblique);
          else fontToUse = await outDoc.embedFont(StandardFonts.HelveticaBoldOblique);
        } else if (ov.bold) {
          if (ov.fontFamily === "Times-Roman") fontToUse = await outDoc.embedFont(StandardFonts.TimesRomanBold);
          else if (ov.fontFamily === "Courier") fontToUse = await outDoc.embedFont(StandardFonts.CourierBold);
          else fontToUse = await outDoc.embedFont(StandardFonts.HelveticaBold);
        } else if (ov.italic) {
          if (ov.fontFamily === "Times-Roman") fontToUse = await outDoc.embedFont(StandardFonts.TimesRomanItalic);
          else if (ov.fontFamily === "Courier") fontToUse = await outDoc.embedFont(StandardFonts.CourierOblique);
          else fontToUse = await outDoc.embedFont(StandardFonts.HelveticaOblique);
        }

        const pdfFontSize = ov.fontSize * 2;
        const lines = text.split("\n");
        const lineHeight = pdfFontSize * 1.3;
        const startX = (ov.x / 100) * width;
        const startY = height - (ov.y / 100) * height - pdfFontSize;

        lines.forEach((line, i) => {
          page.drawText(line, {
            x: startX,
            y: startY - i * lineHeight,
            size: pdfFontSize,
            font: fontToUse,
            color: colorToRgb(ov.color),
          });
        });

        if (ov.underline) {
          const longestLine = lines.reduce((a, b) => (b.length > a.length ? b : a), "");
          const textWidth = fontToUse.widthOfTextAtSize(longestLine, pdfFontSize);
          lines.forEach((_, i) => {
            page.drawLine({
              start: { x: startX, y: startY - i * lineHeight - 2 },
              end: { x: startX + textWidth, y: startY - i * lineHeight - 2 },
              thickness: 1,
              color: colorToRgb(ov.color),
            });
          });
        }
      }

      const savedBytes = await outDoc.save();
      const blob = new Blob([savedBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName.replace(/\.pdf$/i, "") + "-edited.pdf";
      a.click();
      URL.revokeObjectURL(url);
      notify("PDF saved and downloaded", "success");
    } catch (err) {
      console.error(err);
      notify("Failed to save PDF", "error");
    } finally {
      setSaving(false);
    }
  };

  if (!pdfDocRef.current && !loading) {
    return (
      <div className="space-y-5">
        <div className="glass rounded-2xl border border-sky-500/20 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 shadow-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">PDF Editor & Watermark Remover</h3>
              <p className="text-xs text-slate-400">Upload any PDF — edit text, change font style/size/color, remove watermarks, and download.</p>
            </div>
          </div>
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f); }}
            className="cursor-pointer rounded-xl border-2 border-dashed border-white/15 p-8 text-center transition-all hover:border-sky-400/50 hover:bg-white/[0.03]"
          >
            <Upload className="mx-auto mb-3 h-10 w-10 text-slate-400" />
            <p className="text-sm font-semibold text-white">Click or drag a PDF here</p>
            <p className="text-xs text-slate-500">Upload any PDF to start editing — text, fonts, colors, watermark removal</p>
            <input ref={inputRef} type="file" accept=".pdf,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/20 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 shadow-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{fileName || "PDF Editor"}</h3>
              <p className="text-xs text-slate-400">{pageOrder.length} pages — viewing page {currentPage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Upload className="h-3.5 w-3.5" /> New PDF
            </button>
            <button
              onClick={savePdf}
              disabled={saving}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-emerald-500 px-4 py-2 text-xs font-bold text-white transition-all hover:scale-105 disabled:opacity-50"
            >
              {saving ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...</> : <><Download className="h-3.5 w-3.5" /> Save PDF</>}
            </button>
            <input ref={inputRef} type="file" accept=".pdf,application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="glass rounded-2xl p-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Tools */}
          <div className="flex gap-1 rounded-lg bg-white/5 p-1">
            <button onClick={() => setTool("select")} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${tool === "select" ? "bg-sky-500 text-white" : "text-slate-300 hover:text-white"}`}>
              <Eye className="h-3.5 w-3.5" /> Select
            </button>
            <button onClick={() => setTool("text")} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${tool === "text" ? "bg-sky-500 text-white" : "text-slate-300 hover:text-white"}`}>
              <Type className="h-3.5 w-3.5" /> Add Text
            </button>
            <button onClick={() => setTool("watermark")} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${tool === "watermark" ? "bg-rose-500 text-white" : "text-slate-300 hover:text-white"}`}>
              <Droplet className="h-3.5 w-3.5" /> Watermark Cover
            </button>
          </div>

          <div className="h-6 w-px bg-white/10" />

          {/* Font family */}
          <select
            value={fontFamily}
            onChange={(e) => { setFontFamily(e.target.value); applyToSelected({ fontFamily: e.target.value }); }}
            className="rounded-lg border border-white/10 bg-ink-800 px-2 py-1.5 text-xs text-white outline-none"
          >
            {fontFamilies.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>

          {/* Font size */}
          <label className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1.5 text-slate-300">
            <Type className="h-3.5 w-3.5" />
            <input
              type="number" min={8} max={72}
              value={fontSize}
              onChange={(e) => { const v = Number(e.target.value); setFontSize(v); applyToSelected({ fontSize: v }); }}
              className="w-10 rounded bg-white/5 px-1 py-0.5 text-xs text-white outline-none"
            />
          </label>

          {/* Color */}
          <label className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1.5 text-slate-300">
            <Palette className="h-3.5 w-3.5" />
            <input
              type="color" value={textColor}
              onChange={(e) => { setTextColor(e.target.value); applyToSelected({ color: e.target.value }); }}
              className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent"
            />
          </label>

          {/* Bold / Italic / Underline */}
          <button onClick={() => { const v = !bold; setBold(v); applyToSelected({ bold: v }); }} className={`rounded-lg p-2 ${bold ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => { const v = !italic; setItalic(v); applyToSelected({ italic: v }); }} className={`rounded-lg p-2 ${italic ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => { const v = !underline; setUnderline(v); applyToSelected({ underline: v }); }} className={`rounded-lg p-2 ${underline ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
            <Underline className="h-3.5 w-3.5" />
          </button>

          <div className="h-6 w-px bg-white/10" />

          {/* Watermark cover color */}
          <label className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1.5 text-slate-300">
            <Droplet className="h-3.5 w-3.5" /> Cover
            <input type="color" value={wmColor} onChange={(e) => setWmColor(e.target.value)} className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent" />
          </label>

          <div className="h-6 w-px bg-white/10" />

          {/* Clear buttons */}
          <button onClick={removeAllWatermarks} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/10">
            <Trash2 className="h-3.5 w-3.5" /> Clear Covers
          </button>
          <button onClick={removeTextOverlays} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/10">
            <Trash2 className="h-3.5 w-3.5" /> Clear Text
          </button>

          <div className="h-6 w-px bg-white/10" />

          {/* Page management toggle */}
          <button onClick={() => setShowPagePanel((v) => !v)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${showPagePanel ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
            <LayoutGrid className="h-3.5 w-3.5" /> Pages
          </button>
        </div>
      </div>

      {/* Page management panel */}
      {showPagePanel && (
        <div className="glass rounded-2xl border border-sky-500/20 p-4 animate-fade-up">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><LayoutGrid className="h-4 w-4 text-sky-400" /> Page Management — {pageOrder.length} pages</h4>
          <div className="flex flex-wrap gap-3">
            {pageOrder.map((origIdx, displayIdx) => {
              const rot = rotations[origIdx] || 0;
              const isActive = displayIdx + 1 === currentPage;
              return (
                <div
                  key={origIdx}
                  onClick={() => { setCurrentPage(displayIdx + 1); setSelectedOverlayId(null); setSelectedWmId(null); }}
                  className={`group relative cursor-pointer rounded-xl border-2 p-3 transition-all ${isActive ? "border-sky-400 bg-sky-500/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"}`}
                  style={{ width: "140px" }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`text-xs font-bold ${isActive ? "text-sky-300" : "text-slate-300"}`}>Page {displayIdx + 1}</span>
                    <GripVertical className="h-3 w-3 text-slate-600" />
                  </div>
                  <div
                    className="mb-2 grid place-items-center rounded-lg bg-white/5"
                    style={{ height: "80px", transform: rot ? `rotate(${rot}deg)` : undefined, transition: "transform 0.3s" }}
                  >
                    <FileText className="h-8 w-8 text-slate-500" />
                  </div>
                  {rot !== 0 && (
                    <span className="absolute right-2 top-7 rounded bg-amber-500/20 px-1 py-0.5 text-[9px] font-bold text-amber-300">{rot}°</span>
                  )}
                  <div className="flex items-center justify-between gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); movePage(displayIdx, displayIdx - 1); }}
                      disabled={displayIdx === 0}
                      className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-20"
                      title="Move left"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex gap-0.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); rotatePage(displayIdx, 270); }}
                        className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                        title="Rotate left"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); rotatePage(displayIdx, 90); }}
                        className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                        title="Rotate right"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); movePage(displayIdx, displayIdx + 1); }}
                      disabled={displayIdx === pageOrder.length - 1}
                      className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-20"
                      title="Move right"
                    >
                        <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); deletePage(displayIdx); }}
                    className="mt-1 w-full rounded-lg bg-rose-500/10 py-1 text-[10px] font-semibold text-rose-300 opacity-0 transition-opacity hover:bg-rose-500/20 group-hover:opacity-100"
                  >
                    <Trash2 className="mr-1 inline h-3 w-3" /> Delete
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Page navigation + zoom */}
      <div className="glass flex items-center justify-between gap-3 rounded-2xl p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-30 hover:bg-white/20"
          >
            Prev
          </button>
          <span className="text-xs text-slate-300">{currentPage} / {pageOrder.length}</span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(pageOrder.length, p + 1))}
            disabled={currentPage >= pageOrder.length}
            className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-30 hover:bg-white/20"
          >
            Next
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))} className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"><ZoomOut className="h-4 w-4" /></button>
          <span className="text-xs text-slate-300">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(3, z + 0.25))} className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"><ZoomIn className="h-4 w-4" /></button>
        </div>
      </div>

      {/* PDF Canvas + overlays */}
      {loading ? (
        <div className="glass grid place-items-center rounded-2xl p-16">
          <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
          <p className="mt-3 text-sm text-slate-400">Loading PDF...</p>
        </div>
      ) : (
        <div ref={containerRef} className="glass relative overflow-auto rounded-2xl p-4">
          <div className="relative mx-auto" style={{ width: pageWidth }}>
            <canvas
              ref={canvasRef}
              onClick={onCanvasClick}
              className="block w-full rounded-lg border border-white/10 bg-white shadow-lg"
            />
            {/* Watermark covers */}
            {currentWatermarks.map((wm) => (
              <div
                key={wm.id}
                onPointerDown={(e) => onItemPointerDown(e, wm.id, "wm")}
                onPointerMove={onItemPointerMove}
                onPointerUp={onItemPointerUp}
                onClick={(e) => { e.stopPropagation(); setSelectedWmId(wm.id); setSelectedOverlayId(null); }}
                className="absolute cursor-move border-2"
                style={{
                  left: `${wm.x}%`, top: `${wm.y}%`,
                  width: `${wm.width}%`, height: `${wm.height}%`,
                  backgroundColor: wmColor,
                  borderColor: selectedWmId === wm.id ? "#0ea5e9" : "rgba(244,63,94,0.5)",
                  borderStyle: "dashed",
                }}
              >
                {selectedWmId === wm.id && (
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteWatermark(wm.id); }}
                    className="absolute -right-2 -top-2 rounded-full bg-rose-500 p-0.5 text-white shadow"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
            {/* Text overlays */}
            {currentOverlays.map((ov) => (
              <div
                key={ov.id}
                onPointerDown={(e) => onItemPointerDown(e, ov.id, "text")}
                onPointerMove={onItemPointerMove}
                onPointerUp={onItemPointerUp}
                onClick={(e) => { e.stopPropagation(); setSelectedOverlayId(ov.id); setSelectedWmId(null); }}
                className="absolute cursor-move"
                style={{
                  left: `${ov.x}%`, top: `${ov.y}%`,
                  fontSize: `${ov.fontSize * zoom}px`,
                  color: ov.color,
                  fontWeight: ov.bold ? "bold" : "normal",
                  fontStyle: ov.italic ? "italic" : "normal",
                  textDecoration: ov.underline ? "underline" : "none",
                  fontFamily: ov.fontFamily === "Times-Roman" ? "'Times New Roman', serif" : ov.fontFamily === "Courier" ? "monospace" : "sans-serif",
                  whiteSpace: "pre-wrap",
                  textShadow: "0 0 1px rgba(0,0,0,0.1)",
                  outline: selectedOverlayId === ov.id ? "1px dashed #0ea5e9" : "none",
                  padding: "2px 4px",
                  minWidth: "20px",
                  lineHeight: 1.3,
                }}
              >
                {ov.text || " "}
                {selectedOverlayId === ov.id && (
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteOverlay(ov.id); }}
                    className="absolute -right-2 -top-2 rounded-full bg-rose-500 p-0.5 text-white shadow"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Text editor panel for selected text */}
      {selectedOverlay && (
        <div className="glass rounded-2xl border border-sky-500/30 p-4 animate-fade-up">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Layers className="h-4 w-4 text-sky-400" /> Edit Text Layer</h4>
          <textarea
            value={selectedOverlay.text}
            onChange={(e) => updateOverlay(selectedOverlay.id, { text: e.target.value })}
            rows={2}
            placeholder="Type your text here..."
            className="mb-3 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-white outline-none focus:border-sky-400/50"
          />
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-1.5 text-xs text-slate-300">
              Size:
              <input type="number" min={8} max={72} value={selectedOverlay.fontSize}
                onChange={(e) => updateOverlay(selectedOverlay.id, { fontSize: Number(e.target.value) })}
                className="w-14 rounded bg-white/5 px-1 py-1 text-white outline-none" />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-slate-300">
              Color:
              <input type="color" value={selectedOverlay.color}
                onChange={(e) => updateOverlay(selectedOverlay.id, { color: e.target.value })}
                className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent" />
            </label>
            <select value={selectedOverlay.fontFamily}
              onChange={(e) => updateOverlay(selectedOverlay.id, { fontFamily: e.target.value })}
              className="rounded-lg border border-white/10 bg-ink-800 px-2 py-1 text-xs text-white outline-none">
              {fontFamilies.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>
            <button onClick={() => updateOverlay(selectedOverlay.id, { bold: !selectedOverlay.bold })}
              className={`rounded-lg p-2 ${selectedOverlay.bold ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300"}`}>
              <Bold className="h-3.5 w-3.5" />
            </button>
            <button onClick={() => updateOverlay(selectedOverlay.id, { italic: !selectedOverlay.italic })}
              className={`rounded-lg p-2 ${selectedOverlay.italic ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300"}`}>
              <Italic className="h-3.5 w-3.5" />
            </button>
            <button onClick={() => updateOverlay(selectedOverlay.id, { underline: !selectedOverlay.underline })}
              className={`rounded-lg p-2 ${selectedOverlay.underline ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300"}`}>
              <Underline className="h-3.5 w-3.5" />
            </button>
            <button onClick={() => deleteOverlay(selectedOverlay.id)}
              className="flex items-center gap-1 rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20">
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
        </div>
      )}

      {/* Selected watermark controls */}
      {selectedWm && (
        <div className="glass rounded-2xl border border-rose-500/30 p-4 animate-fade-up">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Droplet className="h-4 w-4 text-rose-400" /> Watermark Cover</h4>
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-1.5 text-xs text-slate-300">
              Width %:
              <input type="number" min={1} max={100} value={Math.round(selectedWm.width)}
                onChange={(e) => updateWatermark(selectedWm.id, { width: Number(e.target.value) })}
                className="w-14 rounded bg-white/5 px-1 py-1 text-white outline-none" />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-slate-300">
              Height %:
              <input type="number" min={1} max={100} value={Math.round(selectedWm.height)}
                onChange={(e) => updateWatermark(selectedWm.id, { height: Number(e.target.value) })}
                className="w-14 rounded bg-white/5 px-1 py-1 text-white outline-none" />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-slate-300">
              Cover color:
              <input type="color" value={wmColor}
                onChange={(e) => setWmColor(e.target.value)}
                className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent" />
            </label>
            <button onClick={() => deleteWatermark(selectedWm.id)}
              className="flex items-center gap-1 rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20">
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="glass rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
        <div className="flex items-start gap-2">
          <Plus className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div className="text-xs text-slate-300">
            <p className="font-semibold text-amber-300 mb-1">How to use:</p>
            <ul className="space-y-1 text-slate-400">
              <li><b className="text-white">Add Text:</b> Click "Add Text", then click on the PDF where you want text. Edit content in the panel below.</li>
              <li><b className="text-white">Remove Watermark:</b> Click "Watermark Cover", then click over the watermark. Resize the cover box to hide it. Use a matching cover color.</li>
              <li><b className="text-white">Edit Text:</b> Click any text layer to select it. Change font, size, color, bold/italic/underline in the panel below.</li>
              <li><b className="text-white">Pages:</b> Click "Pages" to open the page panel — reorder pages (left/right arrows), rotate (90° clockwise or counter-clockwise), or delete pages.</li>
              <li><b className="text-white">Save:</b> Click "Save PDF" to download your edited PDF with all changes applied.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
