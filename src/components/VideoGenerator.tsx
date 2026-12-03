import { useCallback, useEffect, useRef, useState } from "react";
import {
  Video, Mic, MicOff, Loader2, Download, Play, Square,
  Upload, Type, Image as ImageIcon, Music, Sparkles, Film,
} from "lucide-react";
import { useToast } from "./Toast";

type Scene = {
  id: number;
  text: string;
  duration: number;
  bgGradient: string;
};

const gradients = [
  "linear-gradient(135deg, #667eea, #764ba2)",
  "linear-gradient(135deg, #f093fb, #f5576c)",
  "linear-gradient(135deg, #4facfe, #00f2fe)",
  "linear-gradient(135deg, #43e97b, #38f9d7)",
  "linear-gradient(135deg, #fa709a, #fee140)",
  "linear-gradient(135deg, #d299c2, #fef9d7)",
  "linear-gradient(135deg, #a8edea, #fed6e3)",
  "linear-gradient(135deg, #ff9a9e, #fecfef)",
];

export function VideoGenerator() {
  const { notify } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);
  const [scenes, setScenes] = useState<Scene[]>([
    { id: 1, text: "Welcome to my channel!", duration: 3, bgGradient: gradients[0] },
    { id: 2, text: "Today we're exploring something amazing", duration: 3, bgGradient: gradients[2] },
    { id: 3, text: "Don't forget to like and subscribe!", duration: 3, bgGradient: gradients[4] },
  ]);
  const [generating, setGenerating] = useState(false);
  const [recording, setRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [addVoiceover, setAddVoiceover] = useState(true);
  const [voiceListening, setVoiceListening] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const animFrameRef = useRef<number>(0);
  const recognitionRef = useRef<any>(null);

  const addScene = () => {
    setScenes((s) => [...s, {
      id: Date.now(),
      text: "New scene text...",
      duration: 3,
      bgGradient: gradients[s.length % gradients.length],
    }]);
  };

  const updateScene = (id: number, field: keyof Scene, value: string | number) => {
    setScenes((s) => s.map((sc) => (sc.id === id ? { ...sc, [field]: value } : sc)));
  };

  const removeScene = (id: number) => {
    setScenes((s) => s.filter((sc) => sc.id !== id));
  };

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      notify("Please upload an image", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
      notify("Background image loaded — will be used in video", "success");
    };
    reader.readAsDataURL(file);
  };

  const speak = (text: string): Promise<void> => {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window) || !addVoiceover) { resolve(); return; }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1; utter.pitch = 1; utter.volume = 1;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });
  };

  const drawScene = (ctx: CanvasRenderingContext2D, scene: Scene, progress: number, width: number, height: number) => {
    // Background
    if (uploadedImage) {
      const img = new Image();
      img.src = uploadedImage;
      try {
        ctx.globalAlpha = 0.4;
        ctx.drawImage(img, 0, 0, width, height);
        ctx.globalAlpha = 1;
      } catch { /* image may not be loaded yet */ }
    } else {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      const colors = scene.bgGradient.match(/#[0-9a-f]{6}/gi) ?? ["#667eea", "#764ba2"];
      grad.addColorStop(0, colors[0]);
      grad.addColorStop(1, colors[1] ?? colors[0]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    // Animated overlay
    ctx.fillStyle = `rgba(0,0,0,${0.2 + Math.sin(progress * Math.PI) * 0.1})`;
    ctx.fillRect(0, 0, width, height);

    // Text with word-by-word reveal
    const words = scene.text.split(" ");
    const wordsToShow = Math.ceil(words.length * progress);
    const visibleText = words.slice(0, wordsToShow).join(" ");

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 42px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 20;

    // Word wrap
    const maxWidth = width * 0.8;
    const lines: string[] = [];
    let currentLine = "";
    for (const word of visibleText.split(" ")) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineHeight = 52;
    const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, i) => {
      ctx.fillText(line, width / 2, startY + i * lineHeight);
    });
    ctx.shadowBlur = 0;

    // Progress bar at bottom
    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.fillRect(0, height - 6, width, 6);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, height - 6, width * progress, 6);

    // Scene counter
    ctx.font = "bold 20px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillText(`Scene ${scenes.indexOf(scene) + 1}/${scenes.length}`, 20, 30);
  };

  const generateVideo = useCallback(async () => {
    if (scenes.length === 0) {
      notify("Add at least one scene", "error");
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setGenerating(true);
    setVideoUrl(null);

    const width = 1280;
    const height = 720;
    canvas.width = width;
    canvas.height = height;

    // Set up MediaRecorder
    const stream = canvas.captureStream(30);
    chunksRef.current = [];
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 3000000 });
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setGenerating(false);
      notify("Video generated successfully!", "success");
    };

    recorder.start();
    setRecording(true);

    // Render each scene
    for (const scene of scenes) {
      // Start voiceover for this scene
      const voicePromise = speak(scene.text);
      const startTime = performance.now();
      const durationMs = scene.duration * 1000;

      await new Promise<void>((resolve) => {
        const animate = () => {
          const elapsed = performance.now() - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          drawScene(ctx, scene, progress, width, height);
          if (progress < 1) {
            animFrameRef.current = requestAnimationFrame(animate);
          } else {
            resolve();
          }
        };
        animate();
      });
      await voicePromise;
    }

    // Stop recording
    setTimeout(() => {
      recorder.stop();
      setRecording(false);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }, 200);
  }, [scenes, uploadedImage, addVoiceover, notify]);

  const stopGeneration = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      setGenerating(false);
      cancelAnimationFrame(animFrameRef.current);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      notify("Video generation stopped", "info");
    }
  };

  const downloadVideo = () => {
    if (!videoUrl) return;
    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = "ai-generated-video.webm";
    a.click();
    notify("Video downloaded", "success");
  };

  // Voice input for scene text
  const startVoiceForScene = (sceneId: number) => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      notify("Voice not supported. Try Chrome.", "error");
      return;
    }
    if (voiceListening) {
      recognitionRef.current?.stop();
      setVoiceListening(false);
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) transcript += event.results[i][0].transcript;
      updateScene(sceneId, "text", transcript);
    };
    recognition.onend = () => setVoiceListening(false);
    recognition.onerror = () => { setVoiceListening(false); notify("Voice error", "error"); };
    recognitionRef.current = recognition;
    recognition.start();
    setVoiceListening(true);
    notify("Speak the scene text...", "info");
  };

  useEffect(() => () => {
    cancelAnimationFrame(animFrameRef.current);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="glass rounded-2xl border border-rose-500/20 p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 shadow-lg">
            <Film className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">AI Video Generator — YouTube Automation</h3>
            <p className="text-xs text-slate-400">Create videos from text or images with AI voiceover. Type or speak each scene, then generate a video with audio.</p>
          </div>
        </div>

        {/* Image upload + voiceover toggle */}
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={() => imgInputRef.current?.click()}
            className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
          >
            <ImageIcon className="h-4 w-4" /> {uploadedImage ? "Change Image" : "Upload Background"}
          </button>
          <input ref={imgInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f); }} />
          {uploadedImage && (
            <button onClick={() => setUploadedImage(null)} className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-400 hover:bg-white/10">
              Remove image
            </button>
          )}
          <label className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${addVoiceover ? "bg-emerald-500/20 text-emerald-300" : "bg-white/5 text-slate-300"}`}>
            <input type="checkbox" checked={addVoiceover} onChange={(e) => setAddVoiceover(e.target.checked)} className="h-4 w-4 accent-emerald-500" />
            <Music className="h-4 w-4" /> AI Voiceover
          </label>
        </div>

        {uploadedImage && (
          <div className="mb-4 overflow-hidden rounded-xl border border-white/10">
            <img src={uploadedImage} alt="Background" className="h-32 w-full object-cover" />
          </div>
        )}
      </div>

      {/* Scenes editor */}
      <div className="glass rounded-2xl p-5">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="flex items-center gap-2 text-sm font-bold text-white"><Type className="h-4 w-4 text-rose-400" /> Scenes ({scenes.length})</h4>
          <button onClick={addScene} className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20">
            + Add Scene
          </button>
        </div>

        <div className="space-y-3">
          {scenes.map((scene) => (
            <div key={scene.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Scene {scenes.indexOf(scene) + 1}</span>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1 text-xs text-slate-400">
                    Duration:
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={scene.duration}
                      onChange={(e) => updateScene(scene.id, "duration", Number(e.target.value))}
                      className="w-14 rounded bg-white/5 px-1.5 py-0.5 text-white outline-none"
                    />
                    s
                  </label>
                  <button
                    onClick={() => startVoiceForScene(scene.id)}
                    className={`rounded-lg p-1.5 transition-all ${voiceListening ? "bg-rose-500 text-white animate-pulse" : "bg-white/5 text-slate-400 hover:bg-white/10"}`}
                    title="Voice input for this scene"
                  >
                    {voiceListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  </button>
                  <button onClick={() => removeScene(scene.id)} className="rounded-lg bg-white/5 p-1.5 text-rose-400 hover:bg-rose-500/20">
                    <Square className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <textarea
                value={scene.text}
                onChange={(e) => updateScene(scene.id, "text", e.target.value)}
                rows={2}
                className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-sm text-white outline-none focus:border-rose-400/50"
                placeholder="What should appear in this scene?"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={generateVideo}
            disabled={generating}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 disabled:opacity-50"
          >
            {generating ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating... {recording ? "● REC" : ""}</> : <><Video className="h-4 w-4" /> Generate Video</>}
          </button>
          {generating && (
            <button onClick={stopGeneration} className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-700">
              <Square className="h-4 w-4" /> Stop
            </button>
          )}
          <span className="self-center text-xs text-slate-500">
            Total: {scenes.reduce((s, sc) => s + sc.duration, 0)}s · {scenes.length} scenes
          </span>
        </div>
      </div>

      {/* Canvas (hidden during generation, shown as preview) */}
      <div className="glass rounded-2xl p-5">
        <h4 className="mb-3 text-sm font-bold text-white">Preview Canvas</h4>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
          <canvas ref={canvasRef} className="w-full" style={{ aspectRatio: "16/9" }} />
        </div>
        {!generating && !videoUrl && (
          <p className="mt-2 text-xs text-slate-500">Click "Generate Video" to create your video with AI voiceover.</p>
        )}
      </div>

      {/* Video result */}
      {videoUrl && (
        <div className="glass rounded-2xl p-5 animate-fade-up">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles className="h-4 w-4 text-emerald-400" /> Your Video is Ready!
            </h4>
            <button onClick={downloadVideo} className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-2 text-xs font-bold text-white transition-all hover:scale-105">
              <Download className="h-4 w-4" /> Download Video
            </button>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <video src={videoUrl} controls autoPlay loop className="w-full" />
          </div>
          <p className="mt-2 text-xs text-slate-500">Video saved as WebM format. You can upload it directly to YouTube.</p>
        </div>
      )}
    </div>
  );
}
