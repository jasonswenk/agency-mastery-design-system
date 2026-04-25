# Agency Mastery Design System Documentation

## 1. Foundation

### Principles

1. **Structure over decoration.** Hierarchy comes from size, weight, and whitespace, not from color or ornament.
2. **One accent per layout.** Signal Teal owns the default mode. Amber owns the statement mode. Mixing them is a tell.
3. **Operator standard.** Every choice is calibrated for a $750K to $15M agency founder. Never beginner. Never hype.
4. **Tension then resolution.** Statement mode reads as a sequence: black ground, problem named, payoff delivered. Color does the storytelling.
5. **Restraint reads as confidence.** Generous whitespace, short lines, one idea per surface, no decorative gradients.

### Anti-patterns

- Default Tailwind blue or indigo as primary
- Purple-to-pink "AI" gradients
- Flat `shadow-md` on white
- `transition-all` on anything
- Emojis used as icons
- Same font for headings and body
- More than three accents on one layout
- Random font sizes that do not exist in the type scale

## 2. Brand Mark

The Agency Mastery brand mark is a stylized mountain silhouette enclosing the letters "JS." It exists in two formats and two color treatments.

### Formats

| Format | Use |
|---|---|
| Lockup | Mark plus the AGENCY MASTERY wordmark beneath. Default for headers, marketing pages, decks, social cards, anywhere there is room. |
| Mark only | Mountain plus JS, no wordmark. Use in tight spaces: favicons, app icons, social avatars, watermarks on hero panels, recurring footer marks at small size. |

### Color treatments

| File | Use |
|---|---|
| `Logos/agency-mastery-light-bg.png` | Lockup, dark ink, on Bone or any light surface |
| `Logos/agency-mastery-dark-bg.png` | Lockup, light ink, on Summit Black, Deep Slate, or photography |
| `Logos/jason-swenk-light-bg.png` | Mark only, dark ink, on light surfaces |
| `Logos/jason-swenk-dark-bg.png` | Mark only, light ink, on dark surfaces |

The mark is black or white only. Do not recolor in teal, orange, or any other accent.

### Clear space

Reserve clear space around the mark equal to the height of the AGENCY MASTERY wordmark. No content, divider, or edge of frame inside that boundary. For the mark-only version, reserve clear space equal to one-half of the mark height on every side.

### Minimum size

- Lockup: 32px tall on screen, 0.4 inch on print
- Mark only: 20px tall on screen, 0.25 inch on print

Below 32px the wordmark loses legibility. Switch to the mark only at smaller sizes.

### Don'ts

- Do not recolor the mark. Black or white only.
- Do not tilt, skew, stretch, or rotate.
- Do not place on a busy photograph without a solid color overlay underneath.
- Do not add drop shadow, glow, gradient, outline, or any decorative effect.
- Do not use the dark-bg version on a light background, or vice versa.
- Do not pair the mark with another logo without clear visual separation.

### Statement-mode watermark

In statement mode (Summit Black ground), the mark commonly appears bottom-right at 70 percent opacity, mark-only version, at h-10 to h-12 size. This matches Jason's workshop deck convention.

## 3. Color

### Primitives

| Token | Hex | Name | Use |
|---|---|---|---|
| `ink-50` | `#FAFAF7` | Bone | Default mode body background |
| `ink-100` | `#F1F2F0` | Mist | Subtle elevation, alternating sections |
| `ink-200` | `#E5E7EB` | Fog | Borders, muted surfaces |
| `ink-500` | `#6B7280` | Ops Gray | Secondary text |
| `ink-900` | `#151A21` | Deep Slate | Elevated dark surfaces |
| `ink-950` | `#0E1116` | Summit Black | Primary dark surface, headings |
| `teal-500` | `#0FB8C1` | Signal Teal | Default mode accent, CTAs, emphasis |
| `orange-400` | `#FF7A1A` | Signal Orange | Default mode urgency, statement mode brand |
| `blue-500` | `#0B2E4F` | Deep Blue | Secondary dark surface for executive and premium authority moments |
| `tension-500` | `#EF4444` | Tension Red | Statement mode only, names the problem |
| `resolution-500` | `#10B981` | Resolution Emerald | Statement mode only, names the fix |

### Semantic, default mode

```
bg            ink-50         Bone, body
bg-elevated   white          Cards on bone
bg-muted      ink-100        Alternating sections
border        ink-200        Standard divider
text          ink-950        Primary copy
text-muted    ink-500        Secondary copy
accent        teal-500       Single accent
urgent        orange-400     Reserved, urgency only
focus-ring    teal-500       Visible focus
```

