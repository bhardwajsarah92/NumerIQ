"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const ONTARIO_UNITS: Record<string, { id: string; title: string; subtitle: string }[]> = {
  "3": [
    { id: "u1", title: "Unit 1: Number & Fractions", subtitle: "Equal parts & equivalent fractions" },
    { id: "u2", title: "Unit 2: 3D Spatial Sense", subtitle: "Compare Cube, Prism & Pyramid" },
    { id: "u3", title: "Unit 3: Visual Patterns", subtitle: "Growing block arrays & rules" },
    { id: "u4", title: "Unit 4: Data & Pictographs", subtitle: "Reading scales & visual data" },
  ],
  "6": [
    { id: "u1", title: "Unit 1: Percent Scenarios", subtitle: "Real-world sale price & savings" },
    { id: "u2", title: "Unit 2: 3D Volume Studio", subtitle: "Rectangular & Triangular Prisms" },
    { id: "u3", title: "Unit 3: Algebraic Patterns", subtitle: "Visual tile rules (3n - 1)" },
    { id: "u4", title: "Unit 4: Mean, Median & Mode", subtitle: "Live data averages & spread" },
  ],
  "9": [
    { id: "u1", title: "Unit 1: Linear Relations", subtitle: "Slope (m) & y-intercept (b)" },
    { id: "u2", title: "Unit 2: 3D Solids & Volume", subtitle: "Cylinder, Cone & Sphere models" },
    { id: "u3", title: "Unit 3: Equation Balance", subtitle: "Visualizing 2x + b = c" },
    { id: "u4", title: "Unit 4: Data & Outliers", subtitle: "Mean, Median & Mode dot plot" },
  ],
};

