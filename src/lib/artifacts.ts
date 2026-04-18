export interface Artifact {
  id: string;
  name: string;
  description: string;
  backstory: string;
  civilization: string;
  era: string;
  material: string;
  acquiredAt?: number;
}

export function parseArtifactsFromStream(
  text: string,
  idMap: Map<number, string>
): Artifact[] {
  const parts = text.split("|||ARTIFACT|||");
  const artifacts: Artifact[] = [];

  parts.forEach((part, index) => {
    const trimmed = part.trim();
    if (!trimmed) return;
    try {
      const obj = JSON.parse(trimmed);
      if (!obj.name) return;

      let id = idMap.get(index);
      if (!id) {
        id = "art-" + Math.random().toString(36).substring(2, 10);
        idMap.set(index, id);
      }

      artifacts.push({
        id,
        name: obj.name,
        description: obj.description || "",
        backstory: obj.backstory || "",
        civilization: obj.civilization || "Unknown",
        era: obj.era || "Unknown Era",
        material: obj.material || "Unknown Material",
      });
    } catch {
      // Incomplete JSON chunk — still streaming
    }
  });

  return artifacts;
}

export const DEMO_ARTIFACTS: Artifact[] = [
  {
    id: "demo-chronoscope",
    name: "The Chronoscope of Vethara",
    description:
      "A crystalline lens the size of a human palm, ground from a mineral that exists only in theoretical geology. When held to the eye, it reveals not the past nor the future, but events from a timeline that branched differently from ours — cities built on clouds of frozen mercury, wars fought with instruments of devastating harmony, lovers reunited across chasms of probability.\n\nThe lens itself seems to breathe. Its surface fogs and clears in rhythms that match no known atmospheric pattern, and those who peer through it for too long report a profound sense of homesickness for a place they have never been.",
    backstory:
      "Crafted by the Optic Monks of Vethara, a civilization that arose in a parallel geological stratum where silicon became conscious. The monks believed that all possible timelines existed simultaneously, separated only by the thickness of a thought. They ground these lenses from crystals that grew at the intersection points of diverging realities, polishing them with tears shed for futures that would never come to pass.",
    civilization: "The Optic Monks of Vethara",
    era: "The Convergence Period, ~4,200 years before non-existence",
    material: "Probability Quartz & Temporal Residue",
  },
  {
    id: "demo-codex",
    name: "The Whispering Codex of Marn'thul",
    description:
      "A leather-bound volume whose pages are made from pressed silence — the actual physical substance that the Marn'thul extracted from the spaces between words. The text shifts and rearranges based on who holds the book, rewriting itself to address the reader's deepest unspoken questions. No two people have ever reported reading the same passage.\n\nThe binding emits a faint susurrus, like distant conversation heard through cathedral walls. Scholars who have studied it claim the book contains exactly one fewer page each time it is opened, though it never seems to grow thinner.",
    backstory:
      "The scribes of Marn'thul wrote exclusively in a language that predated sound itself — a grammar of intentions and unfinished gestures. Their greatest work, this codex, was said to contain the autobiography of language itself, from its first terrified utterance in the void to its eventual peaceful dissolution into pure meaning. The civilization vanished when they finally read the last chapter aloud.",
    civilization: "The Silent Scribes of Marn'thul",
    era: "The Lexical Epoch, duration unmeasurable",
    material: "Pressed Silence & Intention-Tanned Hide",
  },
  {
    id: "demo-cartography",
    name: "The Luminous Cartography of Beneath",
    description:
      "An enormous map, seven feet across, painted on a membrane of bioluminescent tissue that still pulses with a faint blue-green light. It charts territories that exist beneath the fabric of observable reality — vast inverted mountain ranges that hang from the underside of physics, rivers of dissolved mathematics, forests of crystallized sound.\n\nThe map updates itself. New territories appear at its edges in real-time, drawn by invisible hands in pigments that smell of ozone and ancient rain. Cartographers who have attempted to copy it find their reproductions blank by morning.",
    backstory:
      "Created by the Depth Cartographers of Pelúcid, a civilization that existed entirely underground — not beneath earth, but beneath the concept of 'beneath' itself. They mapped the structural anatomy of reality from its underside, discovering that what we experience as physics is merely the visible crust of something incomprehensibly vast. The map was their final gift to the surface world before they descended past the last measurable layer.",
    civilization: "The Depth Cartographers of Pelúcid",
    era: "The Submersion Age, approximately 12 layers deep",
    material: "Bioluminescent Membrane & Sub-Reality Pigments",
  },
  {
    id: "demo-bell",
    name: "The Severed Bell of Aethon",
    description:
      "A bronze bell, cracked precisely in half along a fracture line that follows no metallurgical logic — it spirals, branches, and at one point briefly becomes a mathematical equation etched into the metal itself. When struck, the bell does not ring outward. Instead, it rings inward, pulling sound from the surrounding environment into itself. Conversations halt. Bird songs vanish. Even the subtle hum of one's own bloodstream goes momentarily silent.\n\nThe silence it creates is not empty. Those who have experienced it describe hearing, in the perfect absence of sound, a single clear note that seems to originate from inside their own bones.",
    backstory:
      "Forged in the anti-foundries of Aethon, where artisans worked not with heat but with absolute cold — temperatures so low that metal became philosophical rather than physical. The bell was created to mark the Hour of Inversion, a daily ritual where the Aethoni would listen to the space between sounds, believing that silence was the native language of the universe and all noise merely a translation error.",
    civilization: "The Cold Forgers of Aethon",
    era: "The Inverse Resonance, measured in silences",
    material: "Philosophical Bronze & Condensed Quiet",
  },
  {
    id: "demo-dream",
    name: "The Fossilized Dream of the Last Architect",
    description:
      "What appears to be an irregular stone, roughly the size of a grapefruit, with an interior that glows with a warm amber light visible through translucent veins in its surface. It is not a stone. It is a dream — an actual dream, dreamt by the final surviving member of a civilization that could solidify thought into physical matter — which has hardened over millennia into something approaching geological permanence.\n\nHolding it produces vivid architectural visions: impossible buildings with rooms that exist in multiple locations simultaneously, staircases that climb into colors rather than floors, windows that look out onto the dreamer's own childhood.",
    backstory:
      "The Oneiric Architects of Somnium built their entire civilization from solidified dreams. Their cities were gorgeous and unstable, shifting with the collective unconscious of their inhabitants. When only one architect remained, she dreamed the most ambitious structure ever attempted — a building that would house every dream ever dreamt. The effort fossilized her final dream into this stone, and she was found the next morning, smiling, with empty eyes that reflected architectures no one else could see.",
    civilization: "The Oneiric Architects of Somnium",
    era: "The Last Dreaming, final cycle",
    material: "Fossilized Oneiric Matter & Solidified Intention",
  },
  {
    id: "demo-paradox",
    name: "The Paradox Engine of Nil",
    description:
      "A mechanism of interlocking gears, springs, and components made from materials that should not be able to coexist. Some parts are forged from frozen lightning, others carved from the bones of mathematical proofs that were later disproven. The engine runs perpetually, powered by its own impossibility — each gear turning because the gear before it cannot turn, creating a cascade of logical contradictions that generates actual mechanical force.\n\nIt hums at a frequency that makes nearby objects question their own solidity. Papers curl. Glass softens. Certainties become negotiable. A small placard on its base reads, in a language that translates itself: 'I am the engine that cannot run. I have been running since before I was built.'",
    backstory:
      "Engineered by the Paradox Smiths of Nil, who discovered that logical contradictions, when properly contained, generate more energy than any physical fuel. Their civilization ran entirely on paradox power — cities lit by the glow of impossible statements, vehicles propelled by self-refuting equations. They disappeared not through destruction but through a final, civilization-wide paradox: they proved, conclusively, that they had never existed.",
    civilization: "The Paradox Smiths of Nil",
    era: "The Contradiction Age (simultaneously before and after all other eras)",
    material: "Frozen Lightning, Disproven Theorem-Bone & Recursive Brass",
  },
];
