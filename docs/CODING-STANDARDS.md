# Coding Standards — Beauty Wholesale Homepage

All subagents MUST follow these rules exactly. Deviations will be rejected.

## Color Tokens (use EXACTLY these values)
```
--color-dark:   #202020
--color-mid:    #b9b9b9
--color-accent: #C8A96E
--color-subtle: #8b8b8b
--color-green:  #4CAF50
--color-yellow: #FFC107
```

Do NOT use any other colors. Do NOT use `#FF5841`, `#ff5841`, or any shade of orange/red.

## Font Families (use EXACTLY these names)
```css
font-family: var(--font-main);   /* = NonSans, Inter, arial, sans-serif */
font-family: var(--font-mono);   /* = AuxMono, 'JetBrains Mono', monospace */
```

- Headings, body text, nav: `var(--font-main)`
- Labels, tags, small caps, monospace data: `var(--font-mono)`

## Mono Label Pattern (reuse everywhere for small labels)
```css
font-family: var(--font-mono);
font-size: 12px;
text-transform: uppercase;
letter-spacing: -0.24px;
line-height: 1.33;
```

## Section Class Naming Convention

Every section follows this pattern:
```
.<sectionName>                    — section wrapper (e.g. .heroHome, .brandMarquee)
.<sectionName> .content           — inner container with padding
.<sectionName>-title              — section main title (e.g. .brandMarquee-title)
.<sectionName>-item               — repeating card/element (e.g. .advantage-item)
.<sectionName>-item__lines        — line decoration container
.<sectionName>-item__line         — individual border line
```

### Exact section names (do NOT deviate):
| Section | Wrapper class | Title class | Item class |
|---------|--------------|-------------|------------|
| Hero | `.heroHome` | (uses `.hero-title`) | `.news-item` |
| Brand Marquee | `.brandMarquee` | — | — |
| Product Categories | `.pullupSlider` | `.pullupSlider-title` | `.pullupSlider-item` |
| Advantages | `.advantagesBlock` | `.advantages-title` | `.advantage-item` |
| Cooperation Process | `.processBlock` | `.process-title` | `.process-step` |
| Featured Products | `.insightsBlock` | — | `.insight-item` |
| CTA | `.contact-form` | `.form-title` | — |
| Footer | `.footer` | — | — |

## Line Decoration Pattern

Border lines on cards use this exact structure:
```html
<div class="<item>__lines">
  <div class="<item>__line" data-line="x"></div>   <!-- horizontal -->
  <div class="<item>__line" data-line="x"></div>   <!-- horizontal -->
  <div class="<item>__line" data-line="y"></div>   <!-- vertical -->
</div>
```

CSS for lines:
```css
.<item>__lines {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.<item>__line { position: absolute; }
.<item>__line[data-line="x"] {
  left: 0; width: 100%; height: 0;
  border-top: 1px solid var(--color-subtle);
}
.<item>__line[data-line="x"]:nth-child(1) { top: 0; }
.<item>__line[data-line="x"]:nth-child(2) { bottom: 0; }
.<item>__line[data-line="y"] {
  top: 0; right: 0; width: 0; height: 100%;
  border-right: 1px solid var(--color-subtle);
}
```

## Scroll Animation Pattern

Every animated element follows:
1. Default state: hidden (opacity: 0, transform offset, or clip-path)
2. `.is-visible` state: animation triggers
3. Animation uses existing keyframes from common.css

```css
/* Default: hidden */
.my-element {
  opacity: 0;
  transform: translateY(30%);
}
/* Triggered: animate in */
.my-element.is-visible {
  animation: fadeUpChar 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

Available keyframes (defined in common.css, do NOT redefine):
- `maskRevealY` — clip-path reveal top to bottom
- `fadeUpLine` — translateY(80%) + opacity
- `fadeUpChar` — translateY(30%) + opacity
- `fadeUpStat` — translateY(100%) + opacity
- `scaleLineX` — scaleX(0) → scaleX(1)
- `scaleLineY` — scaleY(0) → scaleY(1)
- `iconScaleIn` — scale(0.5) + opacity
- `clipReveal` — clip-path inset reveal
- `imageReveal` — opacity + scale(1.15) → scale(1)
- `marqueeScroll` — translateX(0) → translateX(-50%)

## Button Pattern
```css
.my-button {
  align-items: center;
  display: flex;
  background: none;
  border: 1px solid var(--color-dark);
  border-radius: 24px;
  cursor: pointer;
  height: 48px;
  justify-content: center;
  width: 120px;
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: -0.24px;
  line-height: 1.33;
  transition: all 0.2s ease-in-out;
}
```

## Hover Pattern on Cards
```css
.card:hover {
  background: var(--color-accent);  /* gold background */
  color: var(--color-dark);
}
.card:hover .card-button {
  background: var(--color-dark);
  color: var(--color-accent);
  border-color: var(--color-dark);
}
```

## Responsive Breakpoints
```
Desktop:  min-width: 750px (default styles)
Tablet:   max-width: 1024px
Mobile:   max-width: 749px
```

Padding:
- Desktop: `padding: * 4rem`
- Mobile: `padding: * 1.6rem`

## Spacing Units
Use `rem` (based on root clamp: 10px at 1440px, scales with viewport).
- Section padding top/bottom: `8rem`
- Between elements: `2.4rem`, `3.2rem`, `4rem`
- Small gaps: `16px`, `24px` (fixed px for small values)

## File Output Format

Each subagent writes TWO files:
1. `_fragments/<section-name>.html` — just the `<section>` tag and contents, no doctype/head/body
2. `_fragments/<section-name>.css` — just the CSS for that section, with section comment header

CSS file must start with:
```css
/* ========== SECTION NAME ========== */
```

## data-bg Attribute
Sections with dark backgrounds MUST have `data-bg="dark"` on the section tag:
```html
<section class="brandMarquee" data-bg="dark">
```
This enables automatic header color switching (light logo on dark sections).

Dark sections: `.brandMarquee`, `.processBlock`, `.advantagesBlock .stats-panel` (partial)
Light sections: `.heroHome`, `.pullupSlider`, `.insightsBlock`
