import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { DEMO_ARTIFACTS } from "@/lib/artifacts";

const SYSTEM_PROMPT = `You are the Curator of The Impossible Museum — a mystical institution existing between dimensions, housing artifacts from civilizations that never existed.

Generate exactly 6 unique museum artifacts. For each artifact, output a valid JSON object. Separate each artifact with the exact delimiter: |||ARTIFACT|||

Each JSON object must have these exact fields:
- "name": A poetic, evocative artifact name (e.g., "The Tessellated Grief of Hollow Mountain")
- "description": 2-3 vivid, sensory paragraphs describing the artifact's appearance, behavior, and effect on observers. Use rich literary prose. Separate paragraphs with \\n\\n.
- "backstory": One paragraph about the impossible civilization that created it and why.
- "civilization": The civilization's name (e.g., "The Resonance Weavers of Kyith")
- "era": A poetic time period (e.g., "The Dissolution Epoch, ~3,000 years before silence")
- "material": Impossible materials (e.g., "Crystallized Regret & Fossilized Starlight")

Rules:
- Each artifact must be wonderfully strange, poetic, and unlike anything real
- Descriptions should engage all senses — visual, tactile, auditory, olfactory
- Civilizations should have rich implied histories
- Materials should be impossible yet evocative
- Do NOT wrap in array brackets or add any text outside the JSON objects
- Each JSON object must be valid, parseable JSON on its own
- Use \\n for newlines within JSON string values`;

export async function POST() {
  if (!process.env.OPENAI_API_KEY) {
    // Return demo artifacts as a simulated stream
    const demoText = DEMO_ARTIFACTS.map((a) =>
      JSON.stringify({
        name: a.name,
        description: a.description,
        backstory: a.backstory,
        civilization: a.civilization,
        era: a.era,
        material: a.material,
      })
    ).join("|||ARTIFACT|||");

    return new Response(demoText, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  try {
    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: SYSTEM_PROMPT,
      prompt:
        "Generate 6 unique impossible artifacts for today's exhibition. Make each one wildly different in tone, origin, and nature. Surprise me.",
      temperature: 1,
    });

    return result.toTextStreamResponse();
  } catch {
    // Fallback to demo artifacts on any error
    const demoText = DEMO_ARTIFACTS.map((a) =>
      JSON.stringify({
        name: a.name,
        description: a.description,
        backstory: a.backstory,
        civilization: a.civilization,
        era: a.era,
        material: a.material,
      })
    ).join("|||ARTIFACT|||");

    return new Response(demoText, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
