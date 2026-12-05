# Dime landing page design contract

This file is the design authority for the marketing surface in this directory
(the landing page and its variants). It derives from the product contract in
`dime/DESIGN.md` (itself derived from vercel.com/design.md) and applies it to a
Persuade-mode surface. Where this file and the product contract disagree, the
product contract wins; nothing here licenses a second visual language.

## Audience and job

The reader is an NBA analyst, front-office staffer, or analytically literate
fan who has been burned by confident, uncited AI answers. They arrive asking
one question: can I trust this tool's numbers enough to build work on it. The
page succeeds when they clone the repo. Every design decision is subordinate
to that judgment.

The page must read the way the product feels: precise, calm, direct,
evidence-led, restrained. It is also unmistakably Dime: cobalt is a
first-class brand presence, not a small accent recovered at the bottom of the
page. Confidence comes from proof — exact figures, real footage, cited
arithmetic — never from adjectives.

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
   product does or what the evidence shows ("A trade verdict you can audit
   to the dollar"), never genre names ("Features"), never all-caps eyebrows,
   never kickers. No section numbers.

## Typography

The page uses the product's two families, loaded as variable fonts:

| Family | Role |
|---|---|
| Plus Jakarta Sans | Headings, display |
| IBM Plex Sans | Body, UI, tables, numerals |

No serif display face, no monospace anywhere on the page — SQL, figures and
identifiers set in IBM Plex Sans with `tabular-nums`. Weight contrast carries
hierarchy: 700/600 headings, 400 body. Headings stay upright. Measure for
prose sits near 60–68 characters. Scale roles:

| Role | Spec |
|---|---|
| Display (hero, closing) | clamp(40px, 6vw, 72px) / 1.05, tracking -0.02em, 700 |
| Section title | clamp(26px, 3vw, 36px) / 1.15, tracking -0.015em, 600 |
| Body | 16–17px / 1.55, 400 |
| Caption, metadata | 13–14px / 1.45, 400 |

## Color and surface

Dime cobalt is `#2458F5`, with `#1642C8` for depth, `#2F63F7` for the light
end of the tonal ramp, `#1748D8` for small cobalt numerals, and `#EEF3FF`
for cobalt-tinted hover fills.

It is first-class brand color: the hero and closing section use a deep cobalt
field, section headings reserve cobalt for the operative claim, warehouse
figures may set in cobalt ink, and actions/focus use the same hue. Neutral
layered backgrounds (`page`, `canvas`, `surface`, `inset`) carry the evidence
sections between those two brand moments; ink tokens carry body text.

The hero and closing may use one narrow tonal cobalt ramp (`#2F63F7` through
`#2458F5` to `#1642C8`). It should read as depth in one color, never as a
multicolor marketing gradient. White type is permitted only in those two
compact brand fields; the long-form evidence sections stay light so the
product footage remains the loudest object on the canvas.

Hard rejects, inherited from the product contract: decorative multicolor
gradients, glows, noise textures, glass, ornamental shadows, blob geometry,
pill spam, card grids of icon-plus-heading-plus-text, and cobalt fills behind
every feature card. Open layout stays flat; spacing and typography separate
ideas before borders do. The one permitted shadow is a soft drop under media
(real footage frames) and floating panels, because captured UI is a physical
object on the canvas.

Light theme only. The reader scene is a desk in daylight; the product's own
footage is light.

## Media rules

- Every clip is cut from the uncut product demo recording. Every poster frame
  is a real frame of the same clip or a real product screenshot. Clips are
  h264, muted, looping, `faststart`, dimensioned for autoplay, with a
  descriptive `aria-label` that says exactly what the footage shows.
- Media is framed as evidence: a hairline ring, one soft shadow, square-ish
  concentric corners. No browser-chrome costumes drawn in CSS, no device
  mockups, no tilted or perspective transforms.
- A clip's caption, when present, states what the viewer is looking at in one
  sentence, including the exact figures visible.
- Reduced motion: clips do not autoplay; poster frames carry the evidence.

## Voice

The product's own home screen copy — "Ask the basketball question. Judge the
evidence." — remains the canonical product voice sample. The landing page may
translate it into a warmer claim, as in "Ask the basketball question. Dime
shows the work." Write like a precise colleague, not a campaign: concrete
nouns, active verbs, basketball-native phrasing, numerals with exact margins.
Every sentence either orients the reader, carries evidence, or tells them
what to do next. Warmth comes from direct address and clean syntax, not from
adjectives, hype, jokes, or extra copy. The analyst reader should be able to
check every sentence against the product in front of them.

## Structure

One continuous canvas, top to bottom: hero claim, hero footage, then one
section per capability, then the warehouse in numbers, then the close. Each
capability section pairs one claim heading, one or two sentences of exact
supporting copy, and one piece of real footage or one real screenshot.
Alternate media sides for rhythm on wide viewports, but never at the cost of
reading order. Below the wide breakpoint each section reads claim first,
evidence second. Repeated sections earn repetition only because they are true
peers.

The five capabilities, in order:

1. Trade legality verdicts with exact CBA arithmetic.
2. Compiled analytical notebooks the user can open, edit, and rerun.
3. Generative analytics graphics minted inline from warehouse evidence.
4. The warehouse: the 2026-27 in-progress season plus historical depth,
   exact figures with provenance.
5. Multiturn carryover: pronouns and follow-ups resolve against evidence
   rows.

## Accessibility and states

Body text 4.5:1 minimum, large text 3:1. Visible focus ring in the accent.
Keyboard navigable, skip link first. Touch targets 44px. Videos carry
`aria-label` descriptions; images carry alt text that names the content.
`prefers-reduced-motion` stills all autoplay.

## Structural decisions (2026 deep rebuild)

Decisions made after studying linear.app, stripe.com, notion.com, cursor.com,
and devin.ai in depth (notes in the session's landing-study-notes.md):

1. **The page is structured as an audit.** The one thing Dime does that
   nothing else does is produce a number you can check: the SQL, the source
   rows, the exact arithmetic. So the page itself sequences claim, exhibit,
   figures, mirroring the product's own answer shape. A skeptical analyst
   should be able to treat the marketing page the way they treat the product.
2. **Evidence carries figure labels** ("Fig. 1" through "Fig. 4"), in the
   manner of Linear's numbered principles and an academic paper's exhibits.
   The label is content, not ornament: it tells the reader the footage is
   being entered as evidence. This is the sanctioned exception to the
   no-section-numbers rule; figure labels attach to media, never to sections.
3. **The warehouse numbers are a Stripe-style big-number band**, not a side
   table: large cobalt tabular numerals on the neutral canvas, each with a
   hairline cobalt top rule. Numbers are the persuasion device for this
   audience; they get display scale.
4. **Coverage is a table of exact season spans** beside the warehouse
   footage. Skeptical analysts check coverage before anything else.
5. **The close carries the clone command as content** (Vercel's
   terminal-as-copy confidence), set in IBM Plex Sans per the no-monospace
   rule, in a quiet dark chip on the cobalt field.
6. **Evidence sections use a wider measure** (1344px) than the hero and
   close (1200px). Product footage must read at Linear scale: the media is
   the argument, and small media reads as a lack of confidence.
7. Word budget per section: one sentence-case claim heading, at most two
   sentences of copy. No third sentence unless it carries a figure.
8. Multiturn carryover is the fourth exhibit, completing the five
   capabilities the contract lists; copy uses a quoted example follow-up
   rather than an abstract description.
