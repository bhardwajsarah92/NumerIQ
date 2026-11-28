"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const GLITCH_QUOTES = [
  "BZZT! Numbers are vanishing... equations are scrambling... NUMERIQ is mine!",
  "Memorizing formulas won't save your world—only true problem-solving can restore order!",
  "Small Glitch, Advanced Glitch, or my Ultimate Form... which realm dare you enter?",
  "Denominators broken. Unknown variables hidden. Think you can repair the system?",
];

const GRADE_MISSIONS = [
  {
    grade: "3",
    title: "Grade 3: Small Glitch",
    tag: "SECTOR 01 // BEGINNER",
    corruptedTopics: "Disappearing Numbers, Addition, Subtraction & Visual Fractions",
    labPreview: "Fraction Repair Chamber",
    gradient: "from-cyan-500 to-blue-600",
    glow: "hover:shadow-cyan-500/25 border-cyan-500/30",
    badge: "text-cyan-300 bg-cyan-500/15 border-cyan-500/30",
  },
  {
    grade: "6",
    title: "Grade 6: Advanced Glitch",
    tag: "SECTOR 02 // INTERMEDIATE",
    corruptedTopics: "Scrambled Decimals, Place Value & Multi-Step Operations",
    labPreview: "Decimal & Place Value Decoder",
    gradient: "from-purple-500 to-indigo-600",
    glow: "hover:shadow-purple-500/25 border-purple-500/30",
    badge: "text-purple-300 bg-purple-500/15 border-purple-500/30",
  },
  {
    grade: "9",
    title: "Grade 9: Ultimate Glitch",
    tag: "SECTOR 03 // FINAL BOSS",
    corruptedTopics: "Hidden Algebra Variables, Linear Relations & Slope",
    labPreview: "Slope & Line Stabilizer",
    gradient: "from-fuchsia-500 to-rose-600",
    glow: "hover:shadow-fuchsia-500/25 border-fuchsia-500/30",
    badge: "text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-500/30",
  },
];

