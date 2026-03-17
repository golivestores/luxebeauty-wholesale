# Beauty Wholesale Homepage Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild index.html as a premium beauty wholesale homepage, retaining the Shift5 dark-tech aesthetic with champagne gold accent, 9 sections total (6 adapted + 3 new).

**Architecture:** Single-page static site. Overwrite existing `index.html`, `styles/common.css`, `styles/home.css`, `scripts/common.js`, `scripts/home.js`. All sections in one HTML file. CSS split: common (reset/fonts/header/footer/CTA/keyframes) and home (section-specific). JS split: common (loader/observer/utilities) and home (page interactions).

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox, @keyframes), vanilla JS (IntersectionObserver, setInterval)

**Key color change:** All `#FF5841` → `#C8A96E` (champagne gold). All other colors preserved.

---

### Task 1: Foundation — common.css

**Files:**
- Overwrite: `styles/common.css`

**Step 1: Rewrite common.css with color swap**

Take the existing common.css and make these changes:
- Replace every `#FF5841` / `#ff5841` with `#C8A96E` / `#c8a96e`
- Keep all structure, keyframes, and responsive rules identical
- Update `@font-face` to use Google Fonts CDN for Inter (replace NonSans) and JetBrains Mono (replace AuxMono) — these are freely available alternatives. Keep the font-family names as `NonSans` and `AuxMono` in the CSS so no HTML class changes needed, just swap the src URLs:
  - NonSans → Inter Medium from Google Fonts
  - AuxMono → JetBrains Mono from Google Fonts
- Add new keyframe `@keyframes marqueeScroll` for brand marquee:
  ```css
  @keyframes marqueeScroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  ```
- Add new keyframe `@keyframes countUp` — not needed, JS handles this
- Add CSS custom properties at `:root` for easy theming:
  ```css
  :root {
    --color-dark: #202020;
    --color-mid: #b9b9b9;
    --color-accent: #C8A96E;
    --color-subtle: #8b8b8b;
    --font-main: NonSans, Inter, arial, sans-serif;
    --font-mono: AuxMono, 'JetBrains Mono', monospace;
  }
  ```

**Step 2: Verify in browser**

Open index.html in browser. Header, footer, CTA should render with gold accent instead of orange. Fonts should load.

---

### Task 2: Foundation — common.js

**Files:**
- Overwrite: `scripts/common.js`

**Step 1: Rewrite common.js**

Keep all existing functions identical:
- `splitChars(el)`
- `initFormTitleSplit()`
- `initContactInfoStagger()`
- `initPageLoad(heroSelector)`
- `initHeaderColorSwitch()`
- `initScrollObserver(selectors)`

Add new utility function for count-up animation:
```js
function initCountUp() {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseInt(el.getAttribute('data-count'), 10);
      var duration = 2000;
      var start = 0;
      var startTime = null;
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString() + '+';
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach(function(c) { observer.observe(c); });
}
```

---

### Task 3: HTML — Header + Hero Section

**Files:**
- Overwrite: `index.html` (start fresh, build incrementally)

**Step 1: Write HTML skeleton + Header + Hero**

```html
<!DOCTYPE html>
<html lang="en">
<head>...</head>
<body>
  <div id="loader"></div>
  <!-- SVG sprites for arrow, parentheses, footer icon -->
  <header>...</header>
  <main>
    <section class="heroHome">
      <!-- Left: block-item with title "Premium/Beauty", description, video placeholder, 3 news items -->
      <!-- Right: sticky aside with inventory status, SKU data, View Catalog CTA -->
    </section>
  </main>
</body>
```

Key content for Hero:
- Title: two lines — "Premium" and "/Beauty" (using .-slash span)
- Description: "Global luxury cosmetics wholesale for your business."
- Video: use a placeholder poster image URL from Unsplash/Pexels (beauty cosmetics flat lay)
- 3 news-item announcements with line decorations
- Aside: Inventory Status list (8 brands with colored dots), SKU code display (replaces binary), "View Catalog" CTA

SVG sprites needed: `left-parenthesis`, `right-parenthesis`, `footer-icon` (recolor to gold), `arrow`, `logo_w_copy` (replace with text-based logo "LUXEBEAUTY" or create new SVG text)

**Step 2: Verify header + hero renders**

---

### Task 4: HTML — Brand Marquee Section (NEW)

**Step 1: Add Brand Marquee section after hero**

