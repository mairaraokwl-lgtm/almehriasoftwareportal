import { useEffect, useMemo, useState } from "react";
import {
  Languages, Volume2, Square, Copy, Check, Search,
  Volume, Mic, BookOpen, GraduationCap, RotateCcw,
  Play, Pause, ChevronDown, ChevronRight,
} from "lucide-react";
import { useToast } from "./Toast";

type Tab = "tts" | "translator" | "learning";

// Languages supported by Web Speech API (common ones that work in browsers)
const ttsLanguages = [
  { code: "en-US", label: "English (US)", flag: "🇺🇸" },
  { code: "en-GB", label: "English (UK)", flag: "🇬🇧" },
  { code: "en-IN", label: "English (India)", flag: "🇮🇳" },
  { code: "ur-PK", label: "Urdu (Pakistan)", flag: "🇵🇰" },
  { code: "hi-IN", label: "Hindi (India)", flag: "🇮🇳" },
  { code: "pa-IN", label: "Punjabi (India)", flag: "🇮🇳" },
  { code: "ps-AF", label: "Pashto", flag: "🇦🇫" },
  { code: "fa-IR", label: "Farsi / Persian", flag: "🇮🇷" },
  { code: "ar-SA", label: "Arabic", flag: "🇸🇦" },
  { code: "bn-IN", label: "Bengali", flag: "🇧🇩" },
  { code: "ta-IN", label: "Tamil", flag: "🇮🇳" },
  { code: "te-IN", label: "Telugu", flag: "🇮🇳" },
  { code: "tr-TR", label: "Turkish", flag: "🇹🇷" },
  { code: "es-ES", label: "Spanish", flag: "🇪🇸" },
  { code: "fr-FR", label: "French", flag: "🇫🇷" },
  { code: "de-DE", label: "German", flag: "🇩🇪" },
  { code: "zh-CN", label: "Chinese (Mandarin)", flag: "🇨🇳" },
  { code: "ja-JP", label: "Japanese", flag: "🇯🇵" },
  { code: "ru-RU", label: "Russian", flag: "🇷🇺" },
  { code: "pt-BR", label: "Portuguese", flag: "🇧🇷" },
  { code: "it-IT", label: "Italian", flag: "🇮🇹" },
  { code: "ko-KR", label: "Korean", flag: "🇰🇷" },
  { code: "id-ID", label: "Indonesian", flag: "🇮🇩" },
  { code: "th-TH", label: "Thai", flag: "🇹🇭" },
];

// Translator language pairs using Google Translate URL (opens in new tab)
const translatorLanguages = [
  { code: "ur", label: "Urdu", flag: "🇵🇰" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "pa", label: "Punjabi", flag: "🇮🇳" },
  { code: "ps", label: "Pashto", flag: "🇦🇫" },
  { code: "fa", label: "Farsi", flag: "🇮🇷" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "bn", label: "Bengali", flag: "🇧🇩" },
  { code: "ta", label: "Tamil", flag: "🇮🇳" },
  { code: "te", label: "Telugu", flag: "🇮🇳" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "zh-CN", label: "Chinese", flag: "🇨🇳" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "ru", label: "Russian", flag: "🇷🇺" },
  { code: "tr", label: "Turkish", flag: "🇹🇷" },
  { code: "it", label: "Italian", flag: "🇮🇹" },
  { code: "ko", label: "Korean", flag: "🇰🇷" },
  { code: "pt", label: "Portuguese", flag: "🇧🇷" },
  { code: "id", label: "Indonesian", flag: "🇮🇩" },
];

type Lesson = {
  id: string;
  title: string;
  titleUrdu: string;
  level: "beginner" | "intermediate" | "advanced";
  sections: { heading: string; content: string; example?: string }[];
};

