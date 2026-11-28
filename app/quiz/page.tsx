"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { QUIZ_DATA, Question } from "./questions";

function QuizBattleContent() {
  const searchParams = useSearchParams();
  const urlGrade = searchParams.get("grade");

  const [grade, setGrade] = useState<string>("6");
  const [heroName, setHeroName] = useState<string>("Math Hero");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [missedQuestions, setMissedQuestions] = useState<Question[]>([]);
  const [glitchSpeech, setGlitchSpeech] = useState<string>(
    "BZZT! Think you can un-corrupt my 15 equations? Prove it!"
  );

  // Victory / Numi AI Mentor states
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [numiAdvice, setNumiAdvice] = useState<string>("");
  const [loadingNumi, setLoadingNumi] = useState<boolean>(false);

  // Load saved profile or URL grade automatically (works even without entering a name!)
  useEffect(() => {
    const stored = localStorage.getItem("numeriq_hero");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.name) setHeroName(parsed.name);
      if (!urlGrade && parsed.grade) setGrade(parsed.grade);
    }
    if (urlGrade && ["3", "6", "9"].includes(urlGrade)) {
      setGrade(urlGrade);
    }
  }, [urlGrade]);

  const questions = QUIZ_DATA[grade] || QUIZ_DATA["6"];
  const currentQ = questions[currentIndex];
  const handleSelectAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === currentQ.answer) {
      setScore((prev) => prev + 1);
      setGlitchSpeech("GRR!! That sector stabilized... lucky guess, Hero!");
    } else {
      setMissedQuestions((prev) => [...prev, currentQ]);
      setGlitchSpeech(currentQ.glitchTaunt);
    }
  };

  const handleNextQuestion = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setGlitchSpeech("Next corrupted node incoming... stay sharp!");
    } else {
      setIsFinished(true);
      setLoadingNumi(true);

      const uniqueMissedTopics = Array.from(
        new Set(missedQuestions.map((q) => q.topic))
      );

      try {
        const res = await fetch("/api/numi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            heroName,
            grade,
            score,
            total: questions.length,
            missedTopics: uniqueMissedTopics,
            missedDetails: missedQuestions.map((q) => ({
              topic: q.topic,
              question: q.question,
              correctAnswer: q.answer,
            })),
          }),
        });
        const data = await res.json();
        setNumiAdvice(data.mentorMessage || "Great effort restoring NumerIQ!");
      } catch {
        setNumiAdvice(
          "Numi is recalibrating—review your missed topics below and jump into the Visual Lab!"
        );
      } finally {
        setLoadingNumi(false);
      }
    }
  };

  const handleSwitchGrade = (newGrade: string) => {
    setGrade(newGrade);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setMissedQuestions([]);
    setIsFinished(false);
    setNumiAdvice("");
    setGlitchSpeech(`BZZT! Entering Grade ${newGrade} Corrupted Sector!`);
  };
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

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
   <div className="pointer-events-none fixed -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-purple-600/20 blur-3xl z-0" />
   <div className="pointer-events-none fixed -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-500/15 blur-3xl z-0" />
      {/* Top Navbar with Instant Grade Switcher */}
      <nav className="relative z-20 border-b border-purple-500/25 bg-[#060811]/85 backdrop-blur-xl sticky top-0">
                <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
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

          {/* Quick Grade Switcher for Easy Testing */}
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {["3", "6", "9"].map((g) => (
              <button
                key={g}
                onClick={() => handleSwitchGrade(g)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                  grade === g
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Grade {g}
              </button>
            ))}
          </div>

          <Link
            href={`/lab?grade=${grade}`}
            className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900 border border-purple-500/40 text-purple-300 hover:text-white transition"
          >
            Visual Lab →
          </Link>
        </div>
      </nav>

      {/* Main Battle Container */}
      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 py-10 my-auto">
        {!isFinished ? (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Glitch Villain & Live Speech Bubble */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-fuchsia-500/40 flex flex-col items-center text-center shadow-xl">
              <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 mb-4">
                GRADE {grade} // BOSS BATTLE
              </span>

              {/* Glitch Speech Bubble */}
              <div className="relative mb-4 w-full p-4 rounded-2xl bg-slate-950 border border-purple-500/40 text-sm font-mono text-purple-200 leading-relaxed">
                “{glitchSpeech}”
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-slate-950 border-r border-b border-purple-500/40 rotate-45" />
              </div>

                <div className="w-52 h-52 rounded-2xl bg-black p-2 border border-purple-500/30 overflow-hidden">
                <video
                  key={grade}
                  src={`/glitch-grade${grade}.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-5 w-full flex justify-between text-xs font-mono text-slate-400 border-t border-slate-800 pt-3">
                <span>HERO: {heroName}</span>
                <span className="text-emerald-400 font-bold">
                  SCORE: {score}/{questions.length}
                </span>
              </div>
            </div>

            {/* Right Side: Question Card */}
            <div className="lg:col-span-8 p-8 sm:p-10 rounded-3xl bg-slate-900/85 backdrop-blur-xl border border-cyan-500/30 shadow-2xl space-y-7">
              {/* Progress Bar */}
              <div className="space-y-2.5">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>
                    QUESTION {currentIndex + 1} OF {questions.length}
                  </span>
                  <span className="text-cyan-400 uppercase">{currentQ.topic}</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Question Text */}
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {currentQ.question}
              </h2>

              {/* Multiple Choice Options */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                {currentQ.options.map((option, idx) => {
                  let btnStyle =
                    "bg-slate-950/90 border-slate-700 hover:border-cyan-400 text-slate-200";
                  if (isAnswered) {
                    if (option === currentQ.answer) {
                      btnStyle =
                        "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold";
                    } else if (option === selectedOption) {
                      btnStyle = "bg-rose-500/20 border-rose-500 text-rose-200";
                    } else {
                      btnStyle = "bg-slate-950/50 border-slate-800 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(option)}
                      disabled={isAnswered}
                      className={`p-4 rounded-2xl border text-left transition cursor-pointer ${btnStyle}`}
                    >
                      <span className="font-mono text-xs text-cyan-400 mr-2">
                        [{String.fromCharCode(65 + idx)}]
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              {isAnswered && (
                <div className="pt-2 flex items-center justify-between border-t border-slate-800">
                  <span className="text-sm font-mono">
                    {selectedOption === currentQ.answer ? (
                      <span className="text-emerald-400">✓ NODE REPAIRED!</span>
                    ) : (
                      <span className="text-rose-400">
                        ✗ CORRECT ANSWER: {currentQ.answer}
                      </span>
                    )}
                  </span>

                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-3 rounded-xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 hover:brightness-110 transition cursor-pointer"
                  >
                    {currentIndex + 1 < questions.length
                      ? "Next Node →"
                      : "Summon Numi AI Mentor ✨"}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* VICTORY & NUMI AI MENTOR REPORT */
          (() => {
            // Determine Numi's Dragon Stage & Phrase based on score bracket
            const numiStage =
              score <= 6
                ? {
                    img: "/numi-low.mp4",
                    rank: "STAGE I // HATCHLING SPARK",
                    badgeColor: "text-amber-300 border-amber-400/40 bg-amber-500/15",
                    phrase:
                      "“Every great dragon starts with a single spark! Glitch caught you off guard today, so let’s rebuild your core skills step by step.”",
                  }
                : score <= 12
                ? {
                    img: "/numi-mid.gif",
                    rank: "STAGE II // SKY GUARDIAN",
                    badgeColor: "text-cyan-300 border-cyan-400/40 bg-cyan-500/15",
                    phrase:
                      "“Strong flying, Hero! You pushed Glitch back across most of the realm—a little targeted training will make you unstoppable!”",
                  }
                : {
                    img: "/numi-high.gif",
                    rank: "STAGE III // COSMIC DRAGON",
                    badgeColor: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15",
                    phrase:
                      "“LEGENDARY! Glitch’s corruption stood no chance against your mastery—you’ve awakened Numi’s full cosmic power!”",
                  };

            return (
              <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-emerald-400/40 shadow-2xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                      // MISSION COMPLETE
                    </span>
                    <h1 className="text-3xl font-black text-white mt-1">
                      Realm Restored, {heroName}!
                    </h1>
                  </div>
                  <div className="px-5 py-3 rounded-2xl bg-slate-950 border border-emerald-500/40 text-center">
                    <div className="text-2xl font-black text-emerald-400">
                      {score} / {questions.length}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">QUESTIONS SOLVED</div>
                  </div>
                </div>

                {/* Numi Score-Based Dragon Showcase + Speech Bubble */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/60 via-slate-950 to-purple-950/50 border border-cyan-400/40 grid md:grid-cols-12 gap-6 items-center">
                  {/* Left: Numi Dragon Image & Rank */}
                  <div className="md:col-span-4 flex flex-col items-center text-center">
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border mb-3 ${numiStage.badgeColor}`}
                    >
                      {numiStage.rank}
                    </span>
                    <div className="w-40 h-40 rounded-2xl bg-black border border-cyan-400/50 shadow-[0_0_25px_rgba(6,182,212,0.3)] flex items-center justify-center overflow-hidden p-2">
                      {numiStage.img.endsWith(".mp4") ? (
                        <video
                          key={numiStage.img}
                          src={numiStage.img}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <img
                          src={numiStage.img}
                          alt={numiStage.rank}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                  </div>
                  {/* Right: Numi's Custom Score Phrase + Gemini Study Plan */}
                  <div className="md:col-span-8 space-y-4">
                    {/* Numi Speech Bubble */}
                    <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-400/40 text-sm font-mono text-cyan-200 leading-relaxed">
                      {numiStage.phrase}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                      <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-300">
                        NUMI // AI MENTOR PERSONALIZED STUDY PLAN
                      </h2>
                    </div>

                    {loadingNumi ? (
                      <p className="text-sm font-mono text-cyan-200 animate-pulse py-2">
                        Numi is analyzing your battle patterns and generating your custom study plan...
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
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/learning-style"
                    className="flex-1 text-center py-3.5 px-6 rounded-xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 hover:brightness-110 transition"
                  >
                    Take 14-Question Learning Style Scan!
                  </Link>
                  <Link
                    href={`/lab?grade=${grade}`}
                    className="flex-1 text-center py-3.5 px-6 rounded-xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 hover:brightness-110 transition"
                  >
                    Practice Weak Spots in Visual Lab →
                  </Link>
                  <button
                    onClick={() => handleSwitchGrade(grade)}
                    className="py-3.5 px-6 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 cursor-pointer transition"
                  >
                    Replay Mission
                  </button>
                </div>
              </div>
            );
        })())}
      </section>
            {/* Bottom Sector Node Tracker & Sci-Fi Footer */}
      <footer className="relative z-10 border-t border-purple-500/20 bg-[#060811]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-400 mr-2">SECTOR NODES:</span>
            {questions.map((q, idx) => (
              <span
                key={q.id}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx < currentIndex
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    : idx === currentIndex
                    ? "bg-fuchsia-400 scale-125 animate-pulse"
                    : "bg-slate-800"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            NUMERIQ SYSTEM // MENTOR NUMI STANDBY
          </span>
        </div>
      </footer>
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060811] text-white p-10 font-mono">Loading NumerIQ Arena...</div>}>
      <QuizBattleContent />
    </Suspense>
  );
}