function InteractiveLabContent() {
  const searchParams = useSearchParams();
  const urlGrade = searchParams.get("grade");

  const [grade, setGrade] = useState<string>("6");
  const [activeUnit, setActiveUnit] = useState<string>("u1");
  const [learningStyle, setLearningStyle] = useState<"Visual" | "Auditory" | "Kinesthetic">("Visual");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Grade 3 States
  const [totalSlices, setTotalSlices] = useState<number>(6);
  const [shadedSlices, setShadedSlices] = useState<number>(3);
  const [g3Shape, setG3Shape] = useState<"cube" | "prism" | "pyramid">("cube");
  const [rotX, setRotX] = useState<number>(-22);
  const [rotY, setRotY] = useState<number>(35);
  const [patternStep, setPatternStep] = useState<number>(3);
  const [starScale, setStarScale] = useState<number>(2);

  // Grade 6 States
  const [percentVal, setPercentVal] = useState<number>(25);
  const [g6Shape, setG6Shape] = useState<"rectPrism" | "triPrism">("rectPrism");
  const [boxL, setBoxL] = useState<number>(5);
  const [boxW, setBoxW] = useState<number>(3);
  const [boxH, setBoxH] = useState<number>(4);
  const [termN, setTermN] = useState<number>(4);
  const [g6Score4, setG6Score4] = useState<number>(15);

  // Grade 9 States
  const [slope, setSlope] = useState<number>(2);
  const [intercept, setIntercept] = useState<number>(-1);
  const [g9Solid, setG9Solid] = useState<"cylinder" | "cone" | "sphere">("cylinder");
  const [solidR, setSolidR] = useState<number>(3);
  const [solidH, setSolidH] = useState<number>(5);
  const [xVal, setXVal] = useState<number>(4);
  const [outlierVal, setOutlierVal] = useState<number>(18);

  useEffect(() => {
    const storedStyle = localStorage.getItem("numeriq_learning_style");
    if (storedStyle === "Visual" || storedStyle === "Auditory" || storedStyle === "Kinesthetic") {
      setLearningStyle(storedStyle);
    }
    const storedHero = localStorage.getItem("numeriq_hero");
    if (!urlGrade && storedHero) {
      const parsed = JSON.parse(storedHero);
      if (parsed.grade) setGrade(parsed.grade);
    }
    if (urlGrade && ["3", "6", "9"].includes(urlGrade)) {
      setGrade(urlGrade);
    }
  }, [urlGrade]);

  const speakExplanation = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.02;
    utterance.pitch = 1.08;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const units = ONTARIO_UNITS[grade] || ONTARIO_UNITS["6"];
  const mapX = (x: number) => 150 + x * 25;
  const mapY = (y: number) => 150 - y * 25;
  return (
    <main className="relative min-h-screen flex flex-col justify-between bg-[#060811] text-slate-100 overflow-x-hidden selection:bg-fuchsia-500 selection:text-white">
      {/* Cyber Grid + Scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 scanlines" />

      {/* Top Navbar */}
      <nav className="relative z-20 border-b border-purple-500/25 bg-[#060811]/85 backdrop-blur-xl sticky top-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-200 hover:text-cyan-300 transition"
            >
              ← Home
            </Link>
            <Link
              href="/"
              className="glitch-title text-2xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent"
            >
              NUMERIQ
            </Link>
          </div>

          {/* Grade Switcher */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {["3", "6", "9"].map((g) => (
              <button
                key={g}
                onClick={() => {
                  setGrade(g);
                  setActiveUnit("u1");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                  grade === g
                    ? "bg-gradient-to-r from-emerald-400 to-cyan-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Grade {g}
              </button>
            ))}
          </div>

          {/* Adaptive Learning Style Mode Switcher */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-cyan-500/30">
            {(["Visual", "Auditory", "Kinesthetic"] as const).map((style) => (
              <button
                key={style}
                onClick={() => setLearningStyle(style)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                  learningStyle === style
                    ? "bg-cyan-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <Link
            href="/report-card"
            className="text-xs font-mono font-bold px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 hover:bg-amber-500/25 transition"
          >
            Parent Report 📋
          </Link>
        </div>
      </nav>

      {/* Main Adaptive Lab Section */}
      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 py-8 my-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              // ONTARIO CURRICULUM ADAPTIVE STUDIO
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white mt-1">
              Grade {grade} Interactive Lab
            </h1>
          </div>
          <Link
            href={`/quiz?grade=${grade}`}
            className="text-xs font-mono font-bold px-4 py-2.5 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/50 text-fuchsia-200 hover:bg-fuchsia-500/30 transition"
          >
            Battle Glitch →
          </Link>
        </div>

        {/* 4 Ontario Curriculum Unit Tabs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {units.map((u) => (
            <button
              key={u.id}
              onClick={() => setActiveUnit(u.id)}
              className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                activeUnit === u.id
                  ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  : "bg-slate-950/70 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="text-sm font-bold text-white">{u.title}</div>
              <div className="text-xs text-slate-400 mt-1">{u.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Adaptive Modality Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/70 via-slate-900 to-purple-950/70 border border-cyan-400/40 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-cyan-100">
            <strong className="text-cyan-300 font-mono uppercase">
              [{learningStyle} Learner Mode Active]:{" "}
            </strong>
            {learningStyle === "Visual" &&
              "Color-coded 3D models, visual arrays, and live diagrams highlight how quantities connect."}
            {learningStyle === "Auditory" &&
              "Click 'Listen to Numi' to hear a spoken step-by-step walkthrough while you explore."}
            {learningStyle === "Kinesthetic" &&
              "Complete the hands-on target mission below by physically adjusting the controls until the sensor turns green!"}
          </div>

          {learningStyle === "Auditory" && (
            <button
              onClick={() =>
                speakExplanation(
                  `Welcome to Grade ${grade}, ${
                    units.find((u) => u.id === activeUnit)?.title
                  }. Adjust the sliders and observe how changing each number transforms the visual model.`
                )
              }
              className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-mono text-xs font-extrabold hover:brightness-110 cursor-pointer transition"
            >
              {isSpeaking ? "🔊 Numi Speaking..." : "🔊 Listen to Numi Explain"}
            </button>
          )}
        </div>
        {/* ================= GRADE 3 UNITS 1 & 2 ================= */}
        {grade === "3" && activeUnit === "u1" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 text-sm text-cyan-100">
              <strong>Challenge Scenario:</strong> Maya cuts a pizza into <strong>6 equal slices</strong> and eats <strong>3 slices</strong>. Use the fraction bar to show what fraction is left and find an equivalent fraction!
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              {Array.from({ length: totalSlices }).map((_, i) => (
                <div
                  key={i}
                  className={`h-16 rounded-xl border transition-all ${
                    i < shadedSlices
                      ? "bg-gradient-to-t from-cyan-500 to-fuchsia-500 border-cyan-300"
                      : "bg-slate-900 border-slate-700"
                  }`}
                />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-6 font-mono text-xs">
              <label>
                <span>Total Slices: {totalSlices}</span>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={totalSlices}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setTotalSlices(n);
                    if (shadedSlices > n) setShadedSlices(n);
                  }}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label>
                <span>Shaded Slices: {shadedSlices}</span>
                <input
                  type="range"
                  min={0}
                  max={totalSlices}
                  value={shadedSlices}
                  onChange={(e) => setShadedSlices(Number(e.target.value))}
                  className="w-full accent-fuchsia-400"
                />
              </label>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-sm text-emerald-300">
              Fraction Built: <strong>{shadedSlices}/{totalSlices}</strong>{" "}
              {shadedSlices * 2 === totalSlices && shadedSlices > 0 ? "✓ Equivalent to 1/2!" : ""}
            </div>
          </div>
        )}

        {grade === "3" && activeUnit === "u2" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-cyan-300">
                Unit 2: Multi-Shape 3D Geometry Explorer
              </h2>
              <div className="flex gap-2">
                {[
                  { id: "cube", label: "Cube" },
                  { id: "prism", label: "Rectangular Prism" },
                  { id: "pyramid", label: "Square Pyramid" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setG3Shape(s.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold cursor-pointer border transition ${
                      g3Shape === s.id
                        ? "bg-cyan-500 text-slate-950 border-cyan-300"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="h-56 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center"
              style={{ perspective: "600px" }}
            >
              {g3Shape !== "pyramid" ? (
                <div
                  className="relative transition-transform duration-150"
                  style={{
                    width: g3Shape === "cube" ? "112px" : "160px",
                    height: "100px",
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  }}
                >
                  {[
                    "translateZ(50px)",
                    "rotateY(180deg) translateZ(50px)",
                    `rotateY(90deg) translateZ(${g3Shape === "cube" ? "56px" : "80px"})`,
                    `rotateY(-90deg) translateZ(${g3Shape === "cube" ? "56px" : "80px"})`,
                    "rotateX(90deg) translateZ(50px)",
                    "rotateX(-90deg) translateZ(50px)",
                  ].map((tf, idx) => (
                    <div
                      key={idx}
                      style={{ transform: tf }}
                      className="absolute inset-0 bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center font-mono text-xs font-bold text-cyan-200"
                    >
                      FACE {idx + 1}
                    </div>
                  ))}
                </div>
              ) : (
                <svg viewBox="0 0 220 180" className="w-56 h-44">
                  <polygon points="110,20 45,140 145,155" fill="rgba(6, 182, 212, 0.25)" stroke="#22d3ee" strokeWidth="2" />
                  <polygon points="110,20 145,155 185,125" fill="rgba(217, 70, 239, 0.3)" stroke="#e879f9" strokeWidth="2" />
                  <polygon points="45,140 145,155 185,125 90,115" fill="rgba(168, 85, 247, 0.18)" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4" />
                  <circle cx="110" cy="20" r="4" fill="#34d399" />
                  <circle cx="45" cy="140" r="4" fill="#34d399" />
                  <circle cx="145" cy="155" r="4" fill="#34d399" />
                  <circle cx="185" cy="125" r="4" fill="#34d399" />
                  <circle cx="90" cy="115" r="4" fill="#34d399" />
                </svg>
              )}
            </div>

            {g3Shape !== "pyramid" && (
              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                <label>
                  <span>Tilt X: {rotX}°</span>
                  <input type="range" min={-180} max={180} value={rotX} onChange={(e) => setRotX(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
                <label>
                  <span>Spin Y: {rotY}°</span>
                  <input type="range" min={-180} max={180} value={rotY} onChange={(e) => setRotY(Number(e.target.value))} className="w-full accent-fuchsia-400" />
                </label>
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs text-cyan-200">
              {g3Shape === "cube" && "Cube: 6 Square Faces • 12 Equal Edges • 8 Vertices (Corners)"}
              {g3Shape === "prism" && "Rectangular Prism: 6 Rectangular Faces • 12 Edges • 8 Vertices"}
              {g3Shape === "pyramid" && "Square-Based Pyramid: 5 Faces (1 Square Base + 4 Triangles) • 8 Edges • 5 Vertices (green dots!)"}
            </div>
          </div>
        )}
        {grade === "3" && activeUnit === "u3" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-purple-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-purple-300">
              Unit 3: Visual Growing Pattern Machine (+{patternStep} Blocks Each Step)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
              {[0, 1, 2, 3].map((stepIdx) => {
                const count = 4 + stepIdx * patternStep;
                return (
                  <div key={stepIdx} className="p-4 rounded-2xl bg-slate-950 border border-purple-500/40 flex flex-col justify-between">
                    <div className="text-[11px] text-slate-400">STEP {stepIdx + 1}</div>
                    {/* Visual Diagram of Glowing Blocks */}
                    <div className="my-3 flex flex-wrap justify-center gap-1 min-h-[72px] items-end">
                      {Array.from({ length: count }).map((_, b) => (
                        <span
                          key={b}
                          className="w-3.5 h-3.5 rounded-sm bg-gradient-to-tr from-cyan-400 to-fuchsia-500 shadow-[0_0_6px_rgba(6,182,212,0.6)]"
                        />
                      ))}
                    </div>
                    <div className="text-xl font-black text-cyan-300">{count} Blocks</div>
                  </div>
                );
              })}
            </div>
            <label className="block font-mono text-xs space-y-2">
              <span>Pattern Growth Rule (+{patternStep} blocks per step):</span>
              <input type="range" min={2} max={6} value={patternStep} onChange={(e) => setPatternStep(Number(e.target.value))} className="w-full accent-purple-400" />
            </label>
          </div>
        )}

        {grade === "3" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-emerald-300">
              Unit 4: Interactive Pictograph Scale Lab (1 ⭐ = {starScale} Books)
            </h2>
            <div className="space-y-3 font-mono text-sm">
              {[
                { name: "Maya", stars: 3 },
                { name: "Leo", stars: 4 },
                { name: "Zoe", stars: 2 },
              ].map((row) => (
                <div key={row.name} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-white w-20">{row.name}</span>
                  <div className="flex gap-2 text-xl">
                    {Array.from({ length: row.stars }).map((_, s) => (
                      <span key={s}>⭐</span>
                    ))}
                  </div>
                  <span className="text-emerald-300 font-bold">
                    {row.stars} × {starScale} = {row.stars * starScale} Books
                  </span>
                </div>
              ))}
            </div>
            <label className="block font-mono text-xs space-y-2">
              <span>Change Pictograph Key (1 ⭐ = {starScale} books):</span>
              <input type="range" min={1} max={5} value={starScale} onChange={(e) => setStarScale(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
          </div>
        )}

        {/* ================= GRADE 6 UNIT 1 ================= */}
        {grade === "6" && activeUnit === "u1" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-purple-500/35 shadow-2xl space-y-6">
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 text-sm text-purple-100">
              <strong>Real-World Scenario:</strong> A winter jacket originally costs <strong>$40</strong>. The store puts a <strong>25% OFF</strong> sign on the rack. Slide the discount bar to find how much money you save and the final sale price before tax!
            </div>
            <div className="w-full h-16 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex font-mono text-xs font-bold">
              <div style={{ width: `${percentVal}%` }} className="bg-gradient-to-r from-fuchsia-500 to-purple-500 flex items-center justify-center text-white transition-all">
                {percentVal >= 15 ? `-${percentVal}% OFF` : ""}
              </div>
              <div style={{ width: `${100 - percentVal}%` }} className="bg-emerald-500/25 text-emerald-300 flex items-center justify-center transition-all">
                PAY {100 - percentVal}%
              </div>
            </div>
            <label className="block font-mono text-xs space-y-2">
              <span>Store Discount: {percentVal}%</span>
              <input type="range" min={0} max={90} step={5} value={percentVal} onChange={(e) => setPercentVal(Number(e.target.value))} className="w-full accent-purple-400" />
            </label>
            <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 font-mono text-sm text-purple-200">
              Amount Saved: <strong>${((40 * percentVal) / 100).toFixed(2)}</strong> • Final Sale Price: <strong>${(40 - (40 * percentVal) / 100).toFixed(2)}</strong>{" "}
              {percentVal === 25 ? "✓ Correct! $40 - $10 = $30!" : ""}
            </div>
          </div>
        )}
        {/* ================= GRADE 6 UNITS 2, 3 & 4 ================= */}
        {grade === "6" && activeUnit === "u2" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-xl font-bold text-cyan-300">
                Unit 2: Multi-Shape 3D Volume Studio
              </h2>
              <div className="flex gap-2">
                {[
                  { id: "rectPrism", label: "Rectangular Prism" },
                  { id: "triPrism", label: "Triangular Prism" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setG6Shape(s.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold cursor-pointer border transition ${
                      g6Shape === s.id
                        ? "bg-cyan-500 text-slate-950 border-cyan-300"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-56 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center">
              <svg viewBox="0 0 260 200" className="w-64 h-48">
                {(() => {
                  const L = boxL * 14;
                  const W = boxW * 8;
                  const H = boxH * 14;
                  const x0 = 60;
                  const y0 = 160;
                  if (g6Shape === "rectPrism") {
                    return (
                      <g>
                        <polygon points={`${x0},${y0} ${x0 + L},${y0} ${x0 + L},${y0 - H} ${x0},${y0 - H}`} fill="rgba(6, 182, 212, 0.25)" stroke="#22d3ee" strokeWidth="2" />
                        <polygon points={`${x0},${y0 - H} ${x0 + L},${y0 - H} ${x0 + L + W},${y0 - H - W * 0.6} ${x0 + W},${y0 - H - W * 0.6}`} fill="rgba(168, 85, 247, 0.3)" stroke="#c084fc" strokeWidth="2" />
                        <polygon points={`${x0 + L},${y0} ${x0 + L + W},${y0 - W * 0.6} ${x0 + L + W},${y0 - H - W * 0.6} ${x0 + L},${y0 - H}`} fill="rgba(217, 70, 239, 0.25)" stroke="#e879f9" strokeWidth="2" />
                      </g>
                    );
                  }
                  return (
                    <g>
                      <polygon points={`${x0},${y0} ${x0 + L},${y0} ${x0 + L / 2},${y0 - H}`} fill="rgba(6, 182, 212, 0.28)" stroke="#22d3ee" strokeWidth="2" />
                      <polygon points={`${x0 + L / 2},${y0 - H} ${x0 + L},${y0} ${x0 + L + W},${y0 - W * 0.6} ${x0 + L / 2 + W},${y0 - H - W * 0.6}`} fill="rgba(217, 70, 239, 0.28)" stroke="#e879f9" strokeWidth="2" />
                      <line x1={x0} y1={y0} x2={x0 + W} y2={y0 - W * 0.6} stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4" />
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-4 font-mono text-xs">
              <label>
                <span>{g6Shape === "rectPrism" ? "Length" : "Base"}: {boxL} cm</span>
                <input type="range" min={2} max={8} value={boxL} onChange={(e) => setBoxL(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
              <label>
                <span>{g6Shape === "rectPrism" ? "Width" : "Prism Length"}: {boxW} cm</span>
                <input type="range" min={2} max={7} value={boxW} onChange={(e) => setBoxW(Number(e.target.value))} className="w-full accent-purple-400" />
              </label>
              <label>
                <span>Height: {boxH} cm</span>
                <input type="range" min={2} max={7} value={boxH} onChange={(e) => setBoxH(Number(e.target.value))} className="w-full accent-fuchsia-400" />
              </label>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-sm text-emerald-300">
              {g6Shape === "rectPrism" ? (
                <>Volume = L × W × H = {boxL} × {boxW} × {boxH} = <strong>{boxL * boxW * boxH} cm³</strong></>
              ) : (
                <>Volume = ½ × Base × Height × Length = ½ × {boxL} × {boxH} × {boxW} = <strong>{(0.5 * boxL * boxH * boxW).toFixed(1)} cm³</strong></>
              )}
            </div>
          </div>
        )}

        {grade === "6" && activeUnit === "u3" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-emerald-300">
              Unit 3: Visual Algebraic Tile Pattern (Rule: 3n - 1)
            </h2>
            <div className="grid grid-cols-5 gap-3 font-mono text-center">
              {[1, 2, 3, 4, 5].map((n) => {
                const tiles = 3 * n - 1;
                return (
                  <div
                    key={n}
                    className={`p-4 rounded-2xl border flex flex-col justify-between ${
                      n === termN ? "bg-emerald-500/15 border-emerald-400" : "bg-slate-950 border-slate-800"
                    }`}
                  >
                    <div className="text-[11px] text-slate-400">n = {n}</div>
                    <div className="my-2 flex flex-wrap justify-center gap-1 min-h-[60px] items-end">
                      {Array.from({ length: tiles }).map((_, t) => (
                        <span key={t} className="w-3 h-3 rounded-sm bg-emerald-400" />
                      ))}
                    </div>
                    <div className="text-lg font-black text-white">{tiles} Tiles</div>
                  </div>
                );
              })}
            </div>
            <label className="block font-mono text-xs space-y-2">
              <span>Inspect Term (n = {termN}): 3({termN}) - 1 = {3 * termN - 1} tiles</span>
              <input type="range" min={1} max={5} value={termN} onChange={(e) => setTermN(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
          </div>
        )}

        {grade === "6" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-cyan-300">
              Unit 4: Live Mean, Median & Mode Analyzer
            </h2>
            {(() => {
              const raw = [10, 12, 12, g6Score4, 18];
              const sorted = [...raw].sort((a, b) => a - b);
              const mean = (raw.reduce((a, b) => a + b, 0) / raw.length).toFixed(1);
              const median = sorted[2];
              const mode = g6Score4 === 10 ? "10 & 12" : g6Score4 === 18 ? "12 & 18" : "12";
              return (
                <>
                  <div className="flex flex-wrap gap-3 justify-center font-mono">
                    {sorted.map((num, idx) => (
                      <div
                        key={idx}
                        className={`px-5 py-3 rounded-2xl border text-lg font-black ${
                          idx === 2
                            ? "bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200"
                            : "bg-slate-950 border-slate-700 text-white"
                        }`}
                      >
                        {num}
                        {idx === 2 && <div className="text-[9px] font-normal text-fuchsia-300">MIDDLE</div>}
                      </div>
                    ))}
                  </div>
                  <label className="block font-mono text-xs space-y-2">
                    <span>Adjust 4th Quiz Score ({g6Score4} pts) to see how Mean & Median shift:</span>
                    <input type="range" min={8} max={20} value={g6Score4} onChange={(e) => setG6Score4(Number(e.target.value))} className="w-full accent-cyan-400" />
                  </label>
                  <div className="grid grid-cols-3 gap-4 font-mono text-center">
                    <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30">
                      <div className="text-xs text-slate-400">MEAN (Average)</div>
                      <div className="text-2xl font-black text-cyan-300 mt-1">{mean}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-fuchsia-500/30">
                      <div className="text-xs text-slate-400">MEDIAN (Middle)</div>
                      <div className="text-2xl font-black text-fuchsia-300 mt-1">{median}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30">
                      <div className="text-xs text-slate-400">MODE (Most Frequent)</div>
                      <div className="text-2xl font-black text-emerald-300 mt-1">{mode}</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
        {/* ================= GRADE 9 UNITS 1 & 2 ================= */}
        {grade === "9" && activeUnit === "u1" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 flex justify-center">
              <svg viewBox="0 0 300 300" className="w-64 h-64 rounded-2xl bg-slate-950 border border-slate-800">
                {Array.from({ length: 11 }).map((_, idx) => {
                  const pos = 25 + idx * 25;
                  return (
                    <g key={idx}>
                      <line x1={pos} y1={0} x2={pos} y2={300} stroke="#1e293b" strokeWidth="1" />
                      <line x1={0} y1={pos} x2={300} y2={pos} stroke="#1e293b" strokeWidth="1" />
                    </g>
                  );
                })}
                <line x1={150} y1={0} x2={150} y2={300} stroke="#64748b" strokeWidth="2" />
                <line x1={0} y1={150} x2={300} y2={150} stroke="#64748b" strokeWidth="2" />
                <line
                  x1={mapX(-5)}
                  y1={mapY(slope * -5 + intercept)}
                  x2={mapX(5)}
                  y2={mapY(slope * 5 + intercept)}
                  stroke="#22d3ee"
                  strokeWidth="3.5"
                />
                <circle cx={mapX(0)} cy={mapY(intercept)} r="6" fill="#e879f9" />
              </svg>
            </div>

            <div className="md:col-span-6 space-y-5 font-mono">
              <h2 className="text-xl font-bold text-emerald-300">
                Unit 1: Linear Grapher (y = {slope}x {intercept >= 0 ? `+ ${intercept}` : `- ${Math.abs(intercept)}`})
              </h2>
              <label className="block text-xs space-y-2">
                <span>Slope (m — rate of change): {slope}</span>
                <input type="range" min={-4} max={4} step={0.5} value={slope} onChange={(e) => setSlope(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
              <label className="block text-xs space-y-2">
                <span>Y-Intercept (b — initial value): {intercept}</span>
                <input type="range" min={-4} max={4} step={1} value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} className="w-full accent-fuchsia-400" />
              </label>
            </div>
          </div>
        )}

        {grade === "9" && activeUnit === "u2" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-fuchsia-500/35 shadow-2xl space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-xl font-bold text-fuchsia-300">
                Unit 2: Multi-Solid 3D Measurement Studio
              </h2>
              <div className="flex gap-2">
                {[
                  { id: "cylinder", label: "Cylinder (πr²h)" },
                  { id: "cone", label: "Cone (⅓πr²h)" },
                  { id: "sphere", label: "Sphere (⁴⁄₃πr³)" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setG9Solid(s.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold cursor-pointer border transition ${
                      g9Solid === s.id
                        ? "bg-fuchsia-500 text-slate-950 border-fuchsia-300"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-56 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center">
              <svg viewBox="0 0 240 200" className="w-60 h-48">
                {(() => {
                  const rx = solidR * 14;
                  const ry = solidR * 5;
                  const h = solidH * 18;
                  const cx = 120;
                  const topY = 175 - h;
                  if (g9Solid === "cylinder") {
                    return (
                      <g>
                        <rect x={cx - rx} y={topY} width={rx * 2} height={h} fill="rgba(168, 85, 247, 0.2)" />
                        <line x1={cx - rx} y1={topY} x2={cx - rx} y2={175} stroke="#e879f9" strokeWidth="2" />
                        <line x1={cx + rx} y1={topY} x2={cx + rx} y2={175} stroke="#e879f9" strokeWidth="2" />
                        <ellipse cx={cx} cy={175} rx={rx} ry={ry} fill="rgba(6, 182, 212, 0.25)" stroke="#22d3ee" strokeWidth="2" />
                        <ellipse cx={cx} cy={topY} rx={rx} ry={ry} fill="rgba(217, 70, 239, 0.35)" stroke="#f0abfc" strokeWidth="2" />
                      </g>
                    );
                  }
                  if (g9Solid === "cone") {
                    return (
                      <g>
                        <polygon points={`${cx},${topY} ${cx - rx},175 ${cx + rx},175`} fill="rgba(217, 70, 239, 0.25)" stroke="#e879f9" strokeWidth="2" />
                        <ellipse cx={cx} cy={175} rx={rx} ry={ry} fill="rgba(6, 182, 212, 0.25)" stroke="#22d3ee" strokeWidth="2" />
                      </g>
                    );
                  }
                  return (
                    <g>
                      <circle cx={cx} cy={100} r={rx} fill="rgba(6, 182, 212, 0.22)" stroke="#22d3ee" strokeWidth="2" />
                      <ellipse cx={cx} cy={100} rx={rx} ry={ry} fill="none" stroke="#e879f9" strokeWidth="1.5" strokeDasharray="4" />
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <label>
                <span>Radius (r): {solidR} cm</span>
                <input type="range" min={1} max={6} value={solidR} onChange={(e) => setSolidR(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
              {g9Solid !== "sphere" && (
                <label>
                  <span>Height (h): {solidH} cm</span>
                  <input type="range" min={2} max={7} value={solidH} onChange={(e) => setSolidH(Number(e.target.value))} className="w-full accent-fuchsia-400" />
                </label>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-fuchsia-500/30 font-mono text-sm text-fuchsia-200">
              {g9Solid === "cylinder" && (
                <>Cylinder Volume = πr²h = <strong>{solidR * solidR * solidH}π cm³</strong> (≈ {(Math.PI * solidR * solidR * solidH).toFixed(1)} cm³)</>
              )}
              {g9Solid === "cone" && (
                <>Cone Volume = ⅓πr²h = <strong>{((solidR * solidR * solidH) / 3).toFixed(1)}π cm³</strong> (⅓ of a matching cylinder!)</>
              )}
              {g9Solid === "sphere" && (
                <>Sphere Volume = ⁴⁄₃πr³ = <strong>{((4 / 3) * Math.pow(solidR, 3)).toFixed(1)}π cm³</strong> (≈ {((4 / 3) * Math.PI * Math.pow(solidR, 3)).toFixed(1)} cm³)</>
              )}
            </div>
          </div>
        )}
        {grade === "9" && activeUnit === "u3" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-cyan-300">
              Unit 3: Algebraic Equation Balance Scale (2x + 3 = 11)
            </h2>
            <div className="grid grid-cols-2 gap-6 font-mono text-center">
              <div className="p-6 rounded-2xl bg-slate-950 border border-cyan-500/40">
                <div className="text-xs text-slate-400">LEFT SIDE: 2({xVal}) + 3</div>
                <div className="text-3xl font-black text-cyan-300 mt-2">{2 * xVal + 3}</div>
              </div>
              <div className="p-6 rounded-2xl bg-slate-950 border border-fuchsia-500/40">
                <div className="text-xs text-slate-400">RIGHT SIDE TARGET</div>
                <div className="text-3xl font-black text-fuchsia-300 mt-2">11</div>
              </div>
            </div>
            <label className="block font-mono text-xs space-y-2">
              <span>Test Variable Value (x = {xVal}):</span>
              <input type="range" min={1} max={8} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-sm text-emerald-300">
              {2 * xVal + 3 === 11
                ? "✓ BALANCED! x = 4 satisfies 2x + 3 = 11!"
                : `Unbalanced (${2 * xVal + 3} ≠ 11) — slide x until both sides equal 11!`}
            </div>
          </div>
        )}

        {grade === "9" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl space-y-6">
            <h2 className="text-xl font-bold text-emerald-300">
              Unit 4: Mean, Median, Mode & Outlier Impact Lab
            </h2>
            {(() => {
              const raw = [12, 14, 14, 16, outlierVal];
              const sorted = [...raw].sort((a, b) => a - b);
              const mean = (raw.reduce((a, b) => a + b, 0) / raw.length).toFixed(1);
              const median = sorted[2];
              const mode = outlierVal === 12 ? "12 & 14" : outlierVal === 16 ? "14 & 16" : "14";
              return (
                <>
                  <div className="flex flex-wrap gap-3 justify-center font-mono">
                    {sorted.map((val, idx) => (
                      <div
                        key={idx}
                        className={`px-5 py-3 rounded-2xl border text-lg font-black ${
                          val === outlierVal && outlierVal > 20
                            ? "bg-rose-500/20 border-rose-400 text-rose-200"
                            : "bg-slate-950 border-slate-700 text-white"
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                  </div>
                  <label className="block font-mono text-xs space-y-2">
                    <span>Drag 5th Data Point ({outlierVal}) to create an Outlier and watch Mean vs. Median:</span>
                    <input type="range" min={10} max={45} value={outlierVal} onChange={(e) => setOutlierVal(Number(e.target.value))} className="w-full accent-emerald-400" />
                  </label>
                  <div className="grid grid-cols-3 gap-4 font-mono text-center">
                    <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30">
                      <div className="text-xs text-slate-400">MEAN</div>
                      <div className="text-2xl font-black text-cyan-300 mt-1">{mean}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-fuchsia-500/30">
                      <div className="text-xs text-slate-400">MEDIAN</div>
                      <div className="text-2xl font-black text-fuchsia-300 mt-1">{median}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30">
                      <div className="text-xs text-slate-400">MODE</div>
                      <div className="text-2xl font-black text-emerald-300 mt-1">{mode}</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </section>

      <footer className="relative z-10 border-t border-purple-500/20 bg-[#060811]/80 backdrop-blur-md py-4 text-center text-[11px] font-mono text-slate-500">
        NUMERIQ ADAPTIVE INTERACTIVE LAB // ONTARIO CURRICULUM ALIGNED
      </footer>
    </main>
  );
}

export default function InteractiveLabPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060811] text-white p-10 font-mono">Loading Adaptive Lab...</div>}>
      <InteractiveLabContent />
    </Suspense>
  );
}
