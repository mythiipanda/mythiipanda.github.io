# Notion homepage reverse engineering

Captured 2026-12-05 from `https://www.notion.com/` over CDP with Playwright. Full-page desktop and mobile captures plus DOM measurements were taken as local working evidence. The committed redesign comparisons are in `.ui-review/notion-r1/`; the Notion reference images themselves are not committed.

The reverse-engineering skill named in the request was not installed in this checkout, so the same method was applied manually: capture desktop and mobile, measure computed styles and positions in the live DOM, then reproduce the system rather than copying surface details.

## Measured system

### Canvas and color

- Page canvas: pure white `#fff`.
- Ink: `rgba(0, 0, 0, 0.95)`.
- Secondary ink: visually around 60-65% black.
- Quiet surface: `rgb(246, 245, 244)` for the announcement strip and secondary buttons.
- Hairlines are black at roughly 8-10% opacity.
- The marketing chrome is already monochrome. Color appears inside product artwork and integration logos, not as section fills or decorative stripes.

### Typography

- Body font: `NotionInter, Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif`; 16px/24px.
- Display font: `Die Grotesk`, falling back to Inter. Die Grotesk is proprietary, so Inter is the closest implementable fallback here.
- Desktop hero: 80px/80px, weight measured as 500 but visually closer to a medium-semibold grotesk; centered; no measured letter-spacing override, though the font itself is tight.
- Mobile hero: 40px/40px, weight 600, centered.
- Desktop section headings: 54px/56px, weight 500. Mobile section headings: 26px/32px, weight 600.
- Card/feature headings: 16px/24px, weight 500-600.
- Feature/body copy: 16px, approximately 26px line height, secondary ink.
- Nav: 14px/20px, weight about 420. Hero buttons: 16px/24px, weight 500.

### Measure and grid

- Content measure at 1440px: 1252px wide, leaving 94px side margins.
- Mobile content measure: viewport minus 32px (343px measured at a 375px layout viewport).
- Three-column text grid: columns 401.3px wide with 24px gutters at desktop.
- The same three columns collapse to one column on mobile.
- Major content blocks align to the same left edge; centered hero type is the exception.

### Rhythm

- Announcement strip: 44px high.
- Navigation: 64px high, sticky.
- Hero type starts about 80px below the nav.
- Hero title has a 32px bottom margin.
- Hero buttons are 44px high, fully rounded, 23px horizontal padding, separated by 8px.
- Hero media starts about 56px below the buttons.
- Major sections are separated by approximately 160px of white space on desktop.
- Mobile section separation is closer to 100-112px.
- The page uses whitespace instead of banded backgrounds. Nothing important sits on a heavy colored field.

### Navigation

Desktop:

- Left: product/topic links.
- Center: small black Notion mark.
- Right: two quiet links, an account glyph, and a compact pill CTA.
- At first paint the compact CTA is light gray; after scrolling it becomes black.
- The nav is sticky and gains a hairline bottom border.

Mobile:

- Announcement content stacks at the left.
- Mark moves to the left.
- Compact CTA remains visible.
- Overflow navigation collapses behind a hamburger control.

### Hero

- Centered two-line headline, very large and tight.
- One short centered subheading.
- Two pill buttons: black primary, light-gray secondary. No border-heavy ghost button.
- Product footage is wide, nearly the full 1252px measure, and begins inside the first viewport.
- The product image is the proof; there is no separate illustration language in the page chrome.

### Section grammar

The homepage uses variations on three proof blocks rather than alternating colored bands:

1. Centered section title, large product/context visual, then three short columns.
2. Left-aligned section title, three short columns, then a wide explanatory visual.
3. Left-aligned section title with a compact black action at the right, then a horizontal row of large customer/product cards.
4. Final CTA returns to the hero grammar: centered oversized headline and the same two buttons.
5. Footer is spacious, quiet, and organized into small link columns, with a short brand statement on the left.

## Page structure

```mermaid
flowchart TD
  A[Announcement strip<br/>44px, light gray] --> B[Sticky navigation<br/>64px, center mark]
  B --> C[Hero<br/>centered 80/80 headline]
  C --> D[Hero actions<br/>black primary + gray secondary]
  D --> E[Wide real product media<br/>1252px measure]
  E --> F[Proof section 1<br/>centered heading]
  F --> G[Large contextual visual]
  G --> H[Three evidence columns<br/>401px columns, 24px gutters]
  H --> I[Proof section 2<br/>left heading + three columns]
  I --> J[Wide explanatory visual]
  J --> K[Proof section 3<br/>heading + compact right action]
  K --> L[Horizontal product/customer cards]
  L --> M[Final CTA<br/>centered 80/80 headline]
  M --> N[Quiet footer<br/>brand note + link columns]
```

## Translation rules for Dime

- Keep Dime's real product clips and screenshots as the visual proof. Do not substitute stock imagery or invented UI.
- Keep the exact-figure copy discipline; shorten sentences rather than adding emphasis.
- Use black and warm gray for structure. Reserve the single quiet accent for focus, selection, and one small open-source status marker.
- Do not use cobalt section fills, stripes, gradients, or decorative color blocks.
- Use Notion's rhythm, measure, nav grammar, button geometry, and section order; adapt the number of proof blocks to the evidence Dime actually has.
