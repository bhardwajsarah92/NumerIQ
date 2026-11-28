import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    const { heroName, grade, score, total, missedTopics, missedDetails } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are Numi, a warm, encouraging AI math mentor inside the sci-fi learning game NumerIQ.
A Grade ${grade} student named "${heroName || "Hero"}" just battled the villain "Glitch" and scored ${score} out of ${total}.
Topics they missed: ${missedTopics.length > 0 ? missedTopics.join(", ") : "None! Perfect score!"}.
Specific questions missed: ${JSON.stringify(missedDetails)}

Write a concise, motivating debrief (under 180 words) structured in 3 short sections:
1. **Numi's Battle Assessment:** Praise their effort and explain the big-picture concept behind their mistakes (emphasize true understanding over memorizing formulas).
2. **Your 3-Step Study Plan:** Three actionable, bite-sized study tips tailored specifically to their weak topics.
3. **Next Mission in NumerIQ:** Recommend practicing inside the Grade ${grade} Interactive Visual Lab on NumerIQ.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      mentorMessage: response.text,
    });
  } catch (error) {
    console.error("Numi API Error:", error);
    return NextResponse.json(
      {
        mentorMessage:
          "**1. Numi's Battle Assessment:** Great effort facing Glitch! Focus on understanding *why* numbers behave the way they do rather than memorizing steps.\n\n**2. Your 3-Step Study Plan:**\n• Break word problems into smaller visual pieces.\n• Double-check place values and signs before locking in an answer.\n• Test your intuition by estimating the answer first.\n\n**3. Next Mission in NumerIQ:** Jump into the Interactive Visual Lab to stabilize the corrupted realm!",
      },
      { status: 200 }
    );
  }
}
