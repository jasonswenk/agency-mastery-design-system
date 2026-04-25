# Agency Mastery Design System

The visual and verbal operating system for everything Agency Mastery ships. Anchors to the brand brief at `/Designer/brand/brand-brief.md` and Jason's workshop visual DNA. Built so a deliverable produced in Claude Design, in raw HTML, in a deck, or in a graphic all read like they came from the same operator.

## What is in here

```
design-system/
├── brief.md             Project scope and constraints
├── README.md            This file
├── docs.md              Full system documentation, scannable
├── voice.md             Voice and copy rules, pulled from brand brief
├── tokens/
│   ├── tokens.json      Source of truth, W3C-style design tokens
│   ├── tokens.css       CSS custom properties, two modes
│   └── tailwind.config.js  Tailwind theme extension
└── index.html           Live, browseable style guide
```

## How to use it

### In Claude Design
Point Claude Design at `tokens/tokens.json` for the palette, type, spacing, radii, shadows, and motion. Hand it `voice.md` for copy rules. Hand it `docs.md` for component patterns and anti-patterns.

If Claude Design asks you to upload font files, upload these six from `tokens/fonts/`:

```
Raleway-VariableFont_wght.ttf      (covers all weights of Raleway)
Poppins-Regular.ttf                (weight 400)
Poppins-Medium.ttf                 (weight 500)
Poppins-SemiBold.ttf               (weight 600)
Poppins-Bold.ttf                   (weight 700)
JetBrainsMono-VariableFont_wght.ttf (covers all weights of JetBrains Mono)
```

If Claude Design accepts a Google Fonts URL or CSS import instead, use:

```
https://fonts.googleapis.com/css2?family=Raleway:wght@600;700&family=Poppins:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap
```

```css
@import url('https://fonts.googleapis.com/css2?family=Raleway:wght@600;700&family=Poppins:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
```

All three fonts are SIL Open Font License. License texts live in `tokens/fonts/licenses/`.

### In raw HTML or a static page
Link `tokens/tokens.css` in your `<head>`, set `data-mode="default"` or `data-mode="statement"` on `<body>`, and use the variables. Example: `color: var(--text); background: var(--bg);`.

`tokens.css` already imports Raleway, Poppins, and JetBrains Mono via Google Fonts. If you would rather load fonts with explicit `<link>` tags in the HTML head, copy the snippet from `tokens/fonts.html`.

### In a Tailwind project
Drop `tokens/tailwind.config.js` in the project root, or copy the `theme.extend` block into an existing config. Class names like `bg-summit text-bone border-fog text-orange-400` are now wired to the brand.

### As a learning tool
Open `index.html` on localhost. Every token, every component, every state is rendered in context. Toggle between default and statement mode to see how the same system shifts between web and workshop aesthetics.

## Two modes, one system

Default mode is the web aesthetic. Bone background, Summit Black ink, Signal Teal as the single accent. Used for landing pages, the homepage, application pages, anywhere a visitor is in reading mode.

Statement mode is the workshop aesthetic. Summit Black background, condensed display headlines, monospace pull-quotes, Signal Orange for brand emphasis, Tension Red for problem, Resolution Emerald for fix. Used for hero statements, slide decks, proof moments, and anywhere the message needs to land like a punch.

Both modes share the same color, type, spacing, and motion primitives. The mode is a switch, not a fork.

## The hard rules

- No em dashes anywhere. Use commas, periods, colons, parentheses.
- One accent per layout. Signal Teal in default mode. Amber in statement mode.
- Signal Orange in default mode is reserved for urgency only. Application deadlines, limited spots. Never decorative.
- Lucide icons only, 1.5px stroke. No emojis as icons.
- Mobile-first. Verify at 375, 768, 1024, 1440.
- Animate `transform` and `opacity` only. Never `transition-all`.
- Every clickable element gets hover, focus-visible, active states, plus `cursor-pointer`.
- Respect `prefers-reduced-motion`.

## Updating the system

The brand brief at `/Designer/brand/brand-brief.md` is the source of truth. If a token here contradicts the brief, fix the token. If the brief itself is wrong, update the brief first, then propagate changes through `tokens.json`, `tokens.css`, `tailwind.config.js`, and `index.html`.

When a new component pattern appears three times in real projects, lift it into this system. Do not let project-level inventions stay project-level forever.

## Versioning

Current version: 1.0.0 (2026-04-25).

Bump rules:
- Patch (1.0.x): clarification, doc fix, new component variant
- Minor (1.x.0): new tokens, new components, new patterns. No breaking changes
- Major (x.0.0): a token rename, a removed component, a palette swap

Log changes at the bottom of `docs.md` under Changelog.