```html
<section class="brandMarquee" data-bg="dark">
  <div class="marquee-lines">
    <div class="marquee-line marquee-line--top"></div>
    <div class="marquee-line marquee-line--bottom"></div>
  </div>
  <div class="marquee-track">
    <div class="marquee-content">
      LANCÔME · ESTÉE LAUDER · DIOR · GUCCI · CHANEL · ARMANI · YSL · TOM FORD · GIVENCHY · BULGARI ·
    </div>
    <div class="marquee-content" aria-hidden="true">
      LANCÔME · ESTÉE LAUDER · DIOR · GUCCI · CHANEL · ARMANI · YSL · TOM FORD · GIVENCHY · BULGARI ·
    </div>
  </div>
</section>
```

Two duplicate `.marquee-content` divs for seamless infinite scroll.

---

### Task 5: HTML — Product Categories Section

**Step 1: Add Product Categories section**

Reuse `pullupSlider` structure exactly. 5 cards instead of 4. Each card has:
- Line decorations (4 lines: top, bottom, left, right borders)
- Geometric SVG icon (reuse globe/default/triangle patterns, create 2 new simple geometric SVGs for Fragrance and Color Cosmetics)
- Title, description, "Explore" button

---

### Task 6: HTML — Advantages Section (NEW)

**Step 1: Add Advantages section**

Reuse `insightsBlock` structure:
- Left sticky panel (dark `#202020`): 4 stat blocks with `data-count` attributes
- Right scrolling grid: 6 advantage cards in 2-col grid, reuse `insight-item` structure with line borders

```html
<section class="advantagesBlock">
  <div class="advantages-content">
    <!-- Left: sticky stats panel -->
    <div class="stats-panel">
      <h2>Why Choose Us</h2>
      <div class="stat-grid">
        <div class="stat-big">
          <span class="stat-number" data-count="50">0</span>
          <span class="stat-label">Brands</span>
        </div>
        <!-- 3 more stats -->
      </div>
    </div>
    <!-- Right: advantage cards -->
    <div class="advantages-grid">
      <!-- 6 advantage-item cards -->
    </div>
  </div>
</section>
```

---

### Task 7: HTML — Cooperation Process Section (NEW)

**Step 1: Add Cooperation Process section**

```html
<section class="processBlock" data-bg="dark">
  <div class="content">
    <h2 class="process-title">How To Partner With Us</h2>
    <div class="process-steps">
      <!-- 4 steps: each with number, title, description, connecting line -->
      <div class="process-step">
        <span class="step-number">01</span>
        <h3 class="step-title">Register</h3>
        <p class="step-desc">Submit your partnership application form with business details.</p>
      </div>
      <!-- step connector line -->
      <div class="step-connector"></div>
      <!-- ... 3 more steps -->
    </div>
  </div>
</section>
```

---

### Task 8: HTML — Featured Products + CTA + Footer

**Step 1: Add Featured Products section**

Reuse `insightsBlock` structure:
- Left sticky: featured product image + title + description + "View Details" button
- Right: 6 product/news cards in 2-col grid

**Step 2: Add CTA section**

Reuse contact-form structure. Change:
- Title: "Ready to Partner With Us?"
- Contact info: Telegram, WhatsApp, Email, Moscow address

**Step 3: Add Footer**

Reuse footer structure. Change:
- Logo → "LUXEBEAUTY" text or SVG
- Nav: Categories / Brands / About / Contact
- Address: Moscow
- Large bottom SVG text: "LUXEBEAUTY"
- Copyright: ©2026 LuxeBeauty Trading Co.

---

### Task 9: CSS — home.css (all sections)

**Files:**
- Overwrite: `styles/home.css`

**Step 1: Write Hero section CSS**

Keep hero CSS nearly identical to original. Changes:
- All `#ff5841` → `#C8A96E`
- Inventory dot colors: add `.dot--green { background: #4CAF50; }`, `.dot--yellow { background: #FFC107; }`, `.dot--gray { background: #8b8b8b; }`

**Step 2: Write Brand Marquee CSS (NEW)**

```css
.brandMarquee {
  background: #202020;
  color: #C8A96E;
  padding: 4rem 0;
  overflow: hidden;
  position: relative;
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeScroll 30s linear infinite;
}
.brandMarquee:hover .marquee-track {
  animation-play-state: paused;
}
.marquee-content {
  font-family: AuxMono, monospace;
  font-size: 3.2rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  padding: 0 1rem;
}
.marquee-line { /* top and bottom border lines */ }
```

