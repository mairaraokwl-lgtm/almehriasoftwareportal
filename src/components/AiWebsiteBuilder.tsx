import { useCallback, useEffect, useRef, useState } from "react";
import {
  Mic, MicOff, Code2, Eye, Download, Sparkles, Loader2,
  Layout, Lightbulb, Terminal, RefreshCw, Copy, Check,
  Upload, Image as ImageIcon, Search, X, Bot, FileCode, Globe,
} from "lucide-react";
import { useToast } from "./Toast";
import {
  templates, templateCategories, generateFromImage, generateFromPrompt,
  type TemplateDef,
} from "@/data/templates";

const aiSuggestions = [
  "Add a sticky navigation bar with smooth scroll links for better UX",
  "Include a call-to-action button with a gradient background to boost conversions",
  "Add a testimonials section — social proof increases trust by 40%",
  "Use a hero image or video background to make a strong first impression",
  "Add a pricing table with 3 tiers — the middle one should be 'Most Popular'",
  "Include a contact form with name, email, and message fields",
  "Add social media icons in the footer for better connectivity",
  "Use animations on scroll — fade-in effects make the site feel premium",
  "Add a FAQ section to answer common questions and reduce support tickets",
  "Include a blog or news section to improve SEO and keep visitors engaged",
  "Add a dark mode toggle — users love having control over their experience",
  "Include a stats counter section — numbers build credibility fast",
];

