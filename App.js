import React, { useMemo, useState, useEffect } from "react";

// DraKil OTT MVP+ Web Preview
// Single-file React app with TailwindCSS. No external assets required.
// Focus: micro-drama OTT per uploaded plan — home feed, player modal,
// search/filters, social, pricing, sponsorships, PDPL banner, CMS & Analytics.

// --- Demo Data (aligned with plan) ---
const MINI_DRAMAS = [
  { id: "m1", title: "Jakarta Minute", episodes: 40, duration: "1–2 min", genre: "Romance", tags: ["city", "office"], theme: "from-indigo-500 via-fuchsia-500 to-rose-500" },
  { id: "m2", title: "Kopi Crush", episodes: 40, duration: "1–2 min", genre: "Comedy", tags: ["cafe", "meet-cute"], theme: "from-cyan-500 via-sky-500 to-emerald-500" },
  { id: "m3", title: "Alley Whispers", episodes: 40, duration: "1–2 min", genre: "Thriller", tags: ["noir", "twist"], theme: "from-rose-500 via-orange-500 to-yellow-500" },
  { id: "m4", title: "Boarding House 12", episodes: 40, duration: "1–2 min", genre: "Comedy", tags: ["roommates", "chaos"], theme: "from-purple-500 via-pink-500 to-red-500" },
  { id: "m5", title: "Rain on Sudirman", episodes: 40, duration: "1–2 min", genre: "Romance", tags: ["rain", "metro"], theme: "from-amber-500 via-lime-500 to-teal-500" }
];

const SHORT_DRAMAS = [
  { id: "s1", title: "Ghost in the Mall", episodes: 5, duration: "4–5 min", genre: "Thriller", tags: ["urban legend"], theme: "from-slate-500 via-blue-500 to-indigo-600" },
  { id: "s2", title: "Startup Sweethearts", episodes: 5, duration: "4–5 min", genre: "RomCom", tags: ["founders", "pitch"], theme: "from-green-500 via-emerald-500 to-teal-600" },
  { id: "s3", title: "The Last Minangkabau", episodes: 5, duration: "4–5 min", genre: "Drama", tags: ["heritage", "family"], theme: "from-yellow-500 via-orange-500 to-rose-600" },
  { id: "s4", title: "Night Riders", episodes: 5, duration: "4–5 min", genre: "Action", tags: ["streets", "courier"], theme: "from-violet-500 via-fuchsia-500 to-pink-600" },
  { id: "s5", title: "Apartment 26B", episodes: 5, duration: "4–5 min", genre: "Mystery", tags: ["neighbors", "secrets"], theme: "from-red-500 via-rose-500 to-purple-600" }
];

const MAU_SERIES = [
  { year: 2026, mau: 30000, subs: 150, subsRev: 26982, adsRev: 12600, spon: 20000 },
  { year: 2027, mau: 80000, subs: 400, subsRev: 71952, adsRev: 34944, spon: 30000 },
  { year: 2028, mau: 180000, subs: 900, subsRev: 161892, adsRev: 84672, spon: 40000 },
  { year: 2029, mau: 300000, subs: 1800, subsRev: 323784, adsRev: 151200, spon: 50000 },
  { year: 2030, mau: 500000, subs: 3500, subsRev: 629580, adsRev: 252000, spon: 60000 },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
      {children}
    </span>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input type="checkbox" className="toggle toggle-primary" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="text-xs text-white/80">{label}</span>
    </label>
  );
}

function Pill({ children }) {
  return <span className="rounded-full bg-black/30 px-3 py-1 text-xs text-white border border-white/10">{children}</span>;
}

const genres = ["All", "Romance", "Comedy", "Thriller", "Drama", "Action"];

