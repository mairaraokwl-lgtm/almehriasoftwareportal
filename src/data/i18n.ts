export type Lang = "en" | "ur" | "roman";

export const LANGUAGES: { id: Lang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "ur", label: "اردو", short: "اردو" },
  { id: "roman", label: "Roman Urdu", short: "RU" },
];

type Dict = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  categories: string;
  softwareTitles: string;
  officialSources: string;
  searchPlaceholder: string;
  resultsFor: string;
  found: string;
  clear: string;
  noResults: string;
  categoriesLabel: string;
  footerTagline: string;
  footerNote: string;
  madeFor: string;
  rights: string;
  contactTitle: string;
  contactInstructor: string;
  contactPhone: string;
  contactAddress: string;
  contactWhatsapp: string;
  contactCall: string;
};

export const translations: Record<Lang, Dict> = {
  en: {
    badge: "Complete PC Software Portal & Computer Academy",
    titleLine1: "AL-MEHRIA",
    titleLine2: "Computer Academy",
    subtitle:
      "All your PC software in one place — browsers, office, drivers, antivirus, dev tools, activators and more. Single click to the official source.",
    categories: "categories",
    softwareTitles: "software titles",
    officialSources: "Official sources only",
    searchPlaceholder: "Search all software — try 'Chrome', 'Office', 'Blender'...",
    resultsFor: "Results for",
    found: "found",
    clear: "Clear",
    noResults: "No software matched your search. Try another term.",
    categoriesLabel: "categories",
    footerTagline: "Your complete PC software solution & computer training academy",
    footerNote:
      "All listings link to official vendor download pages. Use only licensed software — piracy is illegal.",
    madeFor: "Serving Makhdumpur Pahoran & worldwide users",
    rights: "All Rights Reserved",
    contactTitle: "Academy Contact",
    contactInstructor: "Instructor",
    contactPhone: "Phone",
    contactAddress: "Address",
    contactWhatsapp: "WhatsApp",
    contactCall: "Call Now",
  },
  ur: {
    badge: "مکمل پی سی سافٹ ویئر پورٹل اور کمپیوٹر اکیڈمی",
    titleLine1: "المہریہ",
    titleLine2: "کمپیوٹر اکیڈمی",
    subtitle:
      "آپ کا تمام پی سی سافٹ ویئر ایک جگہ — براؤزرز، آفس، ڈرائیورز، اینٹی وائرس، ڈیولپمنٹ ٹولز اور بہت کچھ۔ ایک کلک میں سرکاری ذریعہ۔",
    categories: "اقسام",
    softwareTitles: "سافٹ ویئر",
    officialSources: "صرف سرکاری ذرائع",
    searchPlaceholder: "تمام سافٹ ویئر تلاش کریں — مثلاً 'Chrome'، 'Office'...",
    resultsFor: "تلاش کا نتیجہ",
    found: "ملے",
    clear: "صاف کریں",
    noResults: "آپ کی تلاش سے کوئی سافٹ ویئر میچ نہیں ہوا۔ کوئی اور لفظ آزمائیں۔",
    categoriesLabel: "اقسام",
    footerTagline: "آپ کا مکمل پی سی سافٹ ویئر حل اور کمپیوٹر ٹریننگ اکیڈمی",
    footerNote:
      "تمام لنکس سرکاری ڈاؤن لوڈ صفحات کی طرف ہیں۔ صرف لائسنس یافتہ سافٹ ویئر استعمال کریں۔",
    madeFor: "مخدوم پہوران اور دنیا بھر کے صارفین کی خدمت میں",
    rights: "جملہ حقوق محفوظ ہیں",
    contactTitle: "اکیڈمی رابطہ",
    contactInstructor: "انstrukٹر",
    contactPhone: "فون",
    contactAddress: "پتہ",
    contactWhatsapp: "واٹس ایپ",
    contactCall: "ابھی کال کریں",
  },
  roman: {
    badge: "Mukammal PC Software Portal aur Computer Academy",
    titleLine1: "AL-MEHRIA",
    titleLine2: "Computer Academy",
    subtitle:
      "Aap ka tamaam PC software aik jagah — browsers, office, drivers, antivirus, dev tools aur bohat kuch. Aik click mein official source.",
    categories: "categories",
    softwareTitles: "software",
    officialSources: "Sirf official sources",
    searchPlaceholder: "Tamam software talash karein — jaise 'Chrome', 'Office'...",
    resultsFor: "Talash ka nateeja",
    found: "milay",
    clear: "Saaf karein",
    noResults: "Aap ki talash se koi software match nahi hua. Koi aur lafz azmain.",
    categoriesLabel: "categories",
    footerTagline: "Aap ka mukammal PC software hal aur computer training academy",
    footerNote:
      "Tamam links official download pages ki taraf hain. Sirf licensed software istemal karein.",
    madeFor: "Makhdumpur Pahoran aur duniya bhar ke users ki khidmat mein",
    rights: "Tamam Huqooq Mahfooz Hain",
    contactTitle: "Academy Rabta",
    contactInstructor: "Instructor",
    contactPhone: "Phone",
    contactAddress: "Pata",
    contactWhatsapp: "WhatsApp",
    contactCall: "Abhi Call Karein",
  },
};

// Fix the Urdu instructor label (kept separate to avoid mixed rendering above)
translations.ur.contactInstructor = "انسٹرکٹر";