const FLOATING_SYMBOLS = [
  { char: "∞", style: { top: "12%", left: "6%" }, size: "text-5xl", color: "text-purple-500/25" },
  { char: "π", style: { top: "20%", right: "8%" }, size: "text-6xl", color: "text-cyan-400/20" },
  { char: "÷", style: { top: "58%", left: "4%" }, size: "text-5xl", color: "text-fuchsia-500/25" },
  { char: "√", style: { top: "72%", right: "10%" }, size: "text-6xl", color: "text-purple-400/20" },
  { char: "×", style: { top: "40%", left: "46%" }, size: "text-4xl", color: "text-cyan-500/20" },
  { char: "+", style: { top: "86%", left: "32%" }, size: "text-5xl", color: "text-fuchsia-400/20" },
];
export default function HomePage() {
  const [heroName, setHeroName] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("6");
  const [savedProfile, setSavedProfile] = useState<{ name: string; grade: string } | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const fullQuote = GLITCH_QUOTES[quoteIndex];
    setDisplayedText("");
    let i = 0;

    const typeTimer = setInterval(() => {
      i++;
      setDisplayedText(fullQuote.slice(0, i));
      if (i >= fullQuote.length) {
        clearInterval(typeTimer);
      }
    }, 30);

    return () => clearInterval(typeTimer);
  }, [quoteIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % GLITCH_QUOTES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("numeriq_hero");
    if (stored) {
      const parsed = JSON.parse(stored);
      setSavedProfile(parsed);
      setHeroName(parsed.name);
      setSelectedGrade(parsed.grade);
    }
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const profile = {
      name: heroName.trim() || "Math Hero",
      grade: selectedGrade,
    };
    localStorage.setItem("numeriq_hero", JSON.stringify(profile));
    setSavedProfile(profile);
  };

  return (
    <main className="relative min-h-screen bg-[#060811] text-slate-100 overflow-x-hidden selection:bg-fuchsia-500 selection:text-white">
      {/* Cyber Grid + Scanlines + Neon Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 scanlines" />
      <div className="pointer-events-none fixed -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-purple-600/25 blur-3xl z-0" />
      <div className="pointer-events-none fixed top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-500/20 blur-3xl z-0" />
      <div className="pointer-events-none fixed -bottom-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-fuchsia-600/20 blur-3xl z-0" />

      {/* Floating Corrupted Symbols */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden font-mono font-black select-none">
        {FLOATING_SYMBOLS.map((sym, i) => (
          <span
            key={i}
            style={sym.style}
            className={`absolute ${sym.size} ${sym.color} animate-float`}
          >
            {sym.char}
          </span>
        ))}
      </div>

      {/* Top Glass Navbar */}
      <nav className="relative z-20 border-b border-purple-500/25 bg-[#060811]/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="glitch-title text-2xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent">
              NUMERIQ
            </span>
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/40">
              SYS.CORRUPTED
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/quiz" className="text-slate-300 hover:text-cyan-400 transition">
              Diagnostic Mission
            </Link>
            <Link href="/lab" className="text-slate-300 hover:text-fuchsia-400 transition">
              Interactive Lab
            </Link>
                        <Link
              href="/report-card"
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-mono font-bold text-amber-200 transition"
            >
              Parent Alerts →
            </Link>
            {savedProfile && (
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-mono">
                HERO: {savedProfile.name} [GR.{savedProfile.grade}]
              </span>
            )}
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-16 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Story & Hero Setup */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-200 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-ping" />
            <span>ALERT // MATHEMATICAL UNIVERSE UNSTABLE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black leading-tight tracking-tight">
            Defeat{" "}
            <span className="glitch-title inline-block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Glitch
            </span>{" "}
            and Restore NumerIQ.
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed">
            NUMERIQ was once a perfectly balanced universe where every equation made sense—until{" "}
            <strong className="text-fuchsia-300">Glitch</strong> corrupted the system. Numbers are
            vanishing, symbols are scrambled, and memorizing formulas won’t save you. Master the
            concepts, defeat Glitch, and repair each realm.
          </p>

          {/* Hero Profile Setup Card */}
          <form
            onSubmit={handleSaveProfile}
            className="p-5 rounded-2xl bg-slate-900/75 backdrop-blur-xl border border-purple-500/35 space-y-4 shadow-2xl shadow-purple-950/40"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                // Step 1: Initialize Hero Profile
              </h2>
              {savedProfile && (
                <span className="text-xs text-emerald-400 font-mono">✓ SAVED TO DEVICE</span>
              )}
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Enter Hero Name..."
                value={heroName}
                onChange={(e) => setHeroName(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />

              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white focus:outline-none focus:border-purple-400"
              >
                <option value="3">Grade 3 — Small Glitch</option>
                <option value="6">Grade 6 — Advanced Glitch</option>
                <option value="9">Grade 9 — Ultimate Glitch</option>
              </select>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 transition text-white cursor-pointer shadow-lg shadow-purple-500/25"
              >
                Save Universe
              </button>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-1">
            <Link
              href={`/quiz?grade=${selectedGrade}`}
              className="px-7 py-3.5 rounded-xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 hover:brightness-110 text-slate-950 transition shadow-lg shadow-emerald-500/25"
            >
              Launch 15-Question Mission →
            </Link>
            <Link
              href={`/lab?grade=${selectedGrade}`}
              className="px-7 py-3.5 rounded-xl font-bold bg-slate-900/90 hover:bg-slate-800 text-white border border-purple-500/40 transition"
            >
              Enter Interactive Lab
            </Link>
          </div>
        </div>
        {/* Right Holographic Character Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm p-6 rounded-3xl bg-gradient-to-b from-purple-950/80 via-slate-900/90 to-slate-950 border border-fuchsia-500/45 shadow-[0_0_50px_rgba(168,85,247,0.25)] flex flex-col items-center text-center">
            {/* Top Status Pill */}
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-fuchsia-300 mb-3">
              <span className="px-2.5 py-0.5 rounded bg-fuchsia-500/20 border border-fuchsia-500/40 font-bold">
                ENTITY: GLITCH
              </span>
              <span className="text-cyan-400">THREAT: CRITICAL</span>
            </div>

            {/* Floating Comic Speech Bubble Aimed Right at Glitch's Face */}
            <div className="relative z-20 -mb-6 self-start max-w-[260px] p-3.5 rounded-2xl bg-slate-950/95 border border-fuchsia-400/60 shadow-[0_0_25px_rgba(217,70,239,0.35)] text-left text-xs text-purple-100 font-mono">
              <p className="leading-relaxed">
                “{displayedText}
                <span className="inline-block w-1.5 h-3.5 ml-0.5 bg-fuchsia-400 animate-pulse align-middle" />”
              </p>
              <button
                type="button"
                onClick={() => setQuoteIndex((prev) => (prev + 1) % GLITCH_QUOTES.length)}
                className="mt-1.5 block ml-auto text-[10px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                Next taunt ▸
              </button>
              {/* Speech Bubble Pointer Aiming Down-Right Toward Glitch's Face */}
              <div className="absolute -bottom-2 right-8 w-3.5 h-3.5 bg-slate-950 border-r border-b border-fuchsia-400/60 rotate-45" />
            </div>
            {/* Glitch Character Video Pod */}
            <div className="w-64 h-64 rounded-2xl bg-black p-2 flex items-center justify-center shadow-[0_0_30px_rgba(217,70,239,0.45)] overflow-hidden border border-purple-500/40">
              <video
                key={selectedGrade}
                src={`/glitch-grade${selectedGrade}.mp4`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Corrupted Realms Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Select Your Corrupted Realm</h2>
          <p className="text-slate-400 mt-1">
            Each sector unleashes a stronger evolution of Glitch. Repair all realms to restore
            NUMERIQ.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {GRADE_MISSIONS.map((mission) => (
            <div
              key={mission.grade}
              className={`p-6 rounded-2xl bg-slate-900/75 backdrop-blur-xl border ${mission.glow} flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 shadow-xl`}
            >
              <div className="space-y-3">
                <span
                  className={`inline-block text-[11px] font-mono font-bold tracking-wider px-2.5 py-1 rounded border ${mission.badge}`}
                >
                  {mission.tag}
                </span>
                <h3 className="text-xl font-extrabold text-white">{mission.title}</h3>
                <p className="text-sm text-slate-400">
                  <strong className="text-slate-200">Corruption:</strong> {mission.corruptedTopics}
                </p>
                <p className="text-sm text-slate-400">
                  <strong className="text-slate-200">Visual Lab:</strong> {mission.labPreview}
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <Link
                  href={`/quiz?grade=${mission.grade}`}
                  className={`flex-1 text-center py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${mission.gradient} hover:brightness-110 transition`}
                >
                  Battle Glitch
                </Link>
                <Link
                  href={`/lab?grade=${mission.grade}`}
                  className="flex-1 text-center py-2.5 rounded-xl font-bold text-sm bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                >
                  Visual Lab
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