function WideCard({ item, onPlay }) {
  return (
    <div className="group relative min-w-[260px] max-w-[260px] aspect-[16/9] rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br "
      style={{ backgroundImage: undefined }}>
      <div className={`absolute inset-0 bg-gradient-to-br ${item.theme} opacity-90`}></div>
      <div className="absolute inset-0 p-3 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <Badge>{item.duration}</Badge>
          <Badge>{item.genre}</Badge>
        </div>
        <div>
          <h3 className="text-white text-lg font-bold drop-shadow-sm">{item.title}</h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-white/90">
            <span>{item.episodes} eps</span>
            <span>•</span>
            <span>{item.tags.join(" · ")}</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button onClick={() => onPlay(item)} className="rounded-xl bg-white/90 text-black text-xs font-semibold px-3 py-1.5 hover:bg-white">▶ Play</button>
            <button className="rounded-xl bg-black/40 text-white/90 text-xs font-semibold px-3 py-1.5 border border-white/20 hover:bg-black/60">＋ My List</button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
    </div>
  );
}

function Section({ title, children, action }) {
  return (
    <section className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-white text-xl font-bold">{title}</h2>
        {action}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {children}
      </div>
    </section>
  );
}

function Metric({ label, value, sub }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-white min-w-[150px]">
      <div className="text-sm text-white/70">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
      {sub && <div className="text-xs text-white/60">{sub}</div>}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
      <div className="h-full bg-gradient-to-r from-fuchsia-400 via-cyan-300 to-emerald-300" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function PlayerModal({ open, onClose, item, autoplay, adsOn, subtitles }) {
  const [showAd, setShowAd] = useState(false);
  const [started, setStarted] = useState(false);
  const [startMs, setStartMs] = useState(null);

  useEffect(() => {
    if (open) {
      const t0 = performance.now();
      const timer = setTimeout(() => {
        setStarted(true);
        const t1 = performance.now();
        setStartMs(Math.round(t1 - t0));
        if (adsOn) setShowAd(true);
      }, 600); // simulate cold-start <= ~1s
      return () => clearTimeout(timer);
    } else {
      setStarted(false); setShowAd(false); setStartMs(null);
    }
  }, [open, adsOn]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-5xl rounded-2xl bg-gradient-to-br from-black/60 to-black/30 border border-white/10 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="text-white/90 text-sm flex items-center gap-3">
            <Badge>{item?.duration}</Badge>
            <span className="font-medium">{item?.title}</span>
            {startMs !== null && <span className="text-white/60">• cold-start {startMs} ms (demo)</span>}
          </div>
          <button onClick={onClose} className="rounded-lg bg-white/10 text-white px-3 py-1.5 hover:bg-white/20">✕</button>
        </div>
        <div className="grid md:grid-cols-3 gap-0">
          <div className="md:col-span-2 p-4">
            <div className="aspect-video rounded-xl border border-white/10 overflow-hidden bg-black/60 flex items-center justify-center">
              {showAd ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-500 to-rose-500">
                  <div className="text-center text-black">
                    <div className="text-sm font-bold">Sponsored</div>
                    <div className="text-xl font-extrabold">Brand Story • 6s</div>
                    <button onClick={() => setShowAd(false)} className="mt-3 rounded-xl bg-black text-white px-3 py-1.5">Skip ▶</button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item?.theme} opacity-70`}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-white/90 text-3xl font-extrabold drop-shadow">{item?.title}</div>
                      <div className="text-white/70 mt-2 text-sm">Simulated HLS playback • {autoplay ? "Autoplay On" : "Autoplay Off"}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button className="rounded-xl bg-white/10 text-white px-3 py-1.5 border border-white/10 hover:bg-white/20">👍 Like</button>
                <button className="rounded-xl bg-white/10 text-white px-3 py-1.5 border border-white/10 hover:bg-white/20">💬 Comment</button>
                <button className="rounded-xl bg-white/10 text-white px-3 py-1.5 border border-white/10 hover:bg-white/20">🔗 Share</button>
              </div>
              <div className="text-xs text-white/70">Subtitles: {subtitles ? "On (ASR)" : "Off"}</div>
            </div>
            <div className="mt-3 space-y-2 text-xs text-white/70">
              <div>Auto-tags: <span className="text-white">city, romance, office</span> • Moderation: <span className="text-white">NSFW-safe</span> • Trending score: <span className="text-white">84</span></div>
              <div>Top comments: "Bikin baper!", "Ending-nya plot twist!"</div>
            </div>
          </div>
          <aside className="p-4 border-l border-white/10 bg-white/5">
            <div className="text-white text-sm font-semibold mb-2">Playback Controls</div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-white/80 text-sm"><span>Quality</span><span>Auto (HLS ABR)</span></div>
              <div className="flex items-center justify-between text-white/80 text-sm"><span>Speed</span><span>1.0×</span></div>
              <div className="flex items-center justify-between text-white/80 text-sm"><span>Autoplay</span><span>{autoplay ? "On" : "Off"}</span></div>
              <div className="flex items-center justify-between text-white/80 text-sm"><span>Subtitles</span><span>{subtitles ? "ID (ASR)" : "Off"}</span></div>
              <div className="pt-2">
                <div className="text-white/70 text-xs">QoE target (4G cold-start)</div>
                <ProgressBar value={started ? Math.min(100, 100 - Math.max(0, (startMs ?? 600) - 200) / 4) : 0} />
                <div className="text-white/60 text-xs mt-1">P50 ≤ 1.5s • P90 ≤ 2.0s</div>
              </div>
            </div>
            <div className="mt-4 text-xs text-white/60 space-y-1">
              <div>Secured with signed HLS URLs</div>
              <div>PDPL (ID) compliant: data subject rights honored</div>
              <div>PII encrypted at rest • JWT session</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Pricing() {
  return (
    <div className="rounded-2xl bg-gradient-to-tr from-fuchsia-600/30 via-cyan-600/20 to-emerald-600/20 border border-white/10 p-5 text-white">
      <div className="flex flex-col md:flex-row gap-5">
        <div className="flex-1">
          <div className="text-sm uppercase tracking-wider text-white/70">Monetization</div>
          <h3 className="text-2xl font-extrabold">Pick your plan</h3>
          <ul className="mt-3 text-sm list-disc list-inside text-white/80 space-y-1">
            <li>Ad-supported (free): pre/mid-rolls • Sponsored mini-episodes</li>
            <li>Premium <span className="font-semibold">$14.99/month</span>: no ads, offline (phase-2), early access</li>
            <li>Brand Partnerships: custom pre-rolls, product placement</li>
          </ul>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          <Metric label="eCPM (ads)" value="$2.5 → $3.0" sub="goal by 2030" />
          <Metric label="Premium conv." value="0.5% → 0.7%" sub="2026→2030" />
          <Metric label="Avg views/MAU" value="~20/month" sub="target" />
          <Metric label="Sponsorships" value="$20k → $60k" sub="annual" />
        </div>
      </div>
    </div>
  );
}

function ConsentBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto z-40 max-w-xl rounded-2xl bg-white/90 text-black p-4 shadow-2xl border border-black/10">
      <div className="text-sm font-semibold">Privacy & PDPL</div>
      <div className="text-xs mt-1 text-black/80">We process data in line with Indonesia's Personal Data Protection Law (Law No. 27/2022). Manage consents and data subject rights in Settings.</div>
      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => setOpen(false)} className="rounded-lg bg-black text-white text-xs px-3 py-1.5">Accept</button>
        <button onClick={() => setOpen(false)} className="rounded-lg bg-black/10 text-black text-xs px-3 py-1.5">Manage</button>
      </div>
    </div>
  );
}

function AnalyticsMini() {
  const total = useMemo(() => {
    return MAU_SERIES.reduce((acc, r) => acc + (r.subsRev + r.adsRev + r.spon), 0);
  }, []);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Metric label="MAU (2030)" value="500k" sub="target" />
      <Metric label="Subscribers (2030)" value="3,500" sub="global tier" />
      <Metric label="2026–30 Rev." value={`$${(total/1000).toFixed(1)}k`} sub="cum." />
      <Metric label="Seed EV" value="$280k" sub="pre-money" />
    </div>
  );
}

function CMSPanel() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Mini Drama");
  const [schedule, setSchedule] = useState("2025-10-01");
  const [moderation, setModeration] = useState(true);
  const [tags, setTags] = useState("romance, city, office");
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-5 text-white">
      <div className="text-sm font-semibold mb-3">CMS • Upload / Tag / Schedule</div>
      <div className="grid md:grid-cols-3 gap-3 text-sm">
        <div className="space-y-2">
          <label className="block text-white/70">Title</label>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Episode Title" className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
          <label className="block text-white/70 mt-2">Type</label>
          <select value={type} onChange={(e)=>setType(e.target.value)} className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white">
            <option>Mini Drama</option>
            <option>Short Drama</option>
            <option>Trailer</option>
          </select>
          <label className="block text-white/70 mt-2">Schedule</label>
          <input type="date" value={schedule} onChange={(e)=>setSchedule(e.target.value)} className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
        </div>
        <div className="space-y-2">
          <label className="block text-white/70">Video (HLS)</label>
          <input type="file" className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
          <label className="block text-white/70 mt-2">Poster</label>
          <input type="file" className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
          <label className="block text-white/70 mt-2">Tags (AI prefill)</label>
          <input value={tags} onChange={(e)=>setTags(e.target.value)} className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
        </div>
        <div className="space-y-2">
          <label className="block text-white/70">ASR Transcript</label>
          <textarea rows={5} placeholder="Auto-generated transcript (Whisper)" className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
          <div className="flex items-center justify-between">
            <span className="text-white/70">Moderation (NSFW-safe)</span>
            <input type="checkbox" checked={moderation} onChange={(e)=>setModeration(e.target.checked)} />
          </div>
          <button className="w-full rounded-xl bg-white/90 text-black font-semibold px-3 py-2 mt-2">Publish</button>
        </div>
      </div>
      <div className="text-xs text-white/60 mt-3">Backend/CMS ref: Strapi/Directus • Postgres • Supabase Auth • Node/Go APIs • Cloudflare Stream + R2</div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [autoplay, setAutoplay] = useState(true);
  const [adsOn, setAdsOn] = useState(true);
  const [subsOn, setSubsOn] = useState(true);
  const [item, setItem] = useState(null);
  const [subtitles, setSubtitles] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("home");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const filteredMini = useMemo(() => {
    return MINI_DRAMAS.filter(d => (genre === "All" || d.genre === genre) && d.title.toLowerCase().includes(query.toLowerCase()));
  }, [genre, query]);

  const filteredShort = useMemo(() => {
    return SHORT_DRAMAS.filter(d => (genre === "All" || d.genre === genre) && d.title.toLowerCase().includes(query.toLowerCase()));
  }, [genre, query]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b12] via-[#120b16] to-[#0a1013]">
      <ConsentBanner />
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-fuchsia-500 via-cyan-400 to-emerald-400"></div>
            <div className="text-white font-extrabold tracking-wide">DraKil</div>
            <div className="ml-2"><Badge>Micro-Drama</Badge></div>
          </div>
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xl mx-4">
            <div className="relative flex-1">
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search titles, tags…" className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-2 text-white" />
              <div className="absolute right-3 top-2 text-white/50">⌘K</div>
            </div>
            <select value={genre} onChange={(e)=>setGenre(e.target.value)} className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2 text-white">
              {genres.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Toggle label="Autoplay" checked={autoplay} onChange={setAutoplay} />
            <Toggle label="Ads" checked={adsOn} onChange={setAdsOn} />
            <Toggle label="Subs" checked={subtitles} onChange={setSubtitles} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            {loggedIn ? (
              <div className="flex items-center gap-2">
                <Pill>Hi, Creator ✨</Pill>
                <button onClick={()=>setTab("cms")} className="rounded-xl bg-white/10 text-white px-3 py-1.5 border border-white/10 hover:bg-white/20">CMS</button>
                <button onClick={()=>setTab("analytics")} className="rounded-xl bg-white/10 text-white px-3 py-1.5 border border-white/10 hover:bg-white/20">Analytics</button>
                <button onClick={()=>setLoggedIn(false)} className="rounded-xl bg-white text-black px-3 py-1.5">Log out</button>
              </div>
            ) : (
              <button onClick={()=>setTab("login")} className="rounded-xl bg-white text-black px-3 py-1.5">Sign in</button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <nav className="flex flex-wrap items-center gap-2 text-white/80 text-sm">
          {[
            ["home","Home"], ["explore","Explore"], ["originals","Originals"], ["my","My List"], ["cms","CMS"], ["analytics","Analytics"], ["login","Profile"]
          ].map(([key,label]) => (
            <button key={key} onClick={()=>setTab(key)} className={`px-3 py-1.5 rounded-full border ${tab===key?"bg-white text-black border-white":"bg-white/5 text-white border-white/10 hover:bg-white/10"}`}>{label}</button>
          ))}
        </nav>

        {tab === "home" && (
          <>
            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 rounded-3xl p-6 border border-white/10 bg-gradient-to-br from-fuchsia-700/40 via-cyan-700/20 to-emerald-700/20">
                <div className="text-white text-3xl font-extrabold leading-tight">Ultra‑short stories. <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-cyan-200 to-emerald-200">Fast starts</span>. High feels.</div>
                <div className="text-white/80 mt-2 text-sm">1–5 minute scripted micro-dramas made for Indonesia. Adaptive streaming, autoplay control, likes, comments, and shares. Email OTP login.</div>
                <div className="mt-4 flex items-center gap-2">
                  <button onClick={()=>setItem(MINI_DRAMAS[0])} className="rounded-xl bg-white text-black font-semibold px-4 py-2">▶ Start Watching</button>
                  <button onClick={()=>setTab("analytics")} className="rounded-xl bg-white/5 text-white border border-white/10 px-4 py-2">View Growth Plan</button>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <Badge>4G cold‑start ≤ 2s (target)</Badge>
                  <Badge>PDPL Ready</Badge>
                  <Badge>AI: tagging • ASR • moderation</Badge>
                </div>
              </div>
              <div className="rounded-3xl p-6 border border-white/10 bg-white/5">
                <div className="text-white text-sm font-semibold">Launch Indonesia (Q4)</div>
                <div className="text-white/70 text-xs">Target urban 18–34 • TikTok/IG teasers • Creator collabs • Sponsorship pilots</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Metric label="MAU (Y1)" value="30k" sub="target" />
                  <Metric label="Views/MAU" value="~20" sub="per month" />
                  <Metric label="Fill rate" value="~70%" sub="ads" />
                  <Metric label="Seed EV" value="$280k" sub="pre-money" />
                </div>
              </div>
            </div>

            <Section title="Mini Dramas (1–2 min)" action={<button className="rounded-xl bg-white/10 text-white border border-white/10 px-3 py-1.5 hover:bg-white/20">See all</button>}>
              {filteredMini.map(d => <WideCard key={d.id} item={d} onPlay={setItem} />)}
            </Section>

            <Section title="Short Dramas (4–5 min)" action={<button className="rounded-xl bg-white/10 text-white border border-white/10 px-3 py-1.5 hover:bg-white/20">See all</button>}>
              {filteredShort.map(d => <WideCard key={d.id} item={d} onPlay={setItem} />)}
            </Section>

            <div className="mt-6 grid lg:grid-cols-2 gap-4">
              <Pricing />
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5 text-white">
                <div className="text-sm font-semibold">Sponsorship Spotlight</div>
                <div className="mt-2 rounded-xl p-5 bg-gradient-to-r from-yellow-300 via-orange-400 to-rose-400 text-black">
                  <div className="text-xs font-bold uppercase tracking-wide">Telco Partner</div>
                  <div className="text-xl font-extrabold">Free Data Nights for DraKil</div>
                  <div className="text-sm">Stream after 10PM without data charges. Limited-time campus ambassador codes.</div>
                  <div className="mt-3 flex items-center gap-2">
                    <button className="rounded-xl bg-black text-white px-3 py-1.5">Claim Offer</button>
                    <button className="rounded-xl bg-black/10 text-black px-3 py-1.5">Learn more</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "explore" && (
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Section title="Trending Now">
                {[...filteredMini.slice(0,3), ...filteredShort.slice(0,3)].map(d => (
                  <WideCard key={d.id} item={d} onPlay={setItem} />
                ))}
              </Section>
              <Section title="Because you watched Romance">
                {filteredMini.filter(d=>d.genre==="Romance").map(d => <WideCard key={d.id} item={d} onPlay={setItem} />)}
              </Section>
            </div>
            <aside className="rounded-2xl p-5 border border-white/10 bg-white/5 text-white">
              <div className="text-sm font-semibold">Filters</div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <Pill>≤2 min</Pill>
                <Pill>4–5 min</Pill>
                <Pill>Indonesian</Pill>
                <Pill>Subtitles</Pill>
                <Pill>Romance</Pill>
                <Pill>Thriller</Pill>
              </div>
              <div className="mt-4 text-xs text-white/70">AI Recs: CTR 11.2% • Completion 71%</div>
              <div className="mt-2"><ProgressBar value={71} /></div>
              <div className="mt-4 text-xs text-white/60">Tip: Keep episodes under 90s for mobile snackability.</div>
            </aside>
          </div>
        )}

        {tab === "originals" && (
          <div className="mt-6">
            <Section title="Seven Sunday Originals">
              {SHORT_DRAMAS.map(d => <WideCard key={d.id} item={d} onPlay={setItem} />)}
            </Section>
          </div>
        )}

        {tab === "my" && (
          <div className="mt-6 text-white/80">Sign in to view your saved list, history, and continue watching.</div>
        )}

        {tab === "cms" && (
          <div className="mt-6">
            {loggedIn ? (
              <CMSPanel />
            ) : (
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-white">
                <div className="text-sm">You must sign in as a creator to access CMS.</div>
                <button onClick={()=>setTab("login")} className="mt-3 rounded-xl bg-white text-black px-3 py-1.5">Sign in</button>
              </div>
            )}
          </div>
        )}

        {tab === "analytics" && (
          <div className="mt-6 grid lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 text-white">
              <div className="text-sm font-semibold">5‑Year Growth Snapshot</div>
              <AnalyticsMini />
              <div className="mt-4 text-xs text-white/60">Note: Ads fill ~70%, eCPM $2.5 → $3.0; Premium global-tier, local monetization via ads & sponsorships.</div>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 text-white">
              <div className="text-sm font-semibold">Risks & Mitigations</div>
              <ul className="mt-2 text-sm space-y-1 text-white/80 list-disc list-inside">
                <li>Price sensitivity → lead with ads/sponsorships</li>
                <li>Content costs → completion gates, brand-funded content</li>
                <li>Ad cycles → diversify networks, direct deals</li>
                <li>Privacy → PDPL compliance & incident playbooks</li>
                <li>QoE → edge CDN, prefetch, signed HLS</li>
              </ul>
            </div>
          </div>
        )}

        {tab === "login" && (
          <div className="mt-6 grid lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-white">
              <div className="text-sm font-semibold">Sign in • Email OTP</div>
              <div className="mt-3 grid gap-3 max-w-sm text-sm">
                <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@email.com" className="rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
                <button onClick={()=>alert("OTP sent (demo)")} className="rounded-xl bg-white text-black px-3 py-2">Send OTP</button>
                <input value={otp} onChange={(e)=>setOtp(e.target.value)} placeholder="Enter OTP" className="rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-white" />
                <button onClick={()=>setLoggedIn(true)} className="rounded-xl bg-white/90 text-black px-3 py-2 font-semibold">Verify & Continue</button>
              </div>
              <div className="text-xs text-white/60 mt-3">By continuing you agree to our Terms & PDPL notice.</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/20 to-emerald-500/20 border border-white/10 p-6 text-white">
              <div className="text-sm font-semibold">Your Benefits</div>
              <ul className="mt-2 text-sm space-y-1 text-white/80 list-disc list-inside">
                <li>Continue watching across devices</li>
                <li>Comment, like, and share episodes</li>
                <li>Creator mode: upload & schedule (CMS)</li>
                <li>Premium: ad‑free, early access</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-10 pt-6 text-white/60">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span>© {new Date().getFullYear()} Seven Sunday Films • DraKil</span>
          <span>•</span>
          <span>Tech: Cloudflare Stream & R2 • HLS ABR • Postgres • Node/Go • Supabase Auth</span>
          <span>•</span>
          <span>Security: JWT • Signed HLS • PII encryption</span>
        </div>
      </footer>

      <PlayerModal open={!!item} onClose={()=>setItem(null)} item={item} autoplay={autoplay} adsOn={adsOn && !subsOn} subtitles={subtitles} />
    </div>
  );
}
