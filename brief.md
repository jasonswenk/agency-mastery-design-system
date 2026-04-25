# Agency Mastery Design System

## Goal
Codify the Agency Mastery visual and verbal system so every web, slide, and graphic deliverable looks and reads like it came from the same operator. Anchored to the brand brief at /brand/brand-brief.md and to Jason's workshop visual DNA stored in memory.

## Audience
Anyone (Jason, designers, members, contractors, Claude Design) producing a deliverable for the Agency Mastery brand. Operator-level standard, not a beginner reference.

## Message Stage (Six-Step Sequence)
N/A. The system is foundational, it serves every stage equally.

## Deliverables
1. Token files: tokens.json, tokens.css, tailwind.config.js
2. Markdown documentation: README.md, docs.md, voice.md
3. Live HTML style guide: index.html, browseable on localhost

## Two Visual Modes
The system holds two modes to match how Jason actually works:

- Default mode (Web). Bone background, Summit Black ink, Signal Teal as the single accent. Raleway for display, Poppins for body. This is the swenk.com / Agency Mastery web aesthetic.
- Statement mode (Workshop). Summit Black background, condensed caps headlines, monospace body, Signal Orange for brand, Tension Red for problem, Resolution Emerald for fix. Used for hero sections, decks, and high-stakes proof moments.

Both modes share the same tokens. Mode is a choice, not a fork.

## Constraints
- No em dashes anywhere
- One accent per layout. Signal Teal is the default, Signal Orange is reserved for urgency
- Lucide icons only, no emojis
- Mobile-first, breakpoints at 375, 768, 1024, 1440
- prefers-reduced-motion respected
- Animate transform and opacity only
- Content width capped at 1280

## Success Criteria
- Brand checklist passes
- Tokens map cleanly to Tailwind, CSS variables, and a JSON export Claude Design can ingest
- Live style guide renders correctly at 375, 768, 1024, 1440
- Every component has hover, focus-visible, and active states
- Documentation is dense enough that a new collaborator can ship on-brand without asking Jason
