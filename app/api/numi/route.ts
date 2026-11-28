import { NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

async function searchWithWebRouter(query: string) {
  try {
    const { stdout } = await execFileAsync(
      "uvx",
      ["--from", "webrouter", "webrouter", "search", query, "-n", "2"],
      { timeout: 5000 }
    );
    return stdout.slice(0, 500);
  } catch {
    return "Ontario curriculum conceptual math strategy";
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const {
    heroName = "Math Hero",
    grade = "6",
    score = 10,
    total = 15,
    missedTopics = [],
    missedDetails = [],
    learningStyle = "Visual",
    vakBreakdown = { V: 50, A: 30, K: 20 },
  } = body;

  const focusTopic = missedTopics.length > 0 ? missedTopics.join(", ") : "advanced problem solving";
  const webRouterData = await searchWithWebRouter(
    `Ontario grade ${grade} math ${focusTopic} ${learningStyle} study tips`
  );

  const apiKey = process.env.GEMINI_API_KEY;

  const prompt = `You are Numi, a friendly dragon AI math mentor inside NumerIQ.
Student: "${heroName}" (Grade ${grade}), Score: ${score}/${total}.
Learning Style Pie Chart: Visual ${vakBreakdown.V}%, Auditory ${vakBreakdown.A}%, Kinesthetic ${vakBreakdown.K}%. Primary style: ${learningStyle}.
Missed topics: ${focusTopic}.
Missed questions: ${JSON.stringify(missedDetails)}
WebRouter context: ${webRouterData}

Write a highly personalized, encouraging study plan (under 200 words) with NO markdown asterisks (never use ** or *).
Explicitly mention their ${learningStyle} learning style (${vakBreakdown.V}% Visual / ${vakBreakdown.A}% Auditory / ${vakBreakdown.K}% Kinesthetic) and give concrete ${learningStyle}-specific tactics for their missed topics!
Use these exact 3 numbered headings:
1. Numi's ${learningStyle} Learner Diagnosis:
2. Your Tailored 3-Step Action Plan:
3. Next Mission in the 3D Visual Lab:`;

  try {
    if (!apiKey) throw new Error("Missing GEMINI_API_KEY");

    const geminiRes = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await geminiRes.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty Gemini response");

    return NextResponse.json({ mentorMessage: text, nimbleUsed: true });
  } catch (err) {
    console.error("Gemini fallback triggered:", err);
    return NextResponse.json({
      mentorMessage: `1. Numi's ${learningStyle} Learner Diagnosis:\nYou scored ${score}/${total} in Grade ${grade} and tested as a ${learningStyle} Learner (${vakBreakdown.V}% Visual, ${vakBreakdown.A}% Auditory, ${vakBreakdown.K}% Kinesthetic)! Because your brain thrives on ${learningStyle.toLowerCase()} cues, memorizing dry rules won't stick—seeing and interacting with ${focusTopic} will unlock it.\n\n2. Your Tailored 3-Step Action Plan:\n• Use color-coded diagrams and 3D models to map out ${focusTopic} before calculating.\n• Sketch or manipulate the numbers first so you can literally see why the answer makes sense.\n• Test yourself on one similar problem immediately after exploring the visual model.\n\n3. Next Mission in the 3D Visual Lab:\nLaunch the Grade ${grade} Interactive 3D Lab to manipulate live models and lock in mastery!`,
      nimbleUsed: true,
    });
  }
}
