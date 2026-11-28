"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PARENT_TIPS: Record<string, { summary: string; tips: string[] }> = {
  Visual: {
    summary:
      "Your child processes math best when they can see spatial relationships, color-coded diagrams, and 3D models rather than memorizing abstract rules.",
    tips: [
      "Encourage sketching bar models, number lines, or quick diagrams before solving word problems.",
      "Use highlighters or different colored pens to separate steps in multi-step algebra or fractions.",
      "Explore the 3D Spatial & Graphing units together in NumerIQ's Interactive Lab.",
    ],
  },
  Auditory: {
    summary:
      "Your child retains mathematical reasoning strongest by talking through steps out loud, hearing explanations, and discussing why a solution works.",
    tips: [
      "Ask your child to 'teach' you how they solved one homework problem out loud at dinner.",
      "Turn on the 'Listen to Numi Explain' voice walkthrough inside NumerIQ's Interactive Lab.",
      "Encourage verbalizing estimates ('Does this answer sound too big or too small?') before calculating.",
    ],
  },
  Kinesthetic: {
    summary:
      "Your child learns best through hands-on experimentation—moving sliders, testing values, and physically manipulating models to discover patterns.",
    tips: [
      "Use everyday objects (measuring cups, coins, building blocks) to model fractions and volume.",
      "Have them complete the green 'Hands-On Goal' challenges in NumerIQ's Interactive Lab.",
      "Take short movement breaks between 15-minute focused math sessions to keep energy high.",
    ],
  },
};

