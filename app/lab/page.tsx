"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const ONTARIO_UNITS: Record<string, { id: string; title: string; subtitle: string }[]> = {
  "3": [
    { id: "u1", title: "Unit 1: Number & Fractions", subtitle: "Click tiles to build fractions" },
    { id: "u2", title: "Unit 2: 3D Spatial Sense", subtitle: "Drag to spin 3D shapes" },
    { id: "u3", title: "Unit 3: Visual Patterns", subtitle: "Growing block arrays & rules" },
    { id: "u4", title: "Unit 4: Data & Pictographs", subtitle: "Click to add/remove data stars" },
  ],
  "6": [
    { id: "u1", title: "Unit 1: Percent Scenarios", subtitle: "Real-world sale price & savings" },
    { id: "u2", title: "Unit 2: 3D Volume Studio", subtitle: "Rectangular & Triangular Prisms" },
    { id: "u3", title: "Unit 3: Algebraic Patterns", subtitle: "Visual tile rules (3n - 1)" },
    { id: "u4", title: "Unit 4: Mean, Median & Mode", subtitle: "Type any 5 custom numbers" },
  ],
  "9": [
    { id: "u1", title: "Unit 1: Linear Relations", subtitle: "Slope (m) & y-intercept (b)" },
    { id: "u2", title: "Unit 2: 3D Solids & Volume", subtitle: "Cylinder, Cone & Sphere models" },
    { id: "u3", title: "Unit 3: Equation Balance", subtitle: "+/- algebra tiles to balance" },
    { id: "u4", title: "Unit 4: Data & Outliers", subtitle: "Type custom values & outliers" },
  ],
};