**Step 3: Write Product Categories CSS**

Reuse pullupSlider CSS with `#C8A96E` accent. 5-column grid on desktop, horizontal scroll on mobile.

**Step 4: Write Advantages CSS (NEW)**

```css
.advantagesBlock { background: #b9b9b9; }
.advantages-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.stats-panel {
  background: #202020;
  color: #C8A96E;
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem;
}
.stat-number {
  font-size: 8rem;
  line-height: 1;
}
/* advantage cards reuse insight-item hover pattern */
```

**Step 5: Write Cooperation Process CSS (NEW)**

```css
.processBlock {
  background: #202020;
  color: #b9b9b9;
  padding: 8rem 4rem;
}
.process-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  /* with connector lines between */
}
.step-number {
  font-family: AuxMono, monospace;
  font-size: 4rem;
  color: #C8A96E;
}
/* Mobile: single column */
```

**Step 6: Write Featured Products CSS**

Reuse insightsBlock CSS with gold accent.

**Step 7: Write all scroll animation CSS**

Keep all existing animation patterns (maskRevealY, fadeUpChar, scaleLineX/Y, etc.) — just extend to new sections:
- `.brandMarquee` lines: scaleLineX on scroll
- `.advantagesBlock` items: fadeUpChar on scroll
- `.processBlock` steps: staggered fadeUp on scroll
- `.advantage-item`: line reveal + fadeUp (same as insight-item)

---

### Task 10: JS — home.js

**Files:**
- Overwrite: `scripts/home.js`

**Step 1: Write home.js with all page interactions**

```js
// 1. SKU code animation (replaces binary)
function randomSKU() {
  var prefixes = ['LC', 'EL', 'DR', 'GC', 'CH', 'AR', 'YS', 'TF'];
  var prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  return prefix + '-' + Math.floor(Math.random() * 9000 + 1000);
}
function updateSKU() {
  document.querySelectorAll('.sku-item').forEach(function(item) {
    item.textContent = randomSKU();
  });
}
setInterval(updateSKU, 2000);

// 2. Inventory dot color cycling
function updateDots() {
  var colors = ['#4CAF50', '#FFC107', '#8b8b8b'];
  document.querySelectorAll('.stats-item .dot').forEach(function(dot) {
    if (Math.random() < 0.15) { // 15% chance to change
      dot.style.background = colors[Math.floor(Math.random() * 3)];
    }
  });
}
setInterval(updateDots, 3000);

// 3. Stagger stats items (hero)
var statsTitle = document.querySelector('.stats-title');
if (statsTitle) statsTitle.style.animationDelay = '1s';
document.querySelectorAll('.stats-item').forEach(function(item, i) {
  item.style.animationDelay = (1 + (i + 1) * 0.04) + 's';
});

// 4. Stagger news items
document.querySelectorAll('.news-item').forEach(function(item, i) {
  var baseDelay = i * 0.25;
  item.querySelectorAll('.news-item__line').forEach(function(line, li) {
    line.style.animationDelay = (baseDelay + li * 0.06) + 's';
  });
  var title = item.querySelector('.news-title');
  var desc = item.querySelector('.news-description');
  if (title) title.style.animationDelay = baseDelay + 's';
  if (desc) desc.style.animationDelay = (baseDelay + 0.1) + 's';
});

// 5. Initialize shared modules
initFormTitleSplit();
initContactInfoStagger();
initCountUp();
initPageLoad('.heroHome');
initScrollObserver([
  '.news-item',
  '.marquee-line',
  '.pullupSlider-title',
  '.pullupSlider-item',
  '.stats-panel',
  '.advantage-item',
  '.process-step',
  '.sticky-panel',
  '.insight-item',
  '.form-title',
  '.email-content',
  '.contact-info',
  '.footer-block'
]);
```

---

### Task 11: Final Polish & Verification

**Step 1: Browser test at 3 breakpoints**

- 1440px (desktop)
- 768px (tablet)
- 375px (mobile)

Check:
- All 9 sections render correctly
- Scroll animations fire once per element
- Brand marquee scrolls smoothly, pauses on hover
- Inventory dots change color periodically
- SKU codes cycle every 2s
- Count-up numbers animate on scroll into view
- Gold accent color consistent throughout
- Header color switches on dark/light sections
- CTA form parentheses animate in
- Footer renders with updated content

**Step 2: Fix any responsive issues**

**Step 3: Clean up unused SVGs and dead code**
