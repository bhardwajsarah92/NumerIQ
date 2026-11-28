import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

async function searchWithNimble(query: string) {
  const nimbleKey = process.env.NIMBLE_API_KEY;
  if (!nimbleKey) return "";

  try {
    const res = await fetch("https://nimbleway.com", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${nimbleKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        max_results: 2,
      }),
    });
    if (!res.ok) return "";
    const data = await res.json();
    return JSON.stringify(data.result || "").slice(0, 600);
  } catch {
    return "";
  }
}

export async function POST(req: Request) {
  try {
    const {
      heroName,
      grade,
      score,
      total,
      missedTopics,
      missedDetails,
      learningStyle,
      vakBreakdown,
    } = await req.json();

    const focusTopic =
      missedTopics && missedTopics.length > 0 ? missedTopics[0] : "problem solving";

    // Query Nimble WebRouter for real-world math & learning-style context
    const nimbleContext = await searchWithNimble(
      `Ontario grade ${grade} math ${focusTopic} ${learningStyle || "visual"} study strategy real world example`
    );

    const apiKey = process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are Numi, a warm, encouraging dragon AI math mentor inside the sci-fi learning game NumerIQ.
A Grade ${grade} student named "${heroName || "Hero"}" scored ${score} out of ${total} against Glitch.
Their Learning Style Survey Pie Chart results: ${
      vakBreakdown
        ? `Visual: ${vakBreakdown.V}%, Auditory: ${vakBreakdown.A}%, Kinesthetic: ${vakBreakdown.K}% (Primary: ${learningStyle})`
        : learningStyle || "Visual"
    }.
Missed math topics: ${missedTopics && missedTopics.length > 0 ? missedTopics.join(", ") : "None! Perfect score!"}.
Specific missed questions: ${JSON.stringify(missedDetails || [])}
${nimbleContext ? `Live web context from Nimble WebRouter: ${nimbleContext}` : ""}

Write a concise, motivating debrief (under 200 words) with NO markdown asterisks (never use ** or *). Use 3 clear numbered headings:
1. Numi's Battle & Learning Profile:
2. Your ${learningStyle || "Custom"} 3-Step Study Plan:
3. Next Mission in NumerIQ:`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      mentorMessage: response.text,
      nimbleUsed: Boolean(nimbleContext),
    });
  } catch (error) {
    console.error("Numi API Error:", error);
    return NextResponse.json(
      {
        mentorMessage:
          "1. Numi's Battle & Learning Profile:\nGreat work facing Glitch! Understanding how your brain absorbs patterns is your biggest advantage.\n\n2. Your Custom 3-Step Study Plan:\n• Turn tricky equations into visual diagrams or step-by-step models.\n• Explain each step out loud to lock in why the math works.\n• Practice hands-on inside the Visual Lab before re-challenging Glitch.\n\n3. Next Mission in NumerIQ:\nJump into the Grade Visual Lab to strengthen your weak topics!",
        nimbleUsed: false,
      },
      { status: 200 }
    );
  }
}