### Semantic, statement mode

```
bg            ink-950        Summit Black
bg-elevated   ink-900        Deep Slate cards
bg-muted      ink-800        Subtle layer
border        ink-800        Quiet divider on dark
text          ink-50         Bone
text-muted    ink-300        Cool gray copy
accent        orange-400     Brand color in statement mode
tension       tension-500    Problem moments only
resolution    resolution-500 Resolution moments only
focus-ring    orange-400     Visible focus on dark
```

### Color rules

- Default mode pages may use Signal Teal as the only accent. Signal Orange appears only when communicating urgency.
- Statement mode pages may use up to three accents in a single layout: orange (brand), tension red (problem), resolution emerald (fix). Never mix more than one statement-mode accent into a default-mode page.
- Never use teal in statement mode. Never use orange as decorative color in default mode.
- Deep Blue is a secondary dark surface, not an accent. Use as a full-section background for authority and executive moments (board-level pages, premium offer pages, exit-stage content). Pair with white or Bone text. Never mix Deep Blue with Summit Black on the same page unless they are visually clearly separate sections.
- Contrast targets: body text 4.5:1 minimum, large display 3:1 minimum.

## 4. Typography

### Families

- **Display: Raleway 600, 700.** Headings, hero copy, section titles.
- **Body: Poppins 400, 500, 600.** Long-form copy, lists, UI labels.
- **Mono: JetBrains Mono.** Reserved for statement mode pull-quotes and operator-style code-like emphasis.

Pair rule: never use the same family for headlines and body. Do not introduce a third family beyond mono.

### Loading

All three families are SIL Open Font License (Google Fonts). Loading is required, otherwise the browser substitutes system fonts and the type ladder breaks visually. Two paths.

**CDN, default for the open web:**

| Method | What to use |
|---|---|
| Consuming `tokens.css` directly | Already wired. The file imports the fonts via Google Fonts. |
| HTML `<link>` tags | Copy `tokens/fonts.html` into your page `<head>`. |
| Tools asking for a single URL | `https://fonts.googleapis.com/css2?family=Raleway:wght@600;700&family=Poppins:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap` |

**Self-hosted, for tools that block external fonts (Claude Design, intranet apps, offline builds):**

Upload these six TTF files from `tokens/fonts/`:

| File | Use |
|---|---|
| `Raleway-VariableFont_wght.ttf` | Variable axis, covers all Raleway weights including 600 and 700 |
| `Poppins-Regular.ttf` | Weight 400 |
| `Poppins-Medium.ttf` | Weight 500 |
| `Poppins-SemiBold.ttf` | Weight 600 |
| `Poppins-Bold.ttf` | Weight 700 |
| `JetBrainsMono-VariableFont_wght.ttf` | Variable axis, covers all JetBrains Mono weights |

The `@font-face` rules are pre-written in `tokens/fonts.css`. To switch tokens.css from CDN to self-hosted, comment out the Google Fonts `@import` and uncomment the local one. License texts live in `tokens/fonts/licenses/`.

### Scale

| Role | Family | Size | Weight | Tracking | Line-height |
|---|---|---|---|---|---|
| display-xl | display | 72px | 700 | -0.02em | 1.05 |
| display-lg | display | 60px | 700 | -0.02em | 1.05 |
| display-md | display | 48px | 700 | -0.02em | 1.1 |
| headline | display | 36px | 600 | -0.02em | 1.2 |
| subhead | display | 24px | 600 | 0 | 1.3 |
| lead | body | 20px | 400 | 0 | 1.6 |
| body | body | 16px | 400 | 0 | 1.6 |
| small | body | 14px | 400 | 0 | 1.6 |
| label | body | 12px | 500 | 0.15em | 1.4 (UPPERCASE) |
| mono-quote | mono | 16px | 400 | 0 | 1.6 |

### Typography rules

- Max body line length 68 characters.
- All-caps allowed only on `label` role. Never set a headline in all-caps in default mode.
- In statement mode, condensed all-caps headlines are the signature. Use display weight 700, tight tracking, line-height 1.0 to 1.05.
- Never set body smaller than 14px on the web. 16px is the floor for long-form.
- Italics for emphasis are fine in body. Never italicize a display headline.

## 5. Spacing and Layout

### Scale (4px base)

`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192`

Use the scale. Random spacing values like 23px or 75px are a smell.

### Section rhythm

