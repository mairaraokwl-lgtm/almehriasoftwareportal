import { useMemo, useState } from "react";
import {
  Film, Search, Play, Download, Star, Calendar,
  Globe, Tag, ExternalLink, Flame, TrendingUp, Clock,
  Award, User, ChevronDown,
} from "lucide-react";
import { useToast } from "./Toast";

type Movie = {
  title: string;
  desc: string;
  year: number;
  rating: number;
  genre: string;
  language: "hindi" | "tamil" | "english" | "telugu" | "urdu";
  kind: "watch" | "download" | "both";
  url: string;
  isFree: boolean;
  isNew: boolean;
  isFamous: boolean;
  actors: string[];
};

type MovieSite = {
  name: string;
  desc: string;
  url: string;
  categories: string[];
  isFree: boolean;
};

const movieSites: MovieSite[] = [
  { name: "YouTube Movies", desc: "Free & paid movies, full length", url: "https://www.youtube.com/feed/storefront", categories: ["All"], isFree: true },
  { name: "Tubi TV", desc: "Free legal movies & TV shows", url: "https://tubitv.com/", categories: ["All", "Horror", "Action"], isFree: true },
  { name: "Pluto TV", desc: "Free live TV + on-demand movies", url: "https://pluto.tv/", categories: ["All"], isFree: true },
  { name: "Plex Movies", desc: "Free movies & live TV", url: "https://www.plex.tv/watch-free", categories: ["All"], isFree: true },
  { name: "Crackle", desc: "Sony's free movie streaming", url: "https://www.crackle.com/", categories: ["All", "Action"], isFree: true },
  { name: "Vudu Free", desc: "Free with ads movies", url: "https://www.vudu.com/content/movies/home", categories: ["All"], isFree: true },
  { name: "IMDb TV", desc: "Amazon's free movie channel", url: "https://www.imdb.com/tv/", categories: ["All"], isFree: true },
  { name: "Kanopy", desc: "Free with library card", url: "https://www.kanopy.com/", categories: ["All", "Classic"], isFree: true },
  { name: "Hoopla", desc: "Free with library card", url: "https://www.hoopladigital.com/", categories: ["All"], isFree: true },
  { name: "Archive.org Movies", desc: "Public domain classic films", url: "https://archive.org/details/movies", categories: ["Classic", "Old"], isFree: true },
  { name: "Hotstar (Disney+)", desc: "Hindi movies, shows & sports", url: "https://www.hotstar.com/", categories: ["Hindi", "Tamil"], isFree: false },
  { name: "Netflix", desc: "Premium streaming — all languages", url: "https://www.netflix.com/", categories: ["All"], isFree: false },
  { name: "Amazon Prime Video", desc: "Movies in Hindi, Tamil, English", url: "https://www.primevideo.com/", categories: ["All", "Hindi", "Tamil"], isFree: false },
  { name: "ZEE5", desc: "Hindi & regional movies free tier", url: "https://www.zee5.com/movies", categories: ["Hindi", "Tamil", "Telugu"], isFree: false },
  { name: "SonyLIV", desc: "Hindi movies & shows", url: "https://www.sonyliv.com/", categories: ["Hindi"], isFree: false },
  { name: "Aha", desc: "Telugu & Tamil movies", url: "https://www.aha.video/", categories: ["Telugu", "Tamil"], isFree: false },
  { name: "MX Player", desc: "Free Hindi & regional movies", url: "https://www.mxplayer.in/", categories: ["Hindi", "Tamil", "Telugu"], isFree: true },
  { name: "JioCinema", desc: "Free Hindi movies for Jio users", url: "https://www.jiocinema.com/", categories: ["Hindi"], isFree: true },
  { name: "Viki", desc: "Asian movies & dramas dubbed", url: "https://www.viki.com/", categories: ["Korean", "Chinese"], isFree: true },
  { name: "Popcornflix", desc: "Free full-length movies", url: "https://popcornflix.com/", categories: ["All"], isFree: true },
];