export function AiWebsiteBuilder() {
  const { notify } = useToast();
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [html, setHtml] = useState<string>("");
  const [view, setView] = useState<"preview" | "code">("preview");
  const [listening, setListening] = useState(false);
  const [copied, setCopied] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showTemplates, setShowTemplates] = useState(true);
  const recognitionRef = useRef<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);

  const filteredTemplates = templates.filter((t) => {
    const catMatch = filter === "All" || t.category === filter;
    const q = searchQuery.toLowerCase();
    const searchMatch = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    return catMatch && searchMatch;
  });

  const generate = useCallback((input: string, source: string) => {
    const text = input.trim();
    if (!text) {
      notify("Please describe the website you want to build", "error");
      return;
    }
    setGenerating(true);
    setSuggestion(null);
    setTimeout(() => {
      const code = generateFromPrompt(text);
      setHtml(code);
      setGenerating(false);
      setView("preview");
      setShowTemplates(false);
      const idx = Math.floor(Math.random() * aiSuggestions.length);
      setSuggestion(aiSuggestions[idx]);
      notify(`Website generated from ${source}!`, "success");
    }, 1200);
  }, [notify]);

  const useTemplate = (tmpl: TemplateDef) => {
    setGenerating(true);
    setSuggestion(null);
    setTimeout(() => {
      const code = tmpl.generate();
      setHtml(code);
      setGenerating(false);
      setView("preview");
      setShowTemplates(false);
      setPrompt(`Generated from "${tmpl.name}" template`);
      const idx = Math.floor(Math.random() * aiSuggestions.length);
      setSuggestion(aiSuggestions[idx]);
      notify(`"${tmpl.name}" template loaded!`, "success");
    }, 600);
  };

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      notify("Please upload an image file", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setGenerating(true);
      setTimeout(() => {
        const code = generateFromImage(reader.result as string);
        setHtml(code);
        setGenerating(false);
        setView("preview");
        setShowTemplates(false);
        setPrompt(`Website generated from image: ${file.name}`);
        const idx = Math.floor(Math.random() * aiSuggestions.length);
        setSuggestion(aiSuggestions[idx]);
        notify("Website generated from your image!", "success");
      }, 1000);
    };
    reader.readAsDataURL(file);
  };

  const toggleVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      notify("Voice input not supported. Try Chrome or Edge.", "error");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) transcript += event.results[i][0].transcript;
      setPrompt(transcript);
    };
    recognition.onend = () => {
      setListening(false);
      if (prompt.trim()) notify("Voice captured. Click Generate.", "info");
    };
    recognition.onerror = () => {
      setListening(false);
      notify("Voice error. Check microphone.", "error");
    };
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
    notify("Listening... speak your website idea", "info");
  };

  useEffect(() => () => { recognitionRef.current?.stop(); }, []);



  const downloadHtml = () => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "my-website.html"; a.click();
    URL.revokeObjectURL(url);
    notify("Website downloaded as HTML", "success");
  };

  const copyCode = async () => {
    if (!html) return;
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      notify("Code copied to clipboard", "success");
    } catch { notify("Copy failed", "error"); }
  };

  const openInNewTab = () => {
    if (!html) return;
    const w = window.open();
    if (w) { w.document.write(html); w.document.close(); notify("Opened in new tab", "info"); }
  };

  return (
    <div className="space-y-5">
      {/* Prompt section */}
      <div className="glass rounded-2xl border border-sky-500/20 p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 shadow-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">AI Website Builder — 50+ Templates</h3>
            <p className="text-xs text-slate-400">Type, speak, or upload an image. Build any website — from 1 page to 50+ pages. HTML, CSS & JS included.</p>
          </div>
        </div>

        {/* Prompt input */}
        <div className="relative mb-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the website you want... e.g. 'a modern e-commerce store with product grid and cart' or 'a restaurant with menu and reservations'"
            rows={3}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] p-4 pr-14 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-sky-400/50"
          />
          <button
            onClick={toggleVoice}
            className={`absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-xl transition-all ${listening ? "bg-rose-500 text-white animate-pulse" : "bg-white/10 text-slate-300 hover:bg-white/20"}`}
            title={listening ? "Stop" : "Voice input"}
          >
            {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => generate(prompt, "prompt")}
            disabled={generating}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 disabled:opacity-50"
          >
            {generating ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</> : <><Sparkles className="h-4 w-4" /> Generate</>}
          </button>
          <button
            onClick={() => imgInputRef.current?.click()}
            className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
          >
            <Upload className="h-4 w-4" /> Image to Website
          </button>
          <input ref={imgInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageUpload(f); }} />
          {listening && <span className="self-center text-xs text-rose-400">Listening...</span>}
        </div>
      </div>

      {/* AI Agent suggestion */}
      {suggestion && (
        <div className="glass flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 animate-fade-up">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-500/20">
            <Bot className="h-4 w-4 text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-300">AI Agent Advice</p>
            <p className="text-sm text-slate-300">{suggestion}</p>
            <p className="mt-1 text-xs text-slate-500">Add this to your prompt and regenerate to improve your site.</p>
          </div>
        </div>
      )}

      {/* Templates browser */}
      {showTemplates && (
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Layout className="h-4 w-4 text-sky-400" /> Template Library — {templates.length} templates
            </h3>
            <button onClick={() => setShowTemplates(false)} className="text-slate-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Search + filter */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] py-2 pl-9 pr-3 text-sm text-white outline-none focus:border-sky-400/50"
              />
            </div>
          </div>
          <div className="mb-4 flex flex-wrap gap-1.5">
            <button
              onClick={() => setFilter("All")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${filter === "All" ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}
            >
              All ({templates.length})
            </button>
            {templateCategories.map((cat) => {
              const count = templates.filter((t) => t.category === cat).length;
              if (count === 0) return null;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${filter === cat ? "bg-sky-500 text-white" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Template grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTemplates.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => useTemplate(tmpl)}
                className="group flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:border-sky-400/40 hover:bg-white/[0.06]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-md bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-300">{tmpl.category}</span>
                  <span className="text-[10px] text-slate-500">{tmpl.pages.length} pages</span>
                </div>
                <h4 className="text-sm font-bold text-white">{tmpl.name}</h4>
                <p className="mt-0.5 text-xs text-slate-400">{tmpl.desc}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {tmpl.pages.slice(0, 4).map((p) => (
                    <span key={p} className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-500">{p}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
          {filteredTemplates.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-500">No templates match your search.</p>
          )}
        </div>
      )}

      {/* Preview / Code */}
      {html && (
        <div className="glass rounded-2xl p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1 rounded-lg bg-white/5 p-1">
              <button onClick={() => setView("preview")} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${view === "preview" ? "bg-sky-500 text-white" : "text-slate-300 hover:text-white"}`}>
                <Eye className="h-3.5 w-3.5" /> Preview
              </button>
              <button onClick={() => setView("code")} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${view === "code" ? "bg-sky-500 text-white" : "text-slate-300 hover:text-white"}`}>
                <Code2 className="h-3.5 w-3.5" /> Code
              </button>
            </div>
            <div className="flex flex-wrap gap-1">
              <button onClick={() => setShowTemplates(true)} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10">
                <Layout className="h-3.5 w-3.5" /> Templates
              </button>
              <button onClick={copyCode} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10">
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy
              </button>
              <button onClick={openInNewTab} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10">
                <Globe className="h-3.5 w-3.5" /> Open
              </button>
              <button onClick={downloadHtml} className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105">
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          </div>

          {view === "preview" ? (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
              <iframe ref={iframeRef} title="Website Preview" className="h-[600px] w-full" sandbox="allow-scripts allow-same-origin" srcDoc={html} />
            </div>
          ) : (
            <div className="relative">
              <pre className="max-h-[600px] overflow-auto rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs leading-relaxed text-emerald-300">{html}</pre>
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-[10px] text-slate-400">
                <Terminal className="h-3 w-3" /> HTML+CSS+JS
              </div>
            </div>
          )}
        </div>
      )}

      {!html && !generating && !showTemplates && (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 ring-1 ring-white/10">
            <FileCode className="h-8 w-8 text-sky-400" />
          </div>
          <p className="text-sm text-slate-400">Describe a website above, upload an image, or pick a template to get started.</p>
          <button onClick={() => setShowTemplates(true)} className="mt-3 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20">
            Browse {templates.length} templates
          </button>
        </div>
      )}
    </div>
  );
}
