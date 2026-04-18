# The Impossible Museum - Implementation Plan

## File Structure
```
impossible-museum/
├── public/
│   └── sounds/
│       └── (ambient sound generated as base64 in code)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: fonts, global styles, sound provider
│   │   ├── page.tsx            # Entrance Hall
│   │   ├── globals.css         # Tailwind + custom museum styles
│   │   ├── gallery/
│   │   │   └── page.tsx        # Gallery Room with artifact grid
│   │   ├── artifact/
│   │   │   └── [id]/
│   │   │       └── page.tsx    # Artifact detail with streaming
│   │   ├── collection/
│   │   │   └── page.tsx        # Personal collection cabinet
│   │   ├── shared/
│   │   │   └── page.tsx        # Shared artifact view
│   │   └── api/
│   │       └── generate/
│   │           └── route.ts    # AI artifact generation endpoint
│   ├── components/
│   │   ├── ArtifactCard.tsx    # Museum-framed artifact card
│   │   ├── ArtifactDetail.tsx  # Full artifact display with streaming
│   │   ├── MuseumFrame.tsx     # Ornate frame wrapper component
│   │   ├── CandleFlicker.tsx   # Animated candle/ambient light effect
│   │   ├── SoundToggle.tsx     # Ambient sound control
│   │   ├── MuseumNav.tsx       # Navigation between rooms
│   │   └── StreamingText.tsx   # Text that appears character by character
│   ├── lib/
│   │   ├── artifacts.ts        # Artifact type definitions + helpers
│   │   ├── collection.ts       # localStorage collection management
│   │   ├── sharing.ts          # URL encode/decode for sharing
│   │   └── sound.ts            # Web Audio API ambient soundscape
│   └── hooks/
│       └── useCollection.ts    # React hook for collection state
├── PRD.md
├── PLAN.md
├── tailwind.config.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Component Breakdown

### Pages
1. **Entrance Hall** (`page.tsx`) - Dramatic entrance with animated title, flickering candles, "Enter the Museum" CTA that navigates to `/gallery` and triggers generation
2. **Gallery Room** (`gallery/page.tsx`) - 2x3 grid of artifact cards in ornate frames. Each card clickable. "Generate New Exhibition" button
3. **Artifact Detail** (`artifact/[id]/page.tsx`) - Full-screen artifact with streaming text, ornate border, acquire/share buttons
4. **Collection** (`collection/page.tsx`) - Cabinet of curiosities layout showing acquired artifacts
5. **Shared View** (`shared/page.tsx`) - Read-only artifact view decoded from URL params

### API Route
- `api/generate/route.ts` - Uses Vercel AI SDK `streamText` to generate 6 artifacts. System prompt defines the impossible museum curator persona. Returns streamed JSON artifacts.

### Key Libraries
- `ai` (Vercel AI SDK) - streaming text generation
- `nanoid` - artifact ID generation
- `next/font` - Playfair Display + Cormorant Garamond

## Build Order
1. Scaffold Next.js + install dependencies
2. Set up globals.css with museum theme + tailwind config
3. Build layout.tsx with fonts and navigation
4. Build Entrance Hall page
5. Build API route for artifact generation
6. Build Gallery page with artifact cards
7. Build Artifact Detail page with streaming
8. Build Collection page
9. Build Sharing functionality
10. Add ambient soundscape
11. Polish animations and responsive design
