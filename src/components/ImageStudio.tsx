import { useCallback, useEffect, useRef, useState } from "react";
import {
  ImagePlus, Upload, Trash2, Download, Share2, Undo2,
  Sun, Contrast, Droplet, Crop, Brush, Type, Eraser, RotateCw,
} from "lucide-react";
import { useToast } from "./Toast";

type GalleryItem = {
  id: string;
  name: string;
  dataUrl: string;
  width: number;
  height: number;
};

const filters = [
  { id: "none", label: "Original", css: "none" },
  { id: "grayscale", label: "B&W", css: "grayscale(1)" },
  { id: "sepia", label: "Sepia", css: "sepia(0.8)" },
  { id: "bright", label: "Bright", css: "brightness(1.3)" },
  { id: "warm", label: "Warm", css: "sepia(0.3) saturate(1.5) hue-rotate(-10deg)" },
  { id: "cool", label: "Cool", css: "hue-rotate(180deg) saturate(0.8)" },
  { id: "vivid", label: "Vivid", css: "saturate(2) contrast(1.2)" },
  { id: "vintage", label: "Vintage", css: "sepia(0.5) contrast(0.9) brightness(0.95)" },
];

const drawColors = ["#ffffff", "#000000", "#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"];

export function ImageStudio() {
  const { notify } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filterIdx, setFilterIdx] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [drawMode, setDrawMode] = useState(false);
  const [drawColor, setDrawColor] = useState("#3b82f6");
  const [brushSize, setBrushSize] = useState(4);
  const [textMode, setTextMode] = useState(false);
  const [textValue, setTextValue] = useState("");
  const drawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  const active = items.find((i) => i.id === activeId) ?? null;

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    Array.from(list).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const item: GalleryItem = {
            id: `${Date.now()}-${Math.random()}`,
            name: file.name,
            dataUrl: reader.result as string,
            width: img.naturalWidth,
            height: img.naturalHeight,
          };
          setItems((prev) => {
            const next = [...prev, item];
            if (!activeId) setActiveId(item.id);
            return next;
          });
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      if (id === activeId) setActiveId(next[0]?.id ?? null);
      return next;
    });
  };

  const drawToCanvas = useCallback(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = new Image();
    img.onload = () => {
      const maxW = 700;
      const scale = Math.min(1, maxW / img.naturalWidth);
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.filter = `${filters[filterIdx].css} brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.filter = "none";
      historyRef.current = [];
      saveHistory();
    };
    img.src = active.dataUrl;
  }, [active, filterIdx, brightness, contrast, saturation]);

  const saveHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 20) historyRef.current.shift();
  };

  const undo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (historyRef.current.length > 1) {
      historyRef.current.pop();
      const prev = historyRef.current[historyRef.current.length - 1];
      ctx.putImageData(prev, 0, 0);
      notify("Undo", "info");
    }
  };

  useEffect(() => {
    drawToCanvas();
  }, [activeId, filterIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    drawToCanvas();
  }, [brightness, contrast, saturation]); // eslint-disable-line react-hooks/exhaustive-deps

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawMode && !textMode) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPos(e);
    if (textMode) {
      if (textValue.trim()) {
        ctx.fillStyle = drawColor;
        ctx.font = `${brushSize * 6}px Inter, sans-serif`;
        ctx.fillText(textValue, pos.x, pos.y);
        saveHistory();
        setTextValue("");
        setTextMode(false);
        notify("Text added", "success");
      }
      return;
    }
    drawing.current = true;
    lastPos.current = pos;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const moveDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawing.current || !drawMode) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getPos(e);
    ctx.strokeStyle = drawColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPos.current = pos;
  };

  const endDraw = () => {
    if (drawing.current) {
      drawing.current = false;
      saveHistory();
    }
  };

  const rotate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const temp = document.createElement("canvas");
    temp.width = h;
    temp.height = w;
    const tctx = temp.getContext("2d");
    if (!tctx) return;
    tctx.translate(h / 2, w / 2);
    tctx.rotate(Math.PI / 2);
    tctx.drawImage(canvas, -w / 2, -h / 2);
    canvas.width = h;
    canvas.height = w;
    ctx.drawImage(temp, 0, 0);
    saveHistory();
    notify("Rotated 90°", "info");
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `edited-${active?.name ?? "image"}.png`;
      a.click();
      URL.revokeObjectURL(url);
      notify("Image downloaded", "success");
    });
  };

  const share = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `edited-${active?.name ?? "image"}.png`, { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: active?.name ?? "Edited image" });
          notify("Shared", "success");
        } catch {
          notify("Share cancelled", "info");
        }
      } else {
        download();
        notify("Sharing not supported — downloaded instead", "info");
      }
    });
  };

  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl border border-violet-500/20 p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg">
            <ImagePlus className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Image Studio</h3>
            <p className="text-xs text-slate-400">Upload photos or documents, apply filters, draw, add text, then share or download.</p>
          </div>
        </div>

        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
          className="cursor-pointer rounded-xl border-2 border-dashed border-white/15 p-6 text-center transition-all hover:border-violet-400/50 hover:bg-white/[0.03]"
        >
          <Upload className="mx-auto mb-2 h-8 w-8 text-slate-400" />
          <p className="text-sm font-semibold text-white">Click or drag images here</p>
          <p className="text-xs text-slate-500">Photos, diplomas, screenshots — edit & share</p>
          <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
        </div>
      </div>

      {items.length > 0 && (
        <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
          {/* Gallery */}
          <div className="glass rounded-2xl p-4">
            <h4 className="mb-3 text-sm font-bold text-white">Gallery ({items.length})</h4>
            <div className="space-y-2 max-h-[560px] overflow-y-auto">
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`group relative cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${item.id === activeId ? "border-violet-400" : "border-white/10 hover:border-white/30"}`}
                >
                  <img src={item.dataUrl} alt={item.name} className="h-24 w-full object-cover" />
                  <span className="block truncate px-2 py-1 text-xs text-slate-300">{item.name}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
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
                {/* Filter presets */}
                <div className="mb-3 flex flex-wrap gap-2">
                  {filters.map((f, i) => (
                    <button
                      key={f.id}
                      onClick={() => setFilterIdx(i)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${i === filterIdx ? "bg-violet-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                {/* Sliders */}
                <div className="mb-3 grid grid-cols-3 gap-3">
                  <label className="text-xs">
                    <span className="mb-1 flex items-center gap-1 text-slate-400"><Sun className="h-3 w-3" /> Brightness</span>
                    <input type="range" min={50} max={200} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-violet-500" />
                  </label>
                  <label className="text-xs">
                    <span className="mb-1 flex items-center gap-1 text-slate-400"><Contrast className="h-3 w-3" /> Contrast</span>
                    <input type="range" min={50} max={200} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full accent-violet-500" />
                  </label>
                  <label className="text-xs">
                    <span className="mb-1 flex items-center gap-1 text-slate-400"><Droplet className="h-3 w-3" /> Saturation</span>
                    <input type="range" min={0} max={200} value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="w-full accent-violet-500" />
                  </label>
                </div>

                {/* Tools */}
                <div className="mb-3 flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-2">
                  <button onClick={() => { setDrawMode(!drawMode); setTextMode(false); }} className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${drawMode ? "bg-violet-500 text-white" : "text-slate-300 hover:bg-white/10"}`}>
                    <Brush className="h-4 w-4" /> Draw
                  </button>
                  <button onClick={() => { setTextMode(!textMode); setDrawMode(false); }} className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${textMode ? "bg-violet-500 text-white" : "text-slate-300 hover:bg-white/10"}`}>
                    <Type className="h-4 w-4" /> Text
                  </button>
                  <button onClick={rotate} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10"><RotateCw className="h-4 w-4" /> Rotate</button>
                  <button onClick={undo} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10"><Undo2 className="h-4 w-4" /> Undo</button>

                  {(drawMode || textMode) && (
                    <>
                      <div className="mx-1 h-5 w-px bg-white/10" />
                      <div className="flex items-center gap-1">
                        {drawColors.map((c) => (
                          <button key={c} onClick={() => setDrawColor(c)} className={`h-5 w-5 rounded-full border-2 ${drawColor === c ? "border-white" : "border-white/20"}`} style={{ background: c }} />
                        ))}
                      </div>
                      <label className="flex items-center gap-1 px-2 text-xs text-slate-400">
                        Size
                        <input type="range" min={1} max={20} value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-16 accent-violet-500" />
                      </label>
                    </>
                  )}

                  {textMode && (
                    <input
                      value={textValue}
                      onChange={(e) => setTextValue(e.target.value)}
                      placeholder="Type text, then click on image..."
                      className="ml-2 flex-1 rounded-lg bg-white/5 px-2 py-1 text-xs text-white outline-none focus:bg-white/10"
                    />
                  )}

                  <div className="ml-auto flex gap-1">
                    <button onClick={download} className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105">
                      <Download className="h-4 w-4" /> Download
                    </button>
                    <button onClick={share} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-white/20">
                      <Share2 className="h-4 w-4" /> Share
                    </button>
                  </div>
                </div>

                <div className="overflow-auto rounded-xl border border-white/10 bg-black/30 p-2">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={startDraw}
                    onMouseMove={moveDraw}
                    onMouseUp={endDraw}
                    onMouseLeave={endDraw}
                    onTouchStart={startDraw}
                    onTouchMove={moveDraw}
                    onTouchEnd={endDraw}
                    className={`mx-auto rounded-lg ${drawMode ? "cursor-crosshair" : ""} ${textMode ? "cursor-text" : ""}`}
                    style={{ maxWidth: "100%" }}
                  />
                </div>
                {(drawMode || textMode) && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    {textMode ? <><Type className="h-3 w-3" /> Type text above, then click on the image to place it.</> : <><Brush className="h-3 w-3" /> Draw on the image. Click Undo to revert.</>}
                  </p>
                )}
              </>
            ) : (
              <div className="grid h-full min-h-[300px] place-items-center text-center">
                <div>
                  <ImagePlus className="mx-auto mb-3 h-10 w-10 text-slate-600" />
                  <p className="text-sm text-slate-400">Select an image to start editing.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
