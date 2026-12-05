# Dime landing page design contract

This file is the design authority for the marketing surface in this directory.
The current page is a monochrome, Notion-derived persuasion surface. It uses
the structure measured in `/NOTION-REA.md`, adapted to Dime's evidence rather
than copied as a theme.

## Audience and job

The reader is an NBA analyst, front-office staffer, or analytically literate
fan who has been burned by confident, uncited AI answers. They arrive asking
one question: can I trust this tool's numbers enough to build work on it. The
page succeeds when they clone the repo. Every design decision is subordinate
to that judgment.

The page must read the way the product feels: precise, calm, direct,
evidence-led, restrained. Confidence comes from proof — exact figures, real
footage, cited arithmetic — never from adjectives or decorative brand color.

## Non-negotiables

1. **Truthful content before everything.** Every feature claim is verbatim
   true of the shipped product. Every figure is exact. Every visual asset is
   real product footage or a real product screenshot. No stock imagery, no
   mockups, no synthetic UI, no invented capabilities, no fake precision.
2. **No hype.** Banned words include: revolutionary, powerful, seamless,
   robust, blazing, supercharge, unleash, unlock, game-changing,
   cutting-edge, next-generation, world-class, best-in-class, simply, just —
   plus exclamation marks, rhetorical questions, "It's not X, it's Y"
   reframes, and em dashes in copy. If a sentence needs an adjective to be
   convincing, delete the sentence and show the evidence instead.
3. **Exact figures as proof.** A verdict is stated with its arithmetic:
   "$209,989,325 exceeds the first apron by $974,325", never "the trade
   fails the apron check". Numbers carry comma separators from four digits.
4. **Sentence-case headings that state the claim.** Headings say what the
   product does or what the evidence shows, never genre names, all-caps
   eyebrows, kickers, or section numbers.

## Typography

The marketing page uses Inter for every role. This is the implementable
fallback in Notion's own stack; Notion's proprietary Die Grotesk is not
licensed or available here. Hierarchy comes from size, weight, spacing and
position, not a second display family.

Measured roles:

| Role | Spec |
|---|---|
| Desktop hero and closing | 80px/80px, weight 500, tight negative tracking |
| Mobile hero and closing | 40px/40px, weight 600 |
| Desktop section title | 54px/56px, weight 500 |
| Mobile section title | 26px/32px, weight 600 |
| Feature heading | 16px/24px, weight 600 |
| Body | 16px/26px, 400 |
| Hero standfirst | 18px/28px, 400 |
| Nav | 14px/20px, about 420 |

## Color and surface

The page chrome is monochrome: white canvas, black ink, warm light-gray
fills, black hairlines. Cobalt stripes, cobalt section fills, gradients and
decorative color blocks are rejected.

One quiet accent, a desaturated sage `#617568`, is reserved for focus,
selection and the small open-source status marker. It is never a section fill
or headline highlight. Color inside real product footage is part of the
evidence and is exempt.

Surfaces:

- Canvas: `#ffffff`
- Quiet fill: `rgb(246, 245, 244)`
- Ink: `rgba(0, 0, 0, 0.95)`
- Secondary ink: `rgba(0, 0, 0, 0.64)`
- Hairlines: black at about 9%

## Layout system

The desktop measure is 1252px. At 1440px this leaves 94px side margins. The
mobile measure is the viewport minus 32px. Major sections are separated by
about 160px of white space on desktop and 112px on mobile. There are no
banded backgrounds; whitespace does the separation.

The navigation follows the measured Notion grammar: a 44px announcement
strip, then a 64px sticky nav. Desktop places section links left, the mark in
the center, project links and a compact pill CTA right. Mobile places the
mark left, keeps the compact CTA visible and puts overflow links behind a
hamburger.

Hero type is centered. The hero media begins inside the first viewport and
uses the full content measure. Proof sections vary their order: centered
heading-media-columns, then left heading-columns-media, then a heading row
with a compact right action and a three-card media row.

## Media rules

- Every clip is cut from real product footage. Every poster frame is a real
  frame of the same clip or a real product screenshot. Clips are muted,
  looping, dimensioned for autoplay, with a descriptive `aria-label` that
  says exactly what the footage shows.
- Media is framed as evidence: a hairline ring, one very soft shadow and
  concentric corners. No browser-chrome costumes drawn in CSS, no device
  mockups, no tilted or perspective transforms.
- Reduced motion: clips do not autoplay; poster frames carry the evidence.

## Voice

"Ask the basketball question. Dime shows the work." remains the canonical
landing-page claim. Write like a precise colleague, not a campaign: concrete
nouns, active verbs, basketball-native phrasing, numerals with exact margins.
Every sentence either orients the reader, carries evidence, or tells them
what to do next. Warmth comes from direct address and clean syntax, not from
adjectives, hype, jokes, or extra copy.

## Structure

One continuous white canvas, top to bottom: hero claim, hero footage, proof
sections, final clone CTA, quiet footer. The proof sections are limited to
capabilities with real evidence:

1. Trade legality verdicts with exact CBA arithmetic.
2. Compiled analytical notebooks and multiturn carryover.
3. Analytics graphics drawn from the same cited rows.
4. The warehouse: exact row counts and coverage spans.

The close carries the clone command as content. The footer carries only real
project and page links; it does not invent a sitemap.

## Accessibility and states

Body text 4.5:1 minimum, large text 3:1. Visible focus ring in the quiet
accent. Keyboard navigable, skip link first. Touch targets 44px. Videos carry
`aria-label` descriptions; images carry alt text that names the content.
`prefers-reduced-motion` stills all autoplay. The mobile menu uses native
`details`/`summary` behavior rather than a second custom overlay runtime.

## Structural decisions

1. **Notion supplies the system, not the content.** The 1252px measure, 64px
   sticky nav, centered 80px hero, pill buttons, 160px section rhythm,
   three-column proof text and quiet footer are measured from notion.com.
   Sections exist only where Dime has evidence.
2. **The page chrome is monochrome.** Cobalt bands were explicitly rejected.
   The product footage is allowed to carry the product's own color because it
   is evidence, not decoration.
3. **Real media remains the loudest object.** The page does not substitute
   illustrations, stock imagery or invented diagrams for the product.
4. **Copy is shorter than the prior page.** Buttons use concise labels;
   longer destination clarity lives in accessible names and the surrounding
   GitHub context.
