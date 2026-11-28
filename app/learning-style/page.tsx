"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { VAK_QUESTIONS } from "./surveyData";

export default function LearningStylePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [counts, setCounts] = useState<{ V: number; A: number; K: number }>({
    V: 0,
    A: 0,
    K: 0,
  });
  const [isComplete, setIsComplete] = useState(false);
  const [battleData, setBattleData] = useState<any>(null);
  const [numiAdvice, setNumiAdvice] = useState("");
  const [loadingNumi, setLoadingNumi] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("numeriq_last_battle");
    if (saved) {
      setBattleData(JSON.parse(saved));
    }
  }, []);

  const currentQ = VAK_QUESTIONS[currentIndex];

  const handleChoose = async (style: "V" | "A" | "K") => {
    const updatedCounts = { ...counts, [style]: counts[style] + 1 };
    setCounts(updatedCounts);

    if (currentIndex + 1 < VAK_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsComplete(true);
      setLoadingNumi(true);

      const total = VAK_QUESTIONS.length;
      const vPct = Math.round((updatedCounts.V / total) * 100);
      const aPct = Math.round((updatedCounts.A / total) * 100);
      const kPct = Math.max(0, 100 - vPct - aPct);

      const primary =
        updatedCounts.V >= updatedCounts.A && updatedCounts.V >= updatedCounts.K
          ? "Visual"
          : updatedCounts.A >= updatedCounts.V && updatedCounts.A >= updatedCounts.K
          ? "Auditory"
          : "Kinesthetic";

      localStorage.setItem("numeriq_learning_style", primary);

      try {
        const res = await fetch("/api/numi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            heroName: battleData?.heroName || "Math Hero",
            grade: battleData?.grade || "6",
            score: battleData?.score ?? 10,
            total: battleData?.total ?? 15,
            missedTopics: battleData?.missedTopics || [],
            missedDetails: battleData?.missedDetails || [],
            learningStyle: primary,
            vakBreakdown: { V: vPct, A: aPct, K: kPct },
          }),
        });
        const data = await res.json();
        setNumiAdvice(data.mentorMessage || "");
      } catch {
        setNumiAdvice("Numi calibrated your learning profile—head to the Visual Lab next!");
      } finally {
        setLoadingNumi(false);
      }
    }
  };

  const totalAnswered = Math.max(1, counts.V + counts.A + counts.K);
  const vPct = Math.round((counts.V / totalAnswered) * 100);
  const aPct = Math.round((counts.A / totalAnswered) * 100);
  const kPct = Math.max(0, 100 - vPct - aPct);

  const primaryStyle =
    counts.V >= counts.A && counts.V >= counts.K
      ? "Visual Learner"
      : counts.A >= counts.V && counts.A >= counts.K
      ? "Auditory Learner"
      : "Kinesthetic Learner";
  const progressPercent = Math.round(((currentIndex + 1) / VAK_QUESTIONS.length) * 100);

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
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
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
          <span className="text-xs font-mono text-cyan-400 uppercase">
            // NEURAL LEARNING SCAN
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <section className="relative z-10 w-full max-w-4xl mx-auto px-6 py-10 my-auto">
        {!isComplete ? (
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-cyan-500/35 shadow-2xl space-y-7">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>
                  SCAN QUESTION {currentIndex + 1} OF {VAK_QUESTIONS.length}
                </span>
                <span className="text-cyan-400">{progressPercent}% COMPLETE</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-purple-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              {currentQ.question}
            </h1>

            {/* Clean (a), (b), (c) Options — V/A/K hidden from user! */}
            <div className="space-y-3.5">
              {currentQ.options.map((opt) => (
                <button
                  key={opt.letter}
                  onClick={() => handleChoose(opt.style)}
                  className="w-full p-5 rounded-2xl bg-slate-950/90 border border-slate-700 hover:border-cyan-400 hover:bg-slate-900 text-left text-base sm:text-lg text-slate-200 transition cursor-pointer flex items-start gap-3"
                >
                  <span className="font-mono font-bold text-cyan-400">
                    ({opt.letter})
                  </span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* PIE CHART RESULTS + NUMI AI STUDY PLAN */
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-cyan-400/40 shadow-2xl space-y-8">
            <div className="border-b border-slate-800 pb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                  // SCAN COMPLETE
                </span>
                <h1 className="text-3xl font-black text-white mt-1">
                  Primary Style: {primaryStyle}
                </h1>
              </div>
              <span className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-xs font-mono font-bold text-cyan-300">
                V: {vPct}% • A: {aPct}% • K: {kPct}%
              </span>
            </div>

            {/* Glowing Pie Chart + Legend */}
            <div className="grid sm:grid-cols-12 gap-6 items-center bg-slate-950/80 p-6 rounded-2xl border border-slate-800">
              <div className="sm:col-span-5 flex justify-center">
                <div
                  className="w-44 h-44 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.3)] border-4 border-slate-900"
                  style={{
                    background: `conic-gradient(
                      #06b6d4 0% ${vPct}%,
                      #a855f7 ${vPct}% ${vPct + aPct}%,
                      #10b981 ${vPct + aPct}% 100%
                    )`,
                  }}
                />
              </div>

              <div className="sm:col-span-7 space-y-3 font-mono text-sm">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-cyan-500/30">
                  <span className="flex items-center gap-2 text-cyan-300">
                    <span className="w-3 h-3 rounded-full bg-cyan-400" /> Visual (V)
                  </span>
                  <span className="font-bold text-white">{vPct}%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-purple-500/30">
                  <span className="flex items-center gap-2 text-purple-300">
                    <span className="w-3 h-3 rounded-full bg-purple-500" /> Auditory (A)
                  </span>
                  <span className="font-bold text-white">{aPct}%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-emerald-500/30">
                  <span className="flex items-center gap-2 text-emerald-300">
                    <span className="w-3 h-3 rounded-full bg-emerald-400" /> Kinesthetic (K)
                  </span>
                  <span className="font-bold text-white">{kPct}%</span>
                </div>
              </div>
            </div>

            {/* Numi Tailored Study Plan */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/60 via-slate-950 to-purple-950/50 border border-cyan-400/40 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-300">
                  NUMI // {primaryStyle.toUpperCase()} STUDY STRATEGY
                </h2>
              </div>

              {loadingNumi ? (
                <p className="text-sm font-mono text-cyan-200 animate-pulse py-3">
                  Numi is combining your math quiz results with your {primaryStyle} pie chart...
                </p>
              ) : (
                <div className="text-sm text-slate-200 leading-relaxed space-y-2">
                  {numiAdvice.split("\n").map((line, i) => {
                    const cleanLine = line.replace(/\*\*/g, "").replace(/\*/g, "");
                    const isHeading = /^[1-3]\./.test(cleanLine.trim());
                    return (
                      <p
                        key={i}
                        className={
                          isHeading
                            ? "font-bold text-cyan-300 pt-1 text-base"
                            : "text-slate-200"
                        }
                      >
                        {cleanLine}
                      </p>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href={`/lab?grade=${battleData?.grade || "6"}`}
                className="flex-1 text-center py-4 px-6 rounded-xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 hover:brightness-110 transition"
              >
                Launch Interactive Visual Lab →
              </Link>
              <Link
                href="/quiz"
                className="py-4 px-6 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
              >
                Back to Quiz
              </Link>
            </div>
          </div>
        )}
      </section>

      <footer className="relative z-10 border-t border-purple-500/20 bg-[#060811]/80 backdrop-blur-md py-4 text-center text-[11px] font-mono text-slate-500">
        NUMERIQ NEURAL SCAN // POWERED BY NUMI AI & NIMBLE WEBROUTER
      </footer>
    </main>
  );
}
