# The Impossible Museum - Product Requirements Document

## Vision
A surreal, AI-powered museum where every visit generates unique artifacts from civilizations that never existed. Visitors explore dimly-lit gallery rooms, discover streaming descriptions of impossible objects, and curate personal collections of the bizarre and beautiful.

## Visual Identity
Dark wood paneling with brass accents. Rich serif typography (Playfair Display / Cormorant Garamond). Candlelit ambient lighting with warm glows against deep shadows. Aged parchment textures. Color palette: deep walnut (#2C1810), brass gold (#C4975A), parchment cream (#F5E6D0), candlelight amber (#E8A849), shadow black (#0D0907). NOT generic/corporate AI aesthetic.

## Screens
1. **Entrance Hall** (`/`) - Animated museum entrance with flickering candlelight. "Enter the Museum" button triggers artifact generation.
2. **Gallery Room** (`/gallery`) - Museum room layout displaying generated artifacts as framed exhibits. Each artifact card shows name and partial description.
3. **Artifact Detail** (`/artifact/[id]`) - Full artifact view with streaming name, vivid description, and backstory from an impossible civilization. "Acquire" button saves to collection.
4. **Personal Collection** (`/collection`) - User's acquired artifacts displayed in a private cabinet of curiosities. Stored in localStorage.
5. **Shared Artifact** (`/shared?artifact=...`) - Shareable view of a specific artifact via URL-encoded params.

## Data Model
```
Artifact {
  id: string (nanoid)
  name: string
  description: string (vivid, 2-3 paragraphs)
  backstory: string (civilization origin story)
  civilization: string
  era: string
  material: string
  acquiredAt?: timestamp
}
```

## Technical Stack
- Next.js 15 App Router + TypeScript + Tailwind CSS
- Vercel AI SDK for streaming artifact generation
- localStorage for personal collection persistence
- URL search params for artifact sharing

## Acceptance Criteria
- [ ] Each museum visit generates 6 unique artifacts via AI streaming
- [ ] Artifacts stream in real-time with visible text generation
- [ ] Gallery displays artifacts in a museum-room grid layout
- [ ] Users can acquire artifacts to a persistent localStorage collection
- [ ] Artifacts are shareable via URL with encoded data
- [ ] Ambient museum soundscape plays (toggleable)
- [ ] UI is distinctive with dark wood/brass/parchment aesthetic
- [ ] Fully responsive on mobile and desktop
- [ ] Deployed live on Vercel