const UNIT_QUESTS: Record<string, { q: string; options: string[]; answer: string }> = {
  "3-u1": { q: "If 3 out of 6 equal slices are shaded, which simpler fraction is equal to 3/6?", options: ["1/3", "1/2", "2/3"], answer: "1/2" },
  "3-u2": { q: "How many vertices (corners) does a Square-Based Pyramid have?", options: ["4", "5", "8"], answer: "5" },
  "3-u3": { q: "If a pattern starts at 4 blocks and adds 3 blocks each step, how many blocks are in Step 3?", options: ["7", "10", "13"], answer: "10" },
  "3-u4": { q: "If 1 star ⭐ equals 4 books, how many books do 3 stars represent?", options: ["7", "12", "16"], answer: "12" },
  "6-u1": { q: "A $40 jacket is 25% off. What is the final sale price before tax?", options: ["$10", "$25", "$30"], answer: "$30" },
  "6-u2": { q: "A rectangular prism is 5 cm long, 3 cm wide, and 2 cm high. What is its volume?", options: ["10 cm³", "30 cm³", "35 cm³"], answer: "30 cm³" },
  "6-u3": { q: "Using the pattern rule 3n - 1, how many tiles are in Term 4 (n = 4)?", options: ["11", "12", "13"], answer: "11" },
  "6-u4": { q: "For the sorted numbers 10, 12, 14, 18, 20, which number is the Median?", options: ["12", "14", "14.8"], answer: "14" },
  "9-u1": { q: "In y = 2x - 1, where does the line cross the y-axis (the y-intercept)?", options: ["2", "-1", "1"], answer: "-1" },
  "9-u2": { q: "A cone has the exact same radius and height as a cylinder. Its volume is what fraction of the cylinder?", options: ["1/2", "1/3", "2/3"], answer: "1/3" },
  "9-u3": { q: "Which value of x balances the equation 2x + 3 = 11?", options: ["x = 3", "x = 4", "x = 7"], answer: "x = 4" },
  "9-u4": { q: "When one huge outlier is added to a dataset, which measure changes the most?", options: ["Mean", "Median", "Mode"], answer: "Mean" },
};
function InteractiveLabContent() {
  const searchParams = useSearchParams();
  const urlGrade = searchParams.get("grade");

  const [grade, setGrade] = useState<string>("6");
  const [activeUnit, setActiveUnit] = useState<string>("u1");
  const [learningStyle, setLearningStyle] = useState<"Visual" | "Auditory" | "Kinesthetic">("Visual");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [masteredUnits, setMasteredUnits] = useState<Record<string, boolean>>({});
  const [questFeedback, setQuestFeedback] = useState<string>("");

  // Grade 3 Interactive States (Click-to-Shade & Drag-to-Rotate)
  const [shadedMap, setShadedMap] = useState<boolean[]>([true, true, true, false, false, false]);
  const [g3Shape, setG3Shape] = useState<"cube" | "prism" | "pyramid">("cube");
  const [rotX, setRotX] = useState<number>(-22);
  const [rotY, setRotY] = useState<number>(35);
  const [isDragging3D, setIsDragging3D] = useState<boolean>(false);
  const [patternStep, setPatternStep] = useState<number>(3);
  const [starScale, setStarScale] = useState<number>(2);
  const [mayaStars, setMayaStars] = useState<number>(3);

  // Grade 6 Interactive States (Editable Dataset)
  const [percentVal, setPercentVal] = useState<number>(25);
  const [g6Shape, setG6Shape] = useState<"rectPrism" | "triPrism">("rectPrism");
  const [boxL, setBoxL] = useState<number>(5);
  const [boxW, setBoxW] = useState<number>(3);
  const [boxH, setBoxH] = useState<number>(2);
  const [termN, setTermN] = useState<number>(4);
  const [g6Numbers, setG6Numbers] = useState<number[]>([10, 12, 14, 18, 20]);

  // Grade 9 Interactive States (Button Stepper Balance & Editable Dataset)
  const [slope, setSlope] = useState<number>(2);
  const [intercept, setIntercept] = useState<number>(-1);
  const [g9Solid, setG9Solid] = useState<"cylinder" | "cone" | "sphere">("cylinder");
  const [solidR, setSolidR] = useState<number>(3);
  const [solidH, setSolidH] = useState<number>(5);
  const [xVal, setXVal] = useState<number>(2);
  const [g9Numbers, setG9Numbers] = useState<number[]>([12, 14, 14, 16, 18]);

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
    const savedMastery = localStorage.getItem("numeriq_mastered_units");
    if (savedMastery) setMasteredUnits(JSON.parse(savedMastery));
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
  const questKey = `${grade}-${activeUnit}`;
  const currentQuest = UNIT_QUESTS[questKey];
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
                  setQuestFeedback("");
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

        {/* 4 Ontario Curriculum Unit Tabs With Mastery Stars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {units.map((u) => {
            const isDone = masteredUnits[`${grade}-${u.id}`];
            return (
              <button
                key={u.id}
                onClick={() => {
                  setActiveUnit(u.id);
                  setQuestFeedback("");
                }}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                  activeUnit === u.id
                    ? "bg-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                    : "bg-slate-950/70 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">{u.title}</span>
                  {isDone && <span className="text-xs text-emerald-400 font-mono">★</span>}
                </div>
                <div className="text-xs text-slate-400 mt-1">{u.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Adaptive Modality Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/70 via-slate-900 to-purple-950/70 border border-cyan-400/40 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-cyan-100">
            <strong className="text-cyan-300 font-mono uppercase">
              [{learningStyle} Learner Mode]:{" "}
            </strong>
            {learningStyle === "Visual" &&
              "Color-coded 3D models, visual arrays, and live diagrams highlight how quantities connect."}
            {learningStyle === "Auditory" &&
              "Click 'Listen to Numi' to hear a spoken step-by-step walkthrough while you explore."}
            {learningStyle === "Kinesthetic" &&
              "Click tiles, drag 3D shapes with your mouse, and type custom values to test your intuition!"}
          </div>

          {learningStyle === "Auditory" && (
            <button
              onClick={() =>
                speakExplanation(
                  `Welcome to Grade ${grade}, ${
                    units.find((u) => u.id === activeUnit)?.title
                  }. Interact with the model and then complete the Mastery Quest below to earn your star!`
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-cyan-300">
                Unit 1: Click-to-Shade Fraction Builder
              </h2>
              <div className="flex gap-2 font-mono text-xs">
                {[4, 6, 8, 10].map((size) => (
                  <button
                    key={size}
                    onClick={() => setShadedMap(Array.from({ length: size }, (_, i) => i < Math.floor(size / 2)))}
                    className={`px-3 py-1.5 rounded-xl border cursor-pointer ${
                      shadedMap.length === size
                        ? "bg-cyan-500 text-slate-950 font-bold border-cyan-300"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    {size} Slices
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300">
              Click directly on any slice below to shade or unshade it!
            </p>

            {/* Clickable Interactive Tiles */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              {shadedMap.map((isShaded, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const next = [...shadedMap];
                    next[idx] = !next[idx];
                    setShadedMap(next);
                  }}
                  className={`h-20 rounded-2xl border-2 font-mono font-bold text-sm cursor-pointer transition-all ${
                    isShaded
                      ? "bg-gradient-to-t from-cyan-500 to-fuchsia-500 border-cyan-200 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-[1.02]"
                      : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500"
                  }`}
                >
                  {isShaded ? "SHADED" : `SLICE ${idx + 1}`}
                </button>
              ))}
            </div>

            {(() => {
              const shadedCount = shadedMap.filter(Boolean).length;
              return (
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-sm text-emerald-300">
                  Fraction Built: <strong>{shadedCount}/{shadedMap.length}</strong>{" "}
                  {shadedCount * 2 === shadedMap.length && shadedCount > 0
                    ? "✓ Equivalent to 1/2 (One-Half)!"
                    : ""}
                </div>
              );
            })()}
          </div>
        )}

        {grade === "3" && activeUnit === "u2" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-cyan-300">
                  Unit 2: Drag-to-Rotate 3D Geometry Explorer
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click and drag anywhere inside the 3D viewport below to spin the shape!
                </p>
              </div>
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

            {/* Mouse Drag-to-Rotate 3D Canvas */}
            <div
              onMouseDown={() => setIsDragging3D(true)}
              onMouseUp={() => setIsDragging3D(false)}
              onMouseLeave={() => setIsDragging3D(false)}
              onMouseMove={(e) => {
                if (!isDragging3D) return;
                setRotY((prev) => prev + e.movementX * 0.8);
                setRotX((prev) => prev - e.movementY * 0.8);
              }}
              className="h-64 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center cursor-grab active:cursor-grabbing select-none relative overflow-hidden"
              style={{ perspective: "650px" }}
            >
              <span className="absolute top-3 right-4 text-[10px] font-mono text-slate-500">
                🖱️ DRAG TO SPIN 360°
              </span>

              {g3Shape !== "pyramid" ? (
                <div
                  className="relative"
                  style={{
                    width: g3Shape === "cube" ? "116px" : "168px",
                    height: "104px",
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  }}
                >
                  {[
                    "translateZ(52px)",
                    "rotateY(180deg) translateZ(52px)",
                    `rotateY(90deg) translateZ(${g3Shape === "cube" ? "58px" : "84px"})`,
                    `rotateY(-90deg) translateZ(${g3Shape === "cube" ? "58px" : "84px"})`,
                    "rotateX(90deg) translateZ(52px)",
                    "rotateX(-90deg) translateZ(52px)",
                  ].map((tf, idx) => (
                    <div
                      key={idx}
                      style={{ transform: tf }}
                      className="absolute inset-0 bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center font-mono text-xs font-bold text-cyan-200 shadow-[inset_0_0_15px_rgba(6,182,212,0.35)]"
                    >
                      FACE {idx + 1}
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{ transform: `rotate(${rotY * 0.3}deg)` }}
                  className="transition-transform duration-75"
                >
                  <svg viewBox="0 0 220 180" className="w-56 h-44">
                    <polygon points="110,20 45,140 145,155" fill="rgba(6, 182, 212, 0.25)" stroke="#22d3ee" strokeWidth="2" />
                    <polygon points="110,20 145,155 185,125" fill="rgba(217, 70, 239, 0.3)" stroke="#e879f9" strokeWidth="2" />
                    <polygon points="45,140 145,155 185,125 90,115" fill="rgba(168, 85, 247, 0.18)" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4" />
                    <circle cx="110" cy="20" r="5" fill="#34d399" />
                    <circle cx="45" cy="140" r="5" fill="#34d399" />
                    <circle cx="145" cy="155" r="5" fill="#34d399" />
                    <circle cx="185" cy="125" r="5" fill="#34d399" />
                    <circle cx="90" cy="115" r="5" fill="#34d399" />
                  </svg>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-xs text-cyan-200">
              {g3Shape === "cube" && "Cube: 6 Square Faces • 12 Equal Edges • 8 Vertices (Corners)"}
              {g3Shape === "prism" && "Rectangular Prism: 6 Rectangular Faces • 12 Edges • 8 Vertices"}
              {g3Shape === "pyramid" && "Square-Based Pyramid: 5 Faces (1 Square Base + 4 Triangles) • 8 Edges • 5 Vertices (green dots!)"}
            </div>
          </div>
        )}
        {grade === "3" && activeUnit === "u3" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-purple-500/35 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-purple-300">
                Unit 3: Visual Growing Pattern Machine (+{patternStep} Blocks Each Step)
              </h2>
              <div className="flex gap-2 font-mono text-xs">
                {[2, 3, 4, 5].map((step) => (
                  <button
                    key={step}
                    onClick={() => setPatternStep(step)}
                    className={`px-3 py-1.5 rounded-xl border cursor-pointer ${
                      patternStep === step
                        ? "bg-purple-500 text-slate-950 font-bold border-purple-300"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    +{step} Rule
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
              {[0, 1, 2, 3].map((stepIdx) => {
                const count = 4 + stepIdx * patternStep;
                return (
                  <div key={stepIdx} className="p-4 rounded-2xl bg-slate-950 border border-purple-500/40 flex flex-col justify-between">
                    <div className="text-[11px] text-slate-400">STEP {stepIdx + 1}</div>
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
          </div>
        )}

        {grade === "3" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-emerald-300">
                Unit 4: Interactive Pictograph Builder (1 ⭐ = {starScale} Books)
              </h2>
              <div className="flex gap-2 font-mono text-xs">
                {[1, 2, 3, 5].map((k) => (
                  <button
                    key={k}
                    onClick={() => setStarScale(k)}
                    className={`px-3 py-1.5 rounded-xl border cursor-pointer ${
                      starScale === k
                        ? "bg-emerald-400 text-slate-950 font-bold border-emerald-200"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    1⭐ = {k}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 flex flex-wrap items-center justify-between gap-3">
                <span className="font-bold text-white">Maya (Click +/-):</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMayaStars(Math.max(1, mayaStars - 1))}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xl min-w-[110px] text-center">
                    {"⭐".repeat(mayaStars)}
                  </span>
                  <button
                    onClick={() => setMayaStars(Math.min(6, mayaStars + 1))}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <span className="text-emerald-300 font-bold">
                  {mayaStars} × {starScale} = {mayaStars * starScale} Books
                </span>
              </div>
              {[
                { name: "Leo", stars: 4 },
                { name: "Zoe", stars: 2 },
              ].map((row) => (
                <div key={row.name} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-white">{row.name}</span>
                  <span className="text-xl">{"⭐".repeat(row.stars)}</span>
                  <span className="text-emerald-300 font-bold">
                    {row.stars} × {starScale} = {row.stars * starScale} Books
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= GRADE 6 UNIT 1 ================= */}
        {grade === "6" && activeUnit === "u1" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-purple-500/35 shadow-2xl space-y-6">
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 text-sm text-purple-100">
              <strong>Real-World Scenario:</strong> A winter jacket originally costs <strong>$40</strong>. The store puts a <strong>25% OFF</strong> sign on the rack. Select a discount tag below to calculate the savings and final price!
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
             {[10, 20, 25, 40, 50].map((pct) => (
                <button
                  key={pct}
                  onClick={() => setPercentVal(pct)}
                  className={`px-4 py-2 rounded-xl border cursor-pointer transition ${
                    percentVal === pct
                      ? "bg-purple-500 text-white font-bold border-purple-300"
                      : "bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {pct}% OFF Tag
                </button>
              ))}
            </div>
            <div className="w-full h-16 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex font-mono text-xs font-bold">
              <div style={{ width: `${percentVal}%` }} className="bg-gradient-to-r from-fuchsia-500 to-purple-500 flex items-center justify-center text-white transition-all">
                {percentVal >= 15 ? `-${percentVal}% OFF` : ""}
              </div>
              <div style={{ width: `${100 - percentVal}%` }} className="bg-emerald-500/25 text-emerald-300 flex items-center justify-center transition-all">
                PAY {100 - percentVal}%
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 font-mono text-sm text-purple-200">
              Amount Saved: <strong>${((40 * percentVal) / 100).toFixed(2)}</strong> • Final Sale Price: <strong>${(40 - (40 * percentVal) / 100).toFixed(2)}</strong>{" "}
              {percentVal === 25 ? "✓ Correct! $40 - $10 = $30!" : ""}
            </div>
          </div>
        )}
        {/* ================= GRADE 6 UNITS 2 & 3 ================= */}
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
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-xl font-bold text-emerald-300">
                Unit 3: Visual Algebraic Tile Pattern (Rule: 3n - 1)
              </h2>
              <div className="flex gap-2 font-mono text-xs">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setTermN(n)}
                    className={`px-3 py-1.5 rounded-xl border cursor-pointer ${
                      termN === n
                        ? "bg-emerald-400 text-slate-950 font-bold border-emerald-200"
                        : "bg-slate-950 text-slate-300 border-slate-700"
                    }`}
                  >
                    Term {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-5 gap-3 font-mono text-center">
              {[1, 2, 3, 4, 5].map((n) => {
                const tiles = 3 * n - 1;
                return (
                  <div
                    key={n}
                    onClick={() => setTermN(n)}
                    className={`p-4 rounded-2xl border flex flex-col justify-between cursor-pointer transition ${
                      n === termN ? "bg-emerald-500/15 border-emerald-400 scale-[1.03]" : "bg-slate-950 border-slate-800"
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
          </div>
        )}
        {grade === "6" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-cyan-300">
                Unit 4: Interactive Mean, Median & Mode Calculator
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Click any of the 5 boxes below and type your own numbers to watch Mean, Median, and Mode update live!
              </p>
            </div>
            {(() => {
              const sorted = [...g6Numbers].sort((a, b) => a - b);
              const mean = (g6Numbers.reduce((a, b) => a + b, 0) / g6Numbers.length).toFixed(1);
              const median = sorted[2];

              const freq: Record<number, number> = {};
              let maxFreq = 0;
              g6Numbers.forEach((num) => {
                freq[num] = (freq[num] || 0) + 1;
                if (freq[num] > maxFreq) maxFreq = freq[num];
              });
              const modes = Object.keys(freq).filter((k) => freq[Number(k)] === maxFreq);
              const modeLabel = maxFreq === 1 ? "No Mode (All Unique)" : modes.join(" & ");

              return (
                <>
                  <div className="grid grid-cols-5 gap-3 font-mono">
                    {g6Numbers.map((num, idx) => (
                      <div key={idx} className="space-y-1 text-center">
                        <label className="text-[10px] text-slate-400">VALUE {idx + 1}</label>
                        <input
                          type="number"
                          value={num}
                          onChange={(e) => {
                            const updated = [...g6Numbers];
                            updated[idx] = Number(e.target.value) || 0;
                            setG6Numbers(updated);
                          }}
                          className="w-full py-3 px-2 rounded-2xl bg-slate-950 border-2 border-cyan-500/40 focus:border-fuchsia-400 focus:outline-none text-center text-xl font-black text-white"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 text-center">
                    Sorted Order: <strong>{sorted.join("  →  ")}</strong>
                  </div>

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
                      <div className="text-xl font-black text-emerald-300 mt-1">{modeLabel}</div>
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
            <div className="flex items-center justify-center gap-4 font-mono">
              <button
                onClick={() => setXVal((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer"
              >
                - Decrease x
              </button>
              <span className="px-5 py-2 rounded-xl bg-slate-950 border border-cyan-400 text-cyan-300 font-black">
                x = {xVal}
              </span>
              <button
                onClick={() => setXVal((prev) => Math.min(10, prev + 1))}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer"
              >
                + Increase x
              </button>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-sm text-emerald-300">
              {2 * xVal + 3 === 11
                ? "✓ BALANCED! x = 4 satisfies 2x + 3 = 11!"
                : `Unbalanced (${2 * xVal + 3} ≠ 11) — click +/- to adjust x until both sides equal 11!`}
            </div>
          </div>
        )}

        {grade === "9" && activeUnit === "u4" && (
          <div className="p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/35 shadow-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-emerald-300">
                Unit 4: Mean, Median, Mode & Outlier Impact Lab
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Type custom values into any of the 5 boxes (try typing 50 in Box 5!) to watch how an outlier pulls the Mean while the Median stays steady!
              </p>
            </div>
            {(() => {
              const sorted = [...g9Numbers].sort((a, b) => a - b);
              const mean = (g9Numbers.reduce((a, b) => a + b, 0) / g9Numbers.length).toFixed(1);
              const median = sorted;

              const freq: Record<number, number> = {};
              let maxFreq = 0;
              g9Numbers.forEach((num) => {
                freq[num] = (freq[num] || 0) + 1;
                if (freq[num] > maxFreq) maxFreq = freq[num];
              });
              const modes = Object.keys(freq).filter((k) => freq[Number(k)] === maxFreq);
              const modeLabel = maxFreq === 1 ? "No Mode" : modes.join(" & ");

              return (
                <>
                  <div className="grid grid-cols-5 gap-3 font-mono">
                    {g9Numbers.map((num, idx) => (
                      <div key={idx} className="space-y-1 text-center">
                        <label className="text-[10px] text-slate-400">DATA {idx + 1}</label>
                        <input
                          type="number"
                          value={num}
                          onChange={(e) => {
                            const updated = [...g9Numbers];
                            updated[idx] = Number(e.target.value) || 0;
                            setG9Numbers(updated);
                          }}
                          className="w-full py-3 px-2 rounded-2xl bg-slate-950 border-2 border-emerald-500/40 focus:border-cyan-400 focus:outline-none text-center text-xl font-black text-white"
                        />
                      </div>
                    ))}
                  </div>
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
                      <div className="text-xl font-black text-emerald-300 mt-1">{modeLabel}</div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* ================= INTERACTIVE UNIT MASTERY QUEST ================= */}
        {currentQuest && (
          <div className="p-7 rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-cyan-950/60 border border-fuchsia-400/40 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-fuchsia-300 uppercase tracking-wider">
                // UNIT MASTERY QUEST CHECKPOINT
              </span>
              {masteredUnits[questKey] && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400 text-xs font-mono font-bold text-emerald-300">
                  ★ UNIT MASTERED!
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold text-white">{currentQuest.q}</h3>

            <div className="grid sm:grid-cols-3 gap-3">
              {currentQuest.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    if (opt === currentQuest.answer) {
                      const updated = { ...masteredUnits, [questKey]: true };
                      setMasteredUnits(updated);
                      localStorage.setItem("numeriq_mastered_units", JSON.stringify(updated));
                      setQuestFeedback("✓ Correct! You unlocked the Mastery Star for this Ontario curriculum unit!");
                    } else {
                      setQuestFeedback("Not quite! Test the interactive model above or click Ask Numi AI for a hint.");
                    }
                  }}
                  className="p-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 font-mono text-sm font-bold text-slate-100 cursor-pointer transition"
                >
                  {opt}
                </button>
              ))}
            </div>

            {questFeedback && (
              <p
                className={`text-xs font-mono pt-1 ${
                  questFeedback.startsWith("✓") ? "text-emerald-300" : "text-amber-300"
                }`}
              >
                {questFeedback}
              </p>
            )}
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