| Token | Size | Use |
|---|---|---|
| section-sm | 80px | Compact sections, secondary content |
| section-md | 120px | Default section padding |
| section-lg | 160px | Hero, major divisions, statement moments |

### Container

| Token | Width | Use |
|---|---|---|
| container-max | 1280px | Page max width |
| container-readable | 720px | Long-form copy, articles |
| container-narrow | 560px | Forms, single CTA blocks |
| measure | 68ch | Body text max line length |

### Grid

12 columns, 1.5rem (24px) gutter. Mobile-first.

### Breakpoints

`375 (sm), 768 (md), 1024 (lg), 1280 (xl), 1440 (2xl)`

Test every layout at all five.

## 6. Radius

| Token | Size | Use |
|---|---|---|
| radius-none | 0 | Statement-mode rectangles, pull-quote bars |
| radius-sm | 4px | Inputs, micro chips |
| radius-md | 8px | Cards, buttons (rectangular) |
| radius-lg | 12px | Larger cards, modals |
| radius-xl | 16px | Hero panels |
| radius-2xl | 24px | Marketing surfaces, framework cards |
| radius-pill | 9999px | Pill buttons, tag pills |

Default button radius is `pill` for primary CTAs, `md` for secondary actions.

## 7. Elevation

Layered, color-tinted shadows with low opacity. Never flat black `shadow-md`.

| Token | Use |
|---|---|
| e0 | None, ground level |
| e1 | Subtle, default card |
| e2 | Hover state, raised card |
| e3 | Floating element, sticky nav |
| e4 | Modal, popover |
| ring-focus | 3px translucent focus ring |

In default mode shadows are tinted with Signal Teal. In statement mode shadows are deeper black.

## 8. Motion

### Duration

| Token | Time | Use |
|---|---|---|
| dur-fast | 150ms | Micro, hover state, focus transition |
| dur-base | 200ms | Default UI transition |
| dur-slow | 300ms | Modal open, deliberate reveal |

### Easing

| Token | Curve | Use |
|---|---|---|
| ease-out | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, default for UI feedback |
| ease-in | `cubic-bezier(0.7, 0, 0.84, 0)` | Exits, dismissals |
| ease-in-out | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric transitions |

### Motion rules

- Animate `transform` and `opacity` only.
- Never `transition-all`.
- Respect `prefers-reduced-motion`. The token CSS already disables all motion when the user opts out.
- No auto-playing carousels, no bouncing CTAs, no parallax background images.

## 9. Iconography

- Library: Lucide. One family, every project.
- Stroke: 1.5px.
- Sizes: 16, 20, 24, 32 px.
- No emojis. No decorative illustrations standing in for icons.

## 10. Components

Every component below renders live in `index.html`. Treat that file as the canonical reference. This section names the variants and rules.

### Buttons

Variants: `primary`, `secondary`, `ghost`, `urgent`.

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| primary | accent | white (default) / ink-950 (statement) | none | Single primary CTA per section |
| secondary | transparent | text | text | Supporting action |
| ghost | transparent | accent | none | Tertiary, links that want to feel like buttons |
| urgent | orange-400 | ink-950 | none | Urgency only, default mode |

States required on every variant: default, hover, focus-visible, active, disabled, loading.

### Inputs

`text`, `textarea`, `select`, `checkbox`, `radio`. Each input pairs with a label above and a helper or error below. Error state is text only, not red border alone, never red-only.

### Cards

`surface` (flat), `elevated` (e1 to e2 on hover), `accent` (teal left bar in default mode, orange left bar in statement mode).

### Section header

A small `label` (uppercase, tracked) above a `headline`. Optional `lead` paragraph beneath. Caps the rest of the section's hierarchy.

### Stat block

Big number (display-md or display-lg), short caption (small uppercase label), optional supporting line. Used in proof rails and credibility bars.

### Quote / testimonial

Mono pull-quote in statement mode. Body italic in default mode. Always attributed: name, role, and the operator-level signal (agency size, exit, milestone).

### Nav header

Logo left, three to five primary links center or right, one primary CTA right. Sticky on scroll, with elevation jumping from e0 to e3 on scroll.

### CTA block

Single headline, one supporting sentence, one primary CTA, one secondary link. Centered, narrow container, generous vertical padding (`section-md`).

### Footer

Logo, three columns of links, contact line, copyright. Muted, dense, never the show.

## 11. Patterns

### Hero, default mode

Container max 1280, padding `section-lg` top, `section-md` bottom. Optional `label` on top, `headline` (display-md or display-lg), `lead` paragraph capped at `measure`, primary CTA pill, secondary text link. No background image is the strong default.

