"use client";

import { useState } from "react";

export default function AskNumiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: "numi" | "user"; text: string }[]>([
    {
      role: "numi",
      text: "Hey Hero! I'm Numi 🐉 Stuck on a math concept or want a hint tailored to your learning style? Ask me anything!",
    },
  ]);

  const sendMessage = async (customPrompt?: string) => {
    const textToSend = (customPrompt ?? input).trim();
    if (!textToSend || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: textToSend }]);
    setInput("");
    setLoading(true);

    const savedHero = typeof window !== "undefined" ? localStorage.getItem("numeriq_hero") : null;
    const grade = savedHero ? JSON.parse(savedHero).grade || "6" : "6";
    const learningStyle =
      (typeof window !== "undefined" && localStorage.getItem("numeriq_learning_style")) || "Visual";

    try {
      const res = await fetch("/api/numi/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, grade, learningStyle }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "numi", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "numi", text: "My dragon signal glitched for a second—try asking again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-3xl bg-slate-900/95 backdrop-blur-xl border border-cyan-400/50 shadow-[0_0_40px_rgba(6,182,212,0.35)] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-5 py-3.5 bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border-b border-cyan-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🐉</span>
              <div>
                <div className="text-xs font-mono font-bold text-cyan-300">ASK NUMI // AI TUTOR</div>
                <div className="text-[10px] font-mono text-slate-400">ADAPTIVE HINT ENGINE</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-sm font-mono cursor-pointer px-2"
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs sm:text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-2xl leading-relaxed ${
                  m.role === "numi"
                    ? "bg-slate-950 border border-cyan-500/30 text-cyan-100"
                    : "bg-purple-600/30 border border-purple-400/40 text-white ml-6"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="p-3 rounded-2xl bg-slate-950 border border-cyan-500/20 text-cyan-300 font-mono text-xs animate-pulse">
                Numi is thinking...
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto">
            {[
              "Give me a hint!",
              "Explain visually",
              "Real-world example",
            ].map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono text-cyan-300 cursor-pointer transition"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-slate-800 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Numi a math question..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-mono text-xs font-extrabold hover:brightness-110 cursor-pointer transition"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 text-slate-950 font-extrabold text-sm shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:scale-105 cursor-pointer transition"
      >
        <span className="text-lg">🐉</span>
        <span>{isOpen ? "Close Numi" : "Ask Numi AI"}</span>
      </button>
    </div>
  );
}
