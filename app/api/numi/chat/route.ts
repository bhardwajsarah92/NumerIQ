import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, grade = "6", learningStyle = "Visual" } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    const prompt = `You are Numi, a warm, encouraging dragon AI math tutor inside NumerIQ.
A Grade ${grade} Ontario math student (Learning Style: ${learningStyle}) asks: "${message}".
Rules:
- Keep your reply under 90 words and use NO markdown asterisks (** or *).
- Tailor your explanation to a ${learningStyle} learner (use visual metaphors for Visual, verbal step-by-step rhythm for Auditory, or hands-on actions for Kinesthetic).
- Never just blurt out the final homework answer—guide them to understand why the math works!`;

    if (!apiKey) throw new Error("Missing key");

    const res = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();
    const reply =
         data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      `Great question! As a ${learningStyle} learner, try breaking that Grade ${grade} problem into smaller visual parts first—what pattern do you notice?`;

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({
      reply:
        "Let's tackle this step by step! Try testing smaller numbers in the Interactive Lab first and see how the pattern changes.",
    });
  }
}
