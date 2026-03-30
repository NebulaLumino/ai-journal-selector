import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const { contribution, audience, novelty, speed } = await req.json();

  if (!contribution || contribution.trim().length < 10) {
    return NextResponse.json({ error: "Please describe your paper's contribution." }, { status: 400 });
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  const systemPrompt = `You are an expert academic publishing consultant. Given a paper's contribution and target audience, recommend the most suitable journals ranked by fit, impact factor, and acceptance odds.

Follow this format:

# Journal Selection Recommendations

## Paper Profile
[Interpretation of the contribution, novelty level, and target audience]

## Top Recommendations (Ranked by Fit)

### Tier 1 — Best Match
**Journal**: [Full name]
**Publisher**: [Publisher]
**Estimated Impact Factor**: [Approximate IF range]
**Fit Score**: [1-10 with rationale]
**Why This Journal**: [Specific alignment with paper's contribution]
**Strengths of Submission**: [What makes this paper competitive here]
**Considerations**: [Any weaknesses or concerns]
**Acceptance Odds**: [High/Medium/Low with explanation]
**Typical Turnaround**: [Weeks to first decision]

### Tier 2 — Strong Alternatives
[2-3 journals in same tier]

### Tier 3 — If Tier 1/2 Don't Work
[1-2 options with lower impact or broader scope]

## Submission Strategy
[Recommended strategy: submit to Tier 1 first, or consider preprints, or simultaneous submissions?]

## Open Access Considerations
[Options if OA is required or preferred. APC estimates if known]

## Pre-Submission Checklist
- [ ] Format manuscript to target journal's author guidelines
- [ ] Check journal's scope statement for alignment
- [ ] Review recent articles in the journal for scope/style fit
- [ ] Prepare cover letter tailored to journal's mission
- [ ] Consider reviewer suggestions (check editors' areas)

## Alternative: Conference First?
[If applicable: suggest whether to consider conference papers leading to journal submissions]

Be specific about journal names, impact factor ranges, and fit rationale.`;
  const userPrompt = `Paper Contribution: ${contribution}
Target Audience: ${audience || "Academic specialists in the field"}
Novelty Level: ${novelty || "Moderate (incremental contribution)"}
Speed Preference: ${speed || "Standard review (no urgent deadline)"}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