### Hero, statement mode

Black ground, condensed all-caps `display-xl`. Optional `tension` line first ("AI is no longer a competitive advantage."), then `resolution` line second ("It's a requirement."). Below: `mono-quote` aside line in italic body. CTA appears in orange.

### Three-column framework

Three cards in a row, each anchored by a single accent (orange, tension red, resolution emerald) on a left vertical bar. Statement mode only. Each column has a `label`, a `subhead`, three to five short bullets in `body`.

### Proof rail

Logos or numeric stats laid out edge to edge with the `container-max` width. Mono labels under each item. Restrained, never busy.

### Section rhythm

Alternate ground colors `ink-50` and `ink-100` between adjacent sections. Both use the same `text` color. Avoid alternating ground and statement-mode panels in the same page unless the statement panel is a single hero or a single closing pull-quote.

## 12. Accessibility

- Body contrast 4.5:1, large display 3:1, both modes.
- Focus-visible ring on every interactive element. 3px ring, accent-tinted.
- `cursor-pointer` on every clickable element.
- Form inputs labelled. Errors text + icon, never color alone.
- `prefers-reduced-motion` disables all transitions.
- Semantic HTML: one `h1`, real `nav`, `main`, `section`, `footer`. Skip links on multi-section pages.
- Keyboard reachable in source order matches visual order.

## 13. Voice (summary)

See `voice.md` for the full rules. The shorthand:

- Operator to operator. Never coach to student.
- Name the problem before naming the solution.
- Calm authority. No hype, no hustle, no exclamation points.
- Belief hierarchy: profit over revenue, structure over hustle, clarity over activity, leverage over busyness.
- Six-step message sequence: Bottleneck Awareness, Role Redesign, Leadership Layer, Profit Protection, Enterprise Value, Sellable Asset. Every long-form deliverable maps to one stage.

## Changelog

### 1.5.0, 2026-04-25
- Added self-hosted font files in `tokens/fonts/` (Raleway variable, Poppins 400/500/600/700, JetBrains Mono variable). Six TTF files sourced from the canonical google/fonts repository. SIL Open Font License texts in `tokens/fonts/licenses/`. Reason: Claude Design and similar tools block external font CDNs and require font uploads. The CDN @import in tokens.css remains the default; the local @import is documented as a one-line swap.
- Rewrote `tokens/fonts.css` with @font-face rules pointing at the local files.

### 1.4.0, 2026-04-25
- Wired font loading into the tokens. `tokens.css` now imports Raleway, Poppins, and JetBrains Mono at the top, so any project consuming the file gets the brand fonts automatically. Added `tokens/fonts.css` (single @import) and `tokens/fonts.html` (link snippet) for tools that prefer isolated font loading. Added font source URLs to `tokens.json` typography metadata. Reason: Claude Design and similar tools warn when fonts are declared but not loaded, falling back to system substitutes.

### 1.3.0, 2026-04-25
- Added Deep Blue scale (`blue-50` through `blue-700`, base `#0B2E4F`). Promoted from Marketing's brand guidelines as a secondary dark surface for executive and premium authority moments. Added to brand brief, all token files, docs, and live style guide swatch row.
- Synced Marketing's `agency-mastery-brand-guidelines.md` to use the Designer brand brief as visual source of truth. Marketing's old Performance Teal (`#00B3A4`), Strategic Orange (`#F26419`), and Black (`#111111`) replaced with Signal Teal, Signal Orange, and Summit Black.
- Added cross-references in Marketing's `marketing-advisor-project-instructions.md` Knowledge Base Map and Authority Hierarchy so Marketing chats know to use the Designer design system for any visual deliverable.

### 1.2.0, 2026-04-25
- Added Brand Mark section. Four canonical logo files now live in `Logos/`: lockup and mark only, each in light-bg and dark-bg treatments. Live style guide nav and footer use the real mark. Statement-mode hero pattern includes a watermark mark bottom-right at 70 percent opacity.

### 1.1.0, 2026-04-25
- Replaced Warning Amber (#E27726) with Signal Orange (#FF7A1A). Renamed token namespace `amber` to `orange`. Reason: amber scale read as gold and burnt brown rather than orange, did not carry the brand intent.
- Updated brand brief, all token files, docs, and live style guide accordingly.

### 1.0.0, 2026-04-25
- Initial release. Two modes (default, statement), full token set, ten primary components, four primary patterns.