const englishLessons: Lesson[] = [
  {
    id: "alphabet",
    title: "English Alphabet & Pronunciation",
    titleUrdu: "انگریزی حروف تہجی اور تلفظ",
    level: "beginner",
    sections: [
      { heading: "26 Letters", content: "English has 26 letters: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z. 5 vowels (A E I O U) and 21 consonants.", example: "A = 'ay', B = 'bee', C = 'see'" },
      { heading: "Vowels", content: "A, E, I, O, U are vowels. They make the main sound in every syllable.", example: "Apple, Elephant, Igloo, Orange, Umbrella" },
      { heading: "Consonants", content: "All other letters are consonants. They modify the vowel sounds.", example: "B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z" },
    ],
  },
  {
    id: "greetings",
    title: "Common Greetings",
    titleUrdu: "عام روزمرہ کے سلام",
    level: "beginner",
    sections: [
      { heading: "Basic Greetings", content: "Hello — formal greeting for any time. Hi — informal/casual. Good morning — before 12pm. Good afternoon — 12pm to 5pm. Good evening — after 5pm.", example: "Hello! How are you? / Hi! What's up?" },
      { heading: "Asking How Are You", content: "How are you? — formal. How's it going? — casual. What's up? — very casual. How do you do? — very formal (British).", example: "How are you? I'm fine, thank you." },
      { heading: "Goodbyes", content: "Goodbye — formal. Bye — casual. See you later — informal. Take care — warm goodbye. Good night — before sleeping.", example: "Bye! See you tomorrow." },
    ],
  },
  {
    id: "numbers",
    title: "Numbers 1-100",
    titleUrdu: "انگریزی نمبرز 1 سے 100",
    level: "beginner",
    sections: [
      { heading: "1-10", content: "One, Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten", example: "I have two brothers." },
      { heading: "11-20", content: "Eleven, Twelve, Thirteen, Fourteen, Fifteen, Sixteen, Seventeen, Eighteen, Nineteen, Twenty", example: "She is eighteen years old." },
      { heading: "Tens", content: "Twenty, Thirty, Forty, Fifty, Sixty, Seventy, Eighty, Ninety, Hundred (100)", example: "There are fifty students." },
      { heading: "Compound Numbers", content: "Twenty-one (21), Thirty-five (35), Ninety-nine (99). Use hyphen between tens and units.", example: "I am twenty-five years old." },
    ],
  },
  {
    id: "days-months",
    title: "Days, Months & Time",
    titleUrdu: "دن، مہینے اور وقت",
    level: "beginner",
    sections: [
      { heading: "Days of Week", content: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Week starts from Monday in most countries.", example: "I go to school on Monday." },
      { heading: "Months", content: "January, February, March, April, May, June, July, August, September, October, November, December", example: "My birthday is in March." },
      { heading: "Telling Time", content: "What time is it? It's three o'clock. It's half past three (3:30). It's quarter to four (3:45).", example: "It is 3:30 — three thirty." },
      { heading: "Seasons", content: "Spring, Summer, Autumn/Fall, Winter. Seasons vary by region.", example: "I like winter because I love snow." },
    ],
  },
  {
    id: "verbs",
    title: "Essential Verbs",
    titleUrdu: "ضروری فعل",
    level: "beginner",
    sections: [
      { heading: "To Be (am/is/are)", content: "I am, You are, He/She/It is, We are, They are. Most important verb in English.", example: "I am a student. She is a teacher." },
      { heading: "To Have (have/has)", content: "I have, You have, He/She/It has, We have, They have. Shows possession.", example: "I have a car. He has a book." },
      { heading: "Common Action Verbs", content: "Go, Come, Eat, Drink, Sleep, Work, Play, Read, Write, Speak, Listen, See, Watch, Run, Walk, Sit, Stand", example: "I go to school. She reads a book." },
      { heading: "Modal Verbs", content: "Can (ability), Could (past ability), Should (advice), Must (obligation), Will (future), Would (polite request)", example: "I can swim. You should rest." },
    ],
  },
  {
    id: "sentences",
    title: "Making Sentences",
    titleUrdu: "جملے بنانا",
    level: "intermediate",
    sections: [
      { heading: "Subject + Verb + Object", content: "English follows SVO order. Subject comes first, then verb, then object.", example: "I (subject) eat (verb) rice (object)." },
      { heading: "Questions", content: "Use do/does/did for questions. 'Do you like tea?' 'Does she work?' 'Did you go?'", example: "Do you speak English?" },
      { heading: "Negative Sentences", content: "Use not after auxiliary. 'I do not (don't) like coffee.' 'She does not (doesn't) work here.'", example: "I don't like cold weather." },
      { heading: "Present Continuous", content: "Subject + am/is/are + verb-ing. For actions happening now.", example: "I am studying English now." },
    ],
  },
  {
    id: "conversation",
    title: "Daily Conversation Phrases",
    titleUrdu: "روزمرہ بات چیت کے جملے",
    level: "intermediate",
    sections: [
      { heading: "Introducing Yourself", content: "My name is... I am from... I am a student/teacher. Nice to meet you.", example: "My name is Ahmed. I am from Pakistan." },
      { heading: "Asking Directions", content: "Where is...? How do I get to...? Turn left/right. Go straight. It's next to/beside/opposite.", example: "Excuse me, where is the post office?" },
      { heading: "Shopping", content: "How much is this? Can I see that? Do you have...? I'll take it. Too expensive.", example: "How much is this shirt? It's 500 rupees." },
      { heading: "At Restaurant", content: "I would like... Can I have the menu? The bill, please. This is delicious.", example: "I would like a cup of tea, please." },
    ],
  },
  {
    id: "tenses",
    title: "English Tenses",
    titleUrdu: "انگریزی کے زمانے",
    level: "advanced",
    sections: [
      { heading: "Present Simple", content: "For habits and facts. I work, She works, They work.", example: "I work every day." },
      { heading: "Present Continuous", content: "For actions happening now. I am working, She is working.", example: "I am working right now." },
      { heading: "Past Simple", content: "For completed past actions. I worked, She worked, They worked.", example: "I worked yesterday." },
      { heading: "Future Simple", content: "For future actions. I will work, She will work.", example: "I will work tomorrow." },
      { heading: "Present Perfect", content: "For past actions with present relevance. I have worked, She has worked.", example: "I have worked here for 5 years." },
    ],
  },
];

export function LanguageStudio() {
  const { notify } = useToast();
  const [tab, setTab] = useState<Tab>("tts");

  // TTS state
  const [ttsText, setTtsText] = useState("");
  const [ttsLang, setTtsLang] = useState("en-US");
  const [ttsRate, setTtsRate] = useState(1);
  const [ttsPitch, setTtsPitch] = useState(1);
  const [ttsVolume, setTtsVolume] = useState(1);
  const [ttsVoiceURI, setTtsVoiceURI] = useState<string>("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  // Translator state
  const [transText, setTransText] = useState("");
  const [transResult, setTransResult] = useState("");
  const [transFrom, setTransFrom] = useState("en");
  const [transTo, setTransTo] = useState("ur");
  const [translating, setTranslating] = useState(false);

  // Learning state
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [lessonQuery, setLessonQuery] = useState("");

  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      setVoices(v);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const filteredVoices = useMemo(() => {
    if (!voices.length) return [];
    const langPrefix = ttsLang.split("-")[0];
    const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    return matching.length > 0 ? matching : voices;
  }, [voices, ttsLang]);

  // Categorize voices by gender/type heuristically
  const voiceCategories = useMemo(() => {
    const male: SpeechSynthesisVoice[] = [];
    const female: SpeechSynthesisVoice[] = [];
    const other: SpeechSynthesisVoice[] = [];
    filteredVoices.forEach((v) => {
      const name = v.name.toLowerCase();
      if (name.includes("female") || name.includes("woman") || name.includes("samantha") || name.includes("victoria") || name.includes("karen") || name.includes("tessa") || name.includes("fiona") || name.includes("moira") || name.includes("veena") || name.includes("kalpana") || name.includes("zira") || name.includes("susan") || name.includes("allison") || name.includes("ava")) {
        female.push(v);
      } else if (name.includes("male") || name.includes("man") || name.includes("daniel") || name.includes("alex") || name.includes("fred") || name.includes("tom") || name.includes("david") || name.includes("george") || name.includes("james") || name.includes("rishi") || name.includes("neel")) {
        male.push(v);
      } else {
        other.push(v);
      }
    });
    return { male, female, other };
  }, [filteredVoices]);

  const speak = () => {
    if (!ttsText.trim()) {
      notify("پہلے ٹیکسٹ لکھیں", "error");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(ttsText);
    utter.lang = ttsLang;
    utter.rate = ttsRate;
    utter.pitch = ttsPitch;
    utter.volume = ttsVolume;
    if (ttsVoiceURI) {
      const voice = voices.find((v) => v.voiceURI === ttsVoiceURI);
      if (voice) utter.voice = voice;
    }
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      notify("کاپی ہو گیا", "success");
    } catch {
      notify("کاپی نہیں ہو سکا", "error");
    }
  };

  const translate = async () => {
    if (!transText.trim()) {
      notify("ترجمہ کے لیے ٹیکسٹ لکھیں", "error");
      return;
    }
    setTranslating(true);
    setTransResult("");
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${transFrom}&tl=${transTo}&dt=t&q=${encodeURIComponent(transText)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data[0]) {
        const translated = data[0].map((seg: unknown[]) => seg[0]).join("");
        setTransResult(translated);
        notify("ترجمہ مکمل ہو گیا", "success");
      } else {
        notify("ترجمہ نہیں ہو سکا", "error");
      }
    } catch {
      notify("نیٹ ورک مسئلہ — بعد میں کوشش کریں", "error");
    }
    setTranslating(false);
  };

  const speakTranslation = () => {
    if (!transResult) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(transResult);
    const langPrefix = transTo.split("-")[0];
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
    if (match) utter.voice = match;
    utter.lang = match?.lang ?? transTo;
    utter.onend = () => {};
    window.speechSynthesis.speak(utter);
  };

  const swapLangs = () => {
    setTransFrom(transTo);
    setTransTo(transFrom);
    setTransText(transResult);
    setTransResult("");
  };

  const filteredLessons = useMemo(() => {
    const q = lessonQuery.trim().toLowerCase();
    if (!q) return englishLessons;
    return englishLessons.filter(
      (l) => l.title.toLowerCase().includes(q) || l.titleUrdu.includes(q) || l.level.includes(q)
    );
  }, [lessonQuery]);

  const tabs: { key: Tab; label: string; icon: typeof Languages }[] = [
    { key: "tts", label: "Speaker / Text-to-Speech", icon: Volume2 },
    { key: "translator", label: "Translator", icon: Languages },
    { key: "learning", label: "English Learning", icon: GraduationCap },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg">
            <Languages className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Language Studio</h3>
            <p className="text-sm text-slate-400">Speaker · Translator · English Learning — Urdu, Punjabi, Pashto, Farsi, Hindi, Arabic & more</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  tab === t.key
                    ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TTS Tab */}
      {tab === "tts" && (
        <div className="space-y-4">
          <div className="glass rounded-2xl border border-white/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-bold text-white">Text-to-Speech — کسی بھی ٹیکسٹ کو سننا چاہیں</span>
            </div>

            {/* Text input */}
            <textarea
              value={ttsText}
              onChange={(e) => setTtsText(e.target.value)}
              placeholder="یہاں لکھیں جو سننا چاہیں... Type text you want to hear..."
              rows={4}
              className="w-full rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400/50 resize-none"
            />

            {/* Language selector */}
            <div className="mt-3">
              <label className="mb-1 block text-xs text-slate-400">زبان / Language</label>
              <select
                value={ttsLang}
                onChange={(e) => {
                  setTtsLang(e.target.value);
                  setTtsVoiceURI("");
                }}
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400"
              >
                {ttsLanguages.map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                ))}
              </select>
            </div>

            {/* Voice selector by category */}
            {filteredVoices.length > 0 && (
              <div className="mt-3 space-y-2">
                {voiceCategories.male.length > 0 && (
                  <div>
                    <label className="mb-1 block text-xs text-emerald-300">Male Voice (مرد)</label>
                    <select
                      value={voiceCategories.male.some((v) => v.voiceURI === ttsVoiceURI) ? ttsVoiceURI : ""}
                      onChange={(e) => setTtsVoiceURI(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
                    >
                      <option value="">Default Male</option>
                      {voiceCategories.male.map((v, i) => (
                        <option key={i} value={v.voiceURI}>{v.name} ({v.lang})</option>
                      ))}
                    </select>
                  </div>
                )}
                {voiceCategories.female.length > 0 && (
                  <div>
                    <label className="mb-1 block text-xs text-rose-300">Female Voice (عورت)</label>
                    <select
                      value={voiceCategories.female.some((v) => v.voiceURI === ttsVoiceURI) ? ttsVoiceURI : ""}
                      onChange={(e) => setTtsVoiceURI(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-rose-400"
                    >
                      <option value="">Default Female</option>
                      {voiceCategories.female.map((v, i) => (
                        <option key={i} value={v.voiceURI}>{v.name} ({v.lang})</option>
                      ))}
                    </select>
                  </div>
                )}
                {voiceCategories.other.length > 0 && (
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Other Voices</label>
                    <select
                      value={voiceCategories.other.some((v) => v.voiceURI === ttsVoiceURI) ? ttsVoiceURI : ""}
                      onChange={(e) => setTtsVoiceURI(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
                    >
                      <option value="">Default</option>
                      {voiceCategories.other.map((v, i) => (
                        <option key={i} value={v.voiceURI}>{v.name} ({v.lang})</option>
                      ))}
                    </select>
                  </div>
                )}
                {/* Child voice: increase pitch */}
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-2.5">
                  <label className="flex items-center gap-2 text-xs text-amber-300">
                    <input
                      type="checkbox"
                      checked={ttsPitch > 1.5}
                      onChange={(e) => setTtsPitch(e.target.checked ? 1.8 : 1)}
                      className="h-4 w-4 accent-amber-500"
                    />
                    Child Voice (بچے کی آواز) — increases pitch
                  </label>
                </div>
              </div>
            )}

            {/* Voice settings */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs text-slate-400">
                  <Play className="h-3 w-3" /> رفتار (Speed)
                </label>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={ttsRate}
                  onChange={(e) => setTtsRate(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
                <span className="text-xs text-slate-500">{ttsRate}x</span>
              </div>
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs text-slate-400">
                  <Mic className="h-3 w-3" /> پچ (Pitch)
                </label>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={0.1}
                  value={ttsPitch}
                  onChange={(e) => setTtsPitch(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
                <span className="text-xs text-slate-500">{ttsPitch}</span>
              </div>
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs text-slate-400">
                  <Volume className="h-3 w-3" /> والیوم (Volume)
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={ttsVolume}
                  onChange={(e) => setTtsVolume(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
                <span className="text-xs text-slate-500">{Math.round(ttsVolume * 100)}%</span>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={speak}
                disabled={isSpeaking}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-bold text-white transition-all hover:scale-105 disabled:opacity-50"
              >
                <Volume2 className="h-5 w-5" /> {isSpeaking ? "Speaking..." : "Play"}
              </button>
              <button
                onClick={stopSpeaking}
                className="flex items-center gap-2 rounded-xl bg-rose-500/20 px-4 py-3 text-sm font-semibold text-rose-300 hover:bg-rose-500/30"
              >
                <Square className="h-4 w-4" /> Stop
              </button>
              <button
                onClick={() => copyText(ttsText)}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />} Copy
              </button>
            </div>

            {voices.length === 0 && (
              <p className="mt-3 text-xs text-amber-300">
                آوازیں لوڈ نہیں ہوئیں۔ براؤزر سپورٹ پر منحصر ہے۔ Chrome میں بہترین کام کرتا ہے۔
              </p>
            )}
          </div>

          {/* Quick phrases */}
          <div className="glass rounded-2xl border border-white/10 p-4">
            <span className="mb-2 block text-sm font-bold text-white">Quick Phrases — فوری جملے</span>
            <div className="flex flex-wrap gap-2">
              {[
                "Hello, how are you?",
                "Thank you very much",
                "What is your name?",
                "I am learning English",
                "Can you help me please?",
                "Where is the bathroom?",
                "How much does this cost?",
                "I would like a cup of tea",
                "See you tomorrow",
                "Have a nice day",
              ].map((phrase) => (
                <button
                  key={phrase}
                  onClick={() => setTtsText(phrase)}
                  className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition-all hover:border-sky-400/30 hover:bg-white/[0.07] hover:text-white"
                >
                  {phrase}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Translator Tab */}
      {tab === "translator" && (
        <div className="space-y-4">
          <div className="glass rounded-2xl border border-white/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Languages className="h-5 w-5 text-emerald-400" />
              <span className="text-sm font-bold text-white">Translator — کسی بھی زبان کا ترجمہ</span>
            </div>

            {/* Language selectors */}
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="mb-1 block text-xs text-slate-400">From</label>
                <select
                  value={transFrom}
                  onChange={(e) => setTransFrom(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                >
                  {translatorLanguages.map((l) => (
                    <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={swapLangs}
                className="mt-5 rounded-lg bg-white/10 p-2.5 text-slate-300 hover:bg-white/20"
                title="Swap"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <div className="flex-1">
                <label className="mb-1 block text-xs text-slate-400">To</label>
                <select
                  value={transTo}
                  onChange={(e) => setTransTo(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                >
                  {translatorLanguages.map((l) => (
                    <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Input */}
            <textarea
              value={transText}
              onChange={(e) => setTransText(e.target.value)}
              placeholder="یہاں ٹیکسٹ لکھیں... Type text to translate..."
              rows={3}
              className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/50 resize-none"
            />

            <button
              onClick={translate}
              disabled={translating}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold text-white transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              {translating ? "Translating..." : "Translate"}
              <Languages className="h-4 w-4" />
            </button>

            {/* Result */}
            {transResult && (
              <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 animate-fade-up">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300">Translation / ترجمہ</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyText(transResult)}
                      className="rounded-lg bg-white/10 p-1.5 text-slate-300 hover:bg-white/20"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={speakTranslation}
                      className="rounded-lg bg-sky-500/20 p-1.5 text-sky-300 hover:bg-sky-500/30"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">{transResult}</p>
              </div>
            )}
          </div>

          {/* Quick translate phrases */}
          <div className="glass rounded-2xl border border-white/10 p-4">
            <span className="mb-2 block text-sm font-bold text-white">Quick Translate — فوری ترجمہ</span>
            <div className="flex flex-wrap gap-2">
              {[
                "Good morning",
                "How are you?",
                "Thank you",
                "I love you",
                "Where are you from?",
                "What is your name?",
                "I need help",
                "How much is this?",
                "I am hungry",
                "See you later",
              ].map((phrase) => (
                <button
                  key={phrase}
                  onClick={() => setTransText(phrase)}
                  className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition-all hover:border-emerald-400/30 hover:bg-white/[0.07] hover:text-white"
                >
                  {phrase}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Learning Tab */}
      {tab === "learning" && (
        <div className="space-y-4">
          <div className="glass rounded-2xl border border-white/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-amber-400" />
              <span className="text-sm font-bold text-white">English Sikhein — مکمل انگریزی کورس</span>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={lessonQuery}
                onChange={(e) => setLessonQuery(e.target.value)}
                placeholder="Search lessons... 'alphabet', 'verbs', 'tenses'"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-amber-400/50"
              />
            </div>
          </div>

          {/* Lessons */}
          <div className="space-y-2.5">
            {filteredLessons.map((lesson) => {
              const isOpen = activeLesson === lesson.id;
              return (
                <div key={lesson.id} className="glass rounded-2xl border border-white/10 overflow-hidden">
                  <button
                    onClick={() => setActiveLesson(isOpen ? null : lesson.id)}
                    className="flex w-full items-center gap-3 p-4 text-left transition-all hover:bg-white/[0.03]"
                  >
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shrink-0">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">{lesson.title}</h4>
                      <p className="text-xs text-slate-500" dir="rtl">{lesson.titleUrdu}</p>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${
                      lesson.level === "beginner" ? "bg-emerald-500/15 text-emerald-300" :
                      lesson.level === "intermediate" ? "bg-amber-500/15 text-amber-300" :
                      "bg-rose-500/15 text-rose-300"
                    }`}>
                      {lesson.level}
                    </span>
                    {isOpen ? <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" /> : <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/5 p-4 animate-fade-up space-y-3">
                      {lesson.sections.map((sec, i) => (
                        <div key={i} className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
                          <span className="text-sm font-bold text-sky-300">{sec.heading}</span>
                          <p className="mt-1 text-sm text-slate-300 leading-relaxed">{sec.content}</p>
                          {sec.example && (
                            <p className="mt-2 rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200">
                              Example: {sec.example}
                            </p>
                          )}
                          {sec.example && (
                            <button
                              onClick={() => {
                                setTtsLang("en-US");
                                setTtsText(sec.example?.replace(/^Example:\s*/, "") ?? "");
                                setTab("tts");
                                notify("Speaker tab mein ja kar Play dabayen", "success");
                              }}
                              className="mt-2 flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> Sunna hai? (Listen)
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Other languages learning note */}
          <div className="glass rounded-2xl border border-emerald-500/20 p-4">
            <div className="flex items-start gap-3">
              <Languages className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <p className="text-sm text-slate-300">
                <span className="font-bold text-white">Learn Other Languages:</span> Use the Translator tab to learn Urdu, Punjabi, Pashto, Farsi, Hindi, Arabic, Turkish, Spanish, French, German, Chinese, Japanese, Russian, Korean, and more. Type any phrase, translate it, and click the speaker icon to hear the pronunciation.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