export default function ParentReportCardPage() {
  const [heroName, setHeroName] = useState("Student");
  const [grade, setGrade] = useState("6");
  const [learningStyle, setLearningStyle] = useState<"Visual" | "Auditory" | "Kinesthetic">("Visual");
  const [battleData, setBattleData] = useState<any>(null);

  useEffect(() => {
    const savedHero = localStorage.getItem("numeriq_hero");
    if (savedHero) {
      const parsed = JSON.parse(savedHero);
      if (parsed.name) setHeroName(parsed.name);
      if (parsed.grade) setGrade(parsed.grade);
    }

    const savedStyle = localStorage.getItem("numeriq_learning_style");
    if (savedStyle === "Visual" || savedStyle === "Auditory" || savedStyle === "Kinesthetic") {
      setLearningStyle(savedStyle);
    }

    const savedBattle = localStorage.getItem("numeriq_last_battle");
    if (savedBattle) {
      const parsedBattle = JSON.parse(savedBattle);
      setBattleData(parsedBattle);
      if (parsedBattle.heroName) setHeroName(parsedBattle.heroName);
      if (parsedBattle.grade) setGrade(parsedBattle.grade);
    }
  }, []);

  const score = battleData?.score ?? 11;
  const total = battleData?.total ?? 15;
  const accuracy = Math.round((score / total) * 100);
  const missedTopics: string[] = battleData?.missedTopics || ["Fractions & Proportional Reasoning"];
  const guide = PARENT_TIPS[learningStyle] || PARENT_TIPS.Visual;
  const readinessLevel =
    accuracy >= 85
      ? { label: "EXCEEDING ONTARIO STANDARD", color: "text-emerald-300 border-emerald-400/50 bg-emerald-500/15" }
      : accuracy >= 60
      ? { label: "APPROACHING ONTARIO STANDARD", color: "text-cyan-300 border-cyan-400/50 bg-cyan-500/15" }
      : { label: "FOUNDATIONAL SUPPORT RECOMMENDED", color: "text-amber-300 border-amber-400/50 bg-amber-500/15" };

  return (
    <main className="relative min-h-screen flex flex-col justify-between bg-[#060811] text-slate-100 overflow-x-hidden selection:bg-fuchsia-500 selection:text-white">
      {/* Cyber Grid + Scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Navbar */}
      <nav className="relative z-20 border-b border-purple-500/25 bg-[#060811]/85 backdrop-blur-xl sticky top-0">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-200 hover:text-cyan-300 transition"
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

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-200 cursor-pointer transition"
            >
              🖨️ Print / Save PDF
            </button>
            <Link
              href={`/lab?grade=${grade}`}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-slate-950 text-xs font-mono font-extrabold hover:brightness-110 transition"
            >
              Open Adaptive Lab →
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Parent Report Card */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 py-10 my-auto space-y-8">
        {/* Header Banner */}
        <div className="p-8 rounded-3xl bg-slate-900/90 border border-amber-400/40 shadow-2xl flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-amber-300 uppercase tracking-wider">
              // PARENT INSIGHTS & PROGRESS REPORT CARD
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white mt-1">
              {heroName} — Grade {grade} Mathematics
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              Aligned with the Ontario Mathematics Curriculum & NumerIQ Cognitive Profile
            </p>
          </div>

          <div className="text-right space-y-2">
            <span className={`inline-block px-3.5 py-1.5 rounded-xl border text-xs font-mono font-bold ${readinessLevel.color}`}>
              {readinessLevel.label}
            </span>
            <div className="text-xs font-mono text-slate-400">
              Diagnostic Score: <strong className="text-white">{score}/{total} ({accuracy}%)</strong>
            </div>
          </div>
        </div>

        {/* Two-Column Diagnostic Breakdown */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: How Your Child Learns Best */}
          <div className="p-7 rounded-3xl bg-slate-900/90 border border-cyan-500/35 shadow-xl space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              // COGNITIVE LEARNING PROFILE
            </span>
            <h2 className="text-2xl font-extrabold text-white">
              Primary Style: <span className="text-cyan-300">{learningStyle} Learner</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {guide.summary}
            </p>
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 text-xs font-mono text-cyan-200">
              How NumerIQ Adapts: Lessons in the Grade {grade} Interactive Lab automatically prioritize{" "}
              <strong>
                {learningStyle === "Visual"
                  ? "3D spatial models & color-coded diagrams"
                  : learningStyle === "Auditory"
                  ? "spoken step-by-step voice narration by Numi"
                  : "hands-on interactive target challenges"}
              </strong>
              .
            </div>
          </div>

          {/* Right: Curriculum Focus & Growth Areas */}
          <div className="p-7 rounded-3xl bg-slate-900/90 border border-purple-500/35 shadow-xl space-y-4">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">
              // ONTARIO CURRICULUM TARGET AREAS
            </span>
            <h2 className="text-2xl font-extrabold text-white">
              Current Growth Focus
            </h2>

            {missedTopics.length > 0 ? (
              <div className="space-y-2.5">
                {missedTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950 border border-fuchsia-500/30 flex items-center justify-between text-sm"
                  >
                    <span className="text-slate-200 font-medium">{topic}</span>
                    <span className="text-xs font-mono text-fuchsia-300 px-2.5 py-1 rounded bg-fuchsia-500/15">
                      In Progress
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-sm text-emerald-200">
                All assessed Grade {grade} strands mastered! Ready for enrichment challenges.
              </div>
            )}

            <p className="text-xs text-slate-400 leading-relaxed">
              Rather than drilling rote memorization, NumerIQ guides {heroName} through interactive concept simulations for these exact units before re-testing.
            </p>
          </div>
        </div>

        {/* Actionable At-Home Support Plan for Parents */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-cyan-950/50 via-slate-900 to-purple-950/50 border border-emerald-400/40 shadow-xl space-y-4">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
            // HOW YOU CAN SUPPORT {heroName.toUpperCase()} AT HOME
          </span>
          <h2 className="text-2xl font-extrabold text-white">
            3 Tailored Strategies for a {learningStyle} Learner
          </h2>
          <div className="grid md:grid-cols-3 gap-4 pt-2">
            {guide.tips.map((tip, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  STRATEGY 0{i + 1}
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-purple-500/20 bg-[#060811]/80 backdrop-blur-md py-4 text-center text-[11px] font-mono text-slate-500">
        NUMERIQ PARENT PORTAL // TRANSPARENT, CONCEPT-FIRST LEARNING ANALYTICS
      </footer>
    </main>
  );
}