const movies: Movie[] = [
  // Hindi Dubbed
  { title: "KGF Chapter 2 (Hindi Dubbed)", desc: "Action blockbuster — Rocky's rise to power", year: 2022, rating: 8.4, genre: "Action", language: "hindi", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Yash", "Sanjay Dutt", "Raveena Tandon"] },
  { title: "RRR (Hindi Dubbed)", desc: "Epic action drama — two freedom fighters", year: 2022, rating: 7.8, genre: "Action/Drama", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: false, isFamous: true, actors: ["Ram Charan", "Jr NTR", "Ajay Devgn"] },
  { title: "Pushpa (Hindi Dubbed)", desc: "Smuggler's rise in red sandalwood trade", year: 2021, rating: 7.6, genre: "Action/Thriller", language: "hindi", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Allu Arjun", "Rashmika Mandanna"] },
  { title: "Baahubali 2 (Hindi Dubbed)", desc: "Epic conclusion to the saga", year: 2017, rating: 8.2, genre: "Action/Epic", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: false, isFamous: true, actors: ["Prabhas", "Anushka Shetty", "Rana Daggubati"] },
  { title: "Dangal (Hindi)", desc: "Wrestling biopic — Aamir Khan", year: 2016, rating: 8.3, genre: "Sports/Drama", language: "hindi", kind: "watch", url: "https://www.hotstar.com/", isFree: false, isNew: false, isFamous: true, actors: ["Aamir Khan", "Fatima Sana Shaikh"] },
  { title: "3 Idiots (Hindi)", desc: "Comedy-drama about education system", year: 2009, rating: 8.4, genre: "Comedy/Drama", language: "hindi", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Aamir Khan", "R Madhavan", "Sharman Joshi"] },
  { title: "Drishyam 2 (Hindi)", desc: "Thriller sequel — Ajay Devgn", year: 2022, rating: 8.4, genre: "Thriller", language: "hindi", kind: "both", url: "https://www.hotstar.com/", isFree: false, isNew: true, isFamous: true, actors: ["Ajay Devgn", "Tabu", "Akshaye Khanna"] },
  { title: "Pathaan (Hindi)", desc: "SRK action spy thriller", year: 2023, rating: 7.0, genre: "Action/Thriller", language: "hindi", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: true, isFamous: true, actors: ["Shah Rukh Khan", "Deepika Padukone", "John Abraham"] },
  { title: "Jawan (Hindi)", desc: "SRK mass action entertainer", year: 2023, rating: 7.6, genre: "Action", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: true, actors: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"] },
  { title: "Animal (Hindi)", desc: "Ranbir Kapoor action drama", year: 2023, rating: 6.4, genre: "Action/Drama", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: false, actors: ["Ranbir Kapoor", "Rashmika Mandanna", "Anil Kapoor"] },
  { title: "PK (Hindi)", desc: "Satirical comedy — alien in Delhi", year: 2014, rating: 8.1, genre: "Comedy/Drama", language: "hindi", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Aamir Khan", "Anushka Sharma"] },
  { title: "Sholay (Hindi Classic)", desc: "Greatest Bollywood action film ever", year: 1975, rating: 8.2, genre: "Action/Classic", language: "hindi", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Amitabh Bachchan", "Dharmendra", "Amjad Khan"] },
  { title: "Andaz Apna Apna (Hindi)", desc: "Cult comedy classic", year: 1994, rating: 8.1, genre: "Comedy", language: "hindi", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: false, actors: ["Aamir Khan", "Salman Khan", "Raveena Tandon"] },
  { title: "Zindagi Na Milegi Dobara", desc: "Road trip comedy drama", year: 2011, rating: 8.1, genre: "Comedy/Drama", language: "hindi", kind: "watch", url: "https://www.netflix.com/", isFree: false, isNew: false, isFamous: true, actors: ["Hrithik Roshan", "Farhan Akhtar", "Abhay Deol"] },
  { title: "Stree (Hindi)", desc: "Horror comedy — small town", year: 2018, rating: 7.5, genre: "Horror/Comedy", language: "hindi", kind: "both", url: "https://www.hotstar.com/", isFree: false, isNew: false, isFamous: true, actors: ["Rajkummar Rao", "Shraddha Kapoor"] },

  // Tamil Dubbed
  { title: "Vikram (Tamil)", desc: "Kamal Haasan action thriller", year: 2022, rating: 8.3, genre: "Action/Thriller", language: "tamil", kind: "both", url: "https://www.hotstar.com/", isFree: false, isNew: false, isFamous: true, actors: ["Kamal Haasan", "Vijay Sethupathi", "Fahadh Faasil"] },
  { title: "Master (Tamil)", desc: "Vijay vs Vijay Sethupathi", year: 2021, rating: 7.3, genre: "Action/Drama", language: "tamil", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Vijay", "Vijay Sethupathi"] },
  { title: "Jailer (Tamil)", desc: "Rajinikanth blockbuster", year: 2023, rating: 7.2, genre: "Action/Comedy", language: "tamil", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: true, isFamous: true, actors: ["Rajinikanth", "Mohanlal"] },
  { title: "Leo (Tamil)", desc: "Thalapathy Vijay action", year: 2023, rating: 7.1, genre: "Action", language: "tamil", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: true, actors: ["Vijay", "Sanjay Dutt"] },
  { title: "Kaithi (Tamil)", desc: "Action thriller — Karthi", year: 2019, rating: 8.4, genre: "Action/Thriller", language: "tamil", kind: "watch", url: "https://www.hotstar.com/", isFree: false, isNew: false, isFamous: true, actors: ["Karthi", "Narain"] },
  { title: "Soorarai Pottru (Tamil)", desc: "Inspirational biopic — Suriya", year: 2020, rating: 8.6, genre: "Drama", language: "tamil", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Suriya", "Aparna Balamurali"] },
  { title: "2.0 (Tamil/Hindi)", desc: "Rajinikanth sci-fi sequel to Robot", year: 2018, rating: 6.1, genre: "Sci-Fi/Action", language: "tamil", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Rajinikanth", "Akshay Kumar", "Amy Jackson"] },

  // English Dubbed
  { title: "Avatar: Way of Water", desc: "Sci-fi epic sequel", year: 2022, rating: 7.6, genre: "Sci-Fi/Action", language: "english", kind: "both", url: "https://www.disneyplus.com/", isFree: false, isNew: true, isFamous: true, actors: ["Sam Worthington", "Zoe Saldana"] },
  { title: "Oppenheimer", desc: "Biographical thriller — Nolan", year: 2023, rating: 8.3, genre: "Drama/History", language: "english", kind: "both", url: "https://www.peacocktv.com/", isFree: false, isNew: true, isFamous: true, actors: ["Cillian Murphy", "Robert Downey Jr", "Emily Blunt"] },
  { title: "Dune Part Two", desc: "Sci-fi epic continuation", year: 2024, rating: 8.5, genre: "Sci-Fi", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: true, isFamous: true, actors: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"] },
  { title: "John Wick 4", desc: "Keanu Reeves action", year: 2023, rating: 7.7, genre: "Action", language: "english", kind: "both", url: "https://www.peacocktv.com/", isFree: false, isNew: true, isFamous: true, actors: ["Keanu Reeves", "Donnie Yen"] },
  { title: "The Batman", desc: "Dark knight reboot", year: 2022, rating: 7.8, genre: "Action/Crime", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: false, isFamous: true, actors: ["Robert Pattinson", "Zoë Kravitz"] },
  { title: "Top Gun Maverick", desc: "Tom Cruise action sequel", year: 2022, rating: 8.3, genre: "Action/Drama", language: "english", kind: "both", url: "https://www.paramountplus.com/", isFree: false, isNew: false, isFamous: true, actors: ["Tom Cruise", "Miles Teller"] },
  { title: "Inception", desc: "Dream within a dream — Nolan", year: 2010, rating: 8.8, genre: "Sci-Fi/Thriller", language: "english", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: false, isFamous: true, actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"] },
  { title: "The Dark Knight", desc: "Heath Ledger's Joker masterpiece", year: 2008, rating: 9.0, genre: "Action/Crime", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: false, isFamous: true, actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"] },
  { title: "Interstellar", desc: "Space exploration epic — Nolan", year: 2014, rating: 8.7, genre: "Sci-Fi/Drama", language: "english", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Matthew McConaughey", "Anne Hathaway"] },
  { title: "The Godfather", desc: "Greatest film ever made", year: 1972, rating: 9.2, genre: "Crime/Classic", language: "english", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Marlon Brando", "Al Pacino", "James Caan"] },
  { title: "Forrest Gump", desc: "Life journey of a simple man", year: 1994, rating: 8.8, genre: "Drama/Classic", language: "english", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: true, actors: ["Tom Hanks", "Robin Wright"] },
  { title: "The Shawshank Redemption", desc: "Prison drama masterpiece", year: 1994, rating: 9.3, genre: "Drama/Classic", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: false, isFamous: true, actors: ["Tim Robbins", "Morgan Freeman"] },

  // Horror
  { title: "The Conjuring (Horror)", desc: "Paranormal investigators — true story", year: 2013, rating: 7.5, genre: "Horror", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: false, isFamous: true, actors: ["Vera Farmiga", "Patrick Wilson"] },
  { title: "Hereditary (Horror)", desc: "Psychological horror masterpiece", year: 2018, rating: 7.3, genre: "Horror", language: "english", kind: "both", url: "https://www.primevideo.com/", isFree: false, isNew: false, isFamous: false, actors: ["Toni Collette", "Alex Wolff"] },
  { title: "Bhool Bhulaiyaa 2 (Horror/Comedy)", desc: "Kartik Aaryan horror comedy", year: 2022, rating: 5.7, genre: "Horror/Comedy", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: false, actors: ["Kartik Aaryan", "Kiara Advani"] },
  { title: "Pisasu (Tamil Horror)", desc: "Horror by Mysskin", year: 2014, rating: 7.3, genre: "Horror", language: "tamil", kind: "watch", url: "https://www.hotstar.com/", isFree: false, isNew: false, isFamous: false, actors: ["Prayaga Martin", "Karthik"] },
  { title: "The Nun (Horror)", desc: "Conjuring universe horror", year: 2018, rating: 5.3, genre: "Horror", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: false, isFamous: true, actors: ["Taissa Farmiga", "Demián Bichir"] },
  { title: "Talk to Me (Horror)", desc: "2023 horror hit — supernatural", year: 2023, rating: 7.1, genre: "Horror", language: "english", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: false, actors: ["Sophie Wilde", "Joe Bird"] },
  { title: "Evil Dead Rise (Horror)", desc: "Gory horror sequel", year: 2023, rating: 6.5, genre: "Horror", language: "english", kind: "both", url: "https://www.max.com/", isFree: false, isNew: true, isFamous: false, actors: ["Alyssa Sutherland", "Lily Sullivan"] },
  { title: "Stree 2 (Horror/Comedy)", desc: "Hindi horror comedy sequel", year: 2024, rating: 7.5, genre: "Horror/Comedy", language: "hindi", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: true, actors: ["Rajkummar Rao", "Shraddha Kapoor"] },

  // Free Movies
  { title: "Night of the Living Dead", desc: "Classic zombie horror — free", year: 1968, rating: 7.8, genre: "Horror/Classic", language: "english", kind: "watch", url: "https://archive.org/details/night_of_the_living_dead", isFree: true, isNew: false, isFamous: true, actors: ["Duane Jones", "Judith O'Dea"] },
  { title: "Charade (Free Classic)", desc: "Cary Grant + Audrey Hepburn thriller", year: 1963, rating: 7.9, genre: "Classic/Thriller", language: "english", kind: "watch", url: "https://archive.org/details/Charade1963", isFree: true, isNew: false, isFamous: true, actors: ["Cary Grant", "Audrey Hepburn"] },
  { title: "His Girl Friday (Free)", desc: "Classic comedy — free", year: 1940, rating: 7.7, genre: "Classic/Comedy", language: "english", kind: "watch", url: "https://archive.org/details/HisGirlFriday", isFree: true, isNew: false, isFamous: false, actors: ["Cary Grant", "Rosalind Russell"] },
  { title: "Plan 9 from Outer Space (Free)", desc: "So-bad-it's-good cult classic", year: 1959, rating: 3.9, genre: "Classic/Sci-Fi", language: "english", kind: "watch", url: "https://archive.org/details/Plan9FromOuterSpace", isFree: true, isNew: false, isFamous: false, actors: ["Bela Lugosi", "Tor Johnson"] },
  { title: "Nosferatu (Free Classic Horror)", desc: "Original vampire film — 1922", year: 1922, rating: 7.4, genre: "Horror/Classic", language: "english", kind: "watch", url: "https://archive.org/details/Nosferatu_201712", isFree: true, isNew: false, isFamous: true, actors: ["Max Schreck"] },

  // Telugu
  { title: "Salaar (Telugu)", desc: "Prabhas action epic", year: 2023, rating: 6.5, genre: "Action", language: "telugu", kind: "both", url: "https://www.netflix.com/", isFree: false, isNew: true, isFamous: true, actors: ["Prabhas", "Prithviraj Sukumaran"] },
  { title: "HanuMan (Telugu)", desc: "Superhero mythological action", year: 2024, rating: 7.8, genre: "Action/Fantasy", language: "telugu", kind: "both", url: "https://www.zee5.com/", isFree: false, isNew: true, isFamous: true, actors: ["Teja Sajja", "Amritha Aiyer"] },

  // Urdu
  { title: "The Legend of Maula Jatt", desc: "Pakistani blockbuster action", year: 2022, rating: 8.6, genre: "Action/Drama", language: "urdu", kind: "both", url: "https://www.youtube.com/", isFree: false, isNew: true, isFamous: true, actors: ["Fawad Khan", "Hamza Ali Abbasi", "Mahira Khan"] },
  { title: "Joyland (Urdu)", desc: "Pakistani acclaimed drama", year: 2022, rating: 7.6, genre: "Drama", language: "urdu", kind: "watch", url: "https://www.primevideo.com/", isFree: false, isNew: true, isFamous: true, actors: ["Ali Junejo", "Rasti Farooq"] },
];

const langLabels: Record<string, string> = {
  hindi: "Hindi Dubbed",
  tamil: "Tamil Dubbed",
  english: "English",
  telugu: "Telugu",
  urdu: "Urdu",
};

const langColors: Record<string, string> = {
  hindi: "from-amber-500 to-orange-500",
  tamil: "from-sky-500 to-blue-600",
  english: "from-emerald-500 to-teal-500",
  telugu: "from-rose-500 to-pink-500",
  urdu: "from-violet-500 to-purple-500",
};

type Tab = "all" | "famous" | "new" | "free";

export function MoviesPortal() {
  const { notify } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [activeLang, setActiveLang] = useState<string>("all");
  const [activeGenre, setActiveGenre] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [actorFilter, setActorFilter] = useState<string>("");

  const years = useMemo(() => {
    const set = new Set(movies.map((m) => m.year));
    return Array.from(set).sort((a, b) => b - a);
  }, []);

  const allActors = useMemo(() => {
    const set = new Set<string>();
    movies.forEach((m) => m.actors.forEach((a) => set.add(a)));
    return Array.from(set).sort();
  }, []);

  const genres = useMemo(() => {
    const set = new Set(movies.map((m) => m.genre.split("/")[0]));
    return ["all", ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    let list = movies;
    if (activeTab === "famous") list = list.filter((m) => m.isFamous);
    if (activeTab === "new") list = list.filter((m) => m.isNew);
    if (activeTab === "free") list = list.filter((m) => m.isFree);
    if (activeLang !== "all") list = list.filter((m) => m.language === activeLang);
    if (activeGenre !== "all") list = list.filter((m) => m.genre.toLowerCase().includes(activeGenre.toLowerCase()));
    if (showFreeOnly) list = list.filter((m) => m.isFree);
    if (yearFilter !== "all") list = list.filter((m) => m.year === parseInt(yearFilter));
    if (actorFilter) list = list.filter((m) => m.actors.some((a) => a.toLowerCase().includes(actorFilter.toLowerCase())));
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.desc.toLowerCase().includes(q) ||
          m.actors.some((a) => a.toLowerCase().includes(q)) ||
          String(m.year).includes(q)
      );
    }
    return list;
  }, [activeTab, activeLang, activeGenre, query, showFreeOnly, yearFilter, actorFilter]);

  const openMovie = (m: Movie) => {
    window.open(m.url, "_blank", "noopener,noreferrer");
    notify(`${m.title} — ${m.kind === "download" ? "download" : "watch"} page opening`, "success");
  };

  const openSite = (s: MovieSite) => {
    window.open(s.url, "_blank", "noopener,noreferrer");
    notify(`${s.name} opening`, "success");
  };

  const newMovies = movies.filter((m) => m.isNew);
  const famousCount = movies.filter((m) => m.isFamous).length;
  const freeCount = movies.filter((m) => m.isFree).length;

  const tabs: { key: Tab; label: string; icon: typeof Film; count: number }[] = [
    { key: "all", label: "All Movies", icon: Film, count: movies.length },
    { key: "famous", label: "Famous Movies", icon: Award, count: famousCount },
    { key: "new", label: "New Arrivals", icon: Flame, count: newMovies.length },
    { key: "free", label: "Free Movies", icon: Star, count: freeCount },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-rose-500/30 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 shadow-lg">
            <Film className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Movies Portal</h3>
            <p className="text-sm text-slate-400">Hindi · Tamil · English dubbed · Horror · Free — watch & download</p>
          </div>
        </div>

        {/* New arrivals ticker */}
        {newMovies.length > 0 && (
          <div className="mb-4 flex items-center gap-2 overflow-x-auto rounded-xl border border-amber-500/30 bg-amber-500/10 p-2">
            <Flame className="h-5 w-5 shrink-0 text-amber-400" />
            <span className="text-xs font-bold text-amber-300 shrink-0">NEW:</span>
            <div className="flex gap-3">
              {newMovies.map((m, i) => (
                <button
                  key={i}
                  onClick={() => openMovie(m)}
                  className="whitespace-nowrap text-xs text-amber-200 hover:text-white hover:underline"
                >
                  {m.title} ·
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search + Free toggle */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, actors, year... 'SRK', 'Nolan', '2023'"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-rose-400/50"
            />
          </div>
          <button
            onClick={() => setShowFreeOnly((v) => !v)}
            className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              showFreeOnly
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                : "bg-white/10 text-slate-300 hover:bg-white/20"
            }`}
          >
            <Star className="h-4 w-4" /> Free Only
          </button>
        </div>

        {/* Year + Actor filters */}
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label className="mb-1 block text-xs text-slate-400">Year</label>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-rose-400"
            >
              <option value="all">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-xs text-slate-400">Actor</label>
            <select
              value={actorFilter}
              onChange={(e) => setActorFilter(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-rose-400"
            >
              <option value="">All Actors</option>
              {allActors.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                activeTab === t.key
                  ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
              <span className="rounded-full bg-black/20 px-1.5 text-xs">{t.count}</span>
            </button>
          );
        })}
      </div>

      {/* Language filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveLang("all")}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            activeLang === "all" ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white" : "bg-white/5 text-slate-400 hover:bg-white/10"
          }`}
        >
          <Globe className="h-4 w-4" /> All
        </button>
        {Object.entries(langLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveLang(key)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
              activeLang === key ? `bg-gradient-to-r ${langColors[key]} text-white` : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Genre filters */}
      <div className="flex flex-wrap gap-2">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(g)}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
              activeGenre === g ? "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30" : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            <Tag className="h-3 w-3" /> {g === "all" ? "All Genres" : g}
          </button>
        ))}
      </div>

      {/* Movie cards */}
      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-slate-400">No movies found. Try a different search, actor, or year.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((m, i) => (
            <div
              key={i}
              className="group glass rounded-2xl border border-white/10 p-4 transition-all hover:-translate-y-1 hover:border-rose-400/40 hover:bg-white/[0.07] animate-fade-up"
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className={`rounded-full bg-gradient-to-r ${langColors[m.language]} px-2 py-0.5 text-[10px] font-bold uppercase text-white`}>
                  {langLabels[m.language]}
                </span>
                <div className="flex gap-1">
                  {m.isFamous && <span className="flex items-center gap-0.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold text-white"><Award className="h-2.5 w-2.5" /> FAMOUS</span>}
                  {m.isNew && <span className="rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white">NEW</span>}
                  {m.isFree && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">FREE</span>}
                </div>
              </div>
              <h4 className="text-sm font-bold text-white leading-snug">{m.title}</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed line-clamp-2">{m.desc}</p>
              {/* Actors */}
              <div className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-500">
                <User className="h-3 w-3 shrink-0" />
                <span className="truncate">{m.actors.join(", ")}</span>
              </div>
              <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1"><Star className="h-3 w-3 text-amber-400" /> {m.rating}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {m.year}</span>
                <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> {m.genre}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => openMovie(m)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 px-3 py-2 text-xs font-bold text-white transition-all hover:scale-105"
                >
                  {m.kind === "download" ? <Download className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {m.kind === "download" ? "Download" : m.kind === "both" ? "Watch / Download" : "Watch"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Streaming sites */}
      <div className="glass rounded-2xl border border-white/10 p-4">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-400" />
          <span className="text-sm font-bold text-white">Movie Streaming Sites</span>
          <span className="text-xs text-slate-500">— {movieSites.length} sites</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {movieSites.map((s, i) => (
            <button
              key={i}
              onClick={() => openSite(s)}
              className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left transition-all hover:border-sky-400/30 hover:bg-white/[0.05]"
            >
              <ExternalLink className="h-4 w-4 text-sky-400 shrink-0 group-hover:scale-110" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white truncate">{s.name}</span>
                  {s.isFree && <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">FREE</span>}
                </div>
                <span className="text-xs text-slate-500 truncate block">{s.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="glass rounded-2xl border border-amber-500/20 p-4">
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p className="text-xs text-slate-400">
            <span className="font-bold text-amber-300">Note:</span> All movie links go to official streaming platforms (YouTube, Netflix, Prime, etc.). We do not host or link to pirated content. Use only legal streaming services.
          </p>
        </div>
      </div>
    </div>
  );
}
