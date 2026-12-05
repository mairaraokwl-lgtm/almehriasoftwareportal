const FALLBACK_HEADLINES = [
  "🎓 AL-MEHRIA Computer Academy — Admission Open! Naye batch har mahine ke pehle haftay mein shuru",
  "📞 Rabta: M Kashif Ismail — 0302 7822058 — Purana Lari Adda, Makhdumpur Pahoran",
];

async function tryFetch(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

/** Extracts Urdu headlines from 92 News RSS (with a CORS-friendly fallback via rss2json). */
export async function fetch92News(): Promise<string[]> {
  const rssUrl = "https://92newshd.tv/feed";
  const candidates = [
    `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&count=12`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(rssUrl)}`,
  ];

  for (const url of candidates) {
    const text = await tryFetch(url);
    if (!text) continue;
    let items: string[] = [];
    try {
      if (text.trimStart().startsWith("{")) {
        const json = JSON.parse(text);
        items = (json.items ?? [])
          .map((it: { title?: string }) => (it.title || "").trim())
          .filter(Boolean);
      } else {
        const doc = new DOMParser().parseFromString(text, "text/xml");
        items = Array.from(doc.querySelectorAll("item > title"))
          .map((el) => (el.textContent || "").trim())
          .filter(Boolean);
      }
    } catch {
      continue;
    }
    if (items.length) return items.slice(0, 12);
  }
  return FALLBACK_HEADLINES;
}
