"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ParentPortalPage() {
  const [parentName, setParentName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [frequency, setFrequency] = useState("After Every Boss Battle");
  const [childName, setChildName] = useState("Your Child");
  const [childGrade, setChildGrade] = useState("6");
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const savedHero = localStorage.getItem("numeriq_hero");
    if (savedHero) {
      const parsed = JSON.parse(savedHero);
      if (parsed.name) setChildName(parsed.name);
      if (parsed.grade) setChildGrade(parsed.grade);
    }
    const savedParent = localStorage.getItem("numeriq_parent_contact");
    if (savedParent) {
      const parsedParent = JSON.parse(savedParent);
      setParentName(parsedParent.parentName || "");
      setParentEmail(parsedParent.parentEmail || "");
      setFrequency(parsedParent.frequency || "After Every Boss Battle");
      setIsSubscribed(true);
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentEmail.trim()) return;
    localStorage.setItem(
      "numeriq_parent_contact",
      JSON.stringify({ parentName, parentEmail, frequency })
    );
    setIsSubscribed(true);
  };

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
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-200 hover:text-cyan-300 transition"
            >
              ← Back to Home
            </Link>
            <Link
              href="/"
              className="glitch-title text-2xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent"
            >
              NUMERIQ
            </Link>
          </div>
          <span className="text-xs font-mono text-amber-300 uppercase">
            // PARENT GUARDIAN PORTAL
          </span>
        </div>
      </nav>

      {/* Main Parent Contact & Notification Setup */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 py-12 my-auto grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-amber-400/40 shadow-2xl space-y-6">
          <div>
            <span className="text-xs font-mono text-amber-300 uppercase tracking-wider">
              // STAY CONNECTED WITH YOUR CHILD'S GROWTH
            </span>
            <h1 className="text-3xl font-black text-white mt-1">
              Parent Progress Alerts
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Enter your contact information to receive automated progress digests, Ontario curriculum strand insights, and home support tips from Numi AI—without interrupting your child's learning session.
            </p>
          </div>

          {isSubscribed ? (
            <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 space-y-4">
              <div className="text-xs font-mono font-bold text-emerald-300 uppercase">
                ✓ GUARDIAN ALERTS ACTIVATED
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                We’ve linked <strong>{parentEmail}</strong> to <strong>{childName}</strong> (Grade {childGrade}). You will receive Numi AI progress reports <strong>{frequency.toLowerCase()}</strong>.
              </p>
              <button
                onClick={() => setIsSubscribed(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-cyan-300 cursor-pointer transition"
              >
                Update Contact Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  PARENT / GUARDIAN NAME
                </label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="e.g., Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  PARENT EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  REPORT FREQUENCY
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-sm text-white"
                >
                  <option>After Every Boss Battle</option>
                  <option>Weekly Sunday Summary</option>
                  <option>Only When a Unit Is Mastered</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 hover:brightness-110 cursor-pointer transition"
              >
                Enable Parent Progress Notifications →
              </button>
            </form>
          )}
        </div>

        {/* Right: Sample Email Preview */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 space-y-4 font-mono text-xs">
          <div className="text-cyan-400 font-bold uppercase">
            // SAMPLE PARENT EMAIL DIGEST
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5 text-slate-300 leading-relaxed">
            <div className="text-white font-bold">
              Subject: NumerIQ Weekly Update for {childName} (Grade {childGrade})
            </div>
            <p>
              Hi {parentName || "Parent"}, here is what NumerIQ learned about {childName}’s math journey this week:
            </p>
            <p className="text-cyan-300">
              • Cognitive Style: Visual & Hands-On Learner
            </p>
            <p className="text-emerald-300">
              • Focus Strand: Fractions & Spatial Volume
            </p>
            <p className="text-slate-400">
              • At-Home Tip: Ask {childName} to explain how they solved one visual model in the Adaptive Lab!
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-purple-500/20 bg-[#060811]/80 backdrop-blur-md py-4 text-center text-[11px] font-mono text-slate-500">
        NUMERIQ GUARDIAN CONNECT // PRIVACY-FIRST PARENT NOTIFICATIONS
      </footer>
    </main>
  );
}
