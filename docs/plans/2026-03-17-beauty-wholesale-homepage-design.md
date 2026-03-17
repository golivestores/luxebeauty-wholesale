# Beauty Wholesale Homepage Design

## Overview
Rebuild index.html as a premium beauty wholesale distributor homepage. Target: B2B buyers in Russia (secondary sellers, beauty shops). Language: English. Style: maximum retention of Shift5 dark-tech aesthetic.

## Color Scheme
| Role | Value |
|------|-------|
| Primary BG | `#202020` |
| Mid-tone | `#b9b9b9` |
| Accent | `#C8A96E` (champagne gold, replaces `#FF5841`) |
| Text subtle | `#8b8b8b` |

## Sections (9 total)

### 1. Header
- Company logo text: "LUXEBEAUTY" or similar
- Minimal nav links

### 2. Hero (reuse original structure)
- **Left column:**
  - Big title: `Premium/Beauty` (keep `/` motif)
  - Description: "Global luxury cosmetics wholesale for your business."
  - Video: beauty product showcase (placeholder Pexels MP4)
  - 3 News items → announcements:
    1. "Lancôme Spring 2026 Collection Now In Stock"
    2. "New Clients: 5% Off Your First Order"
    3. "Moscow Warehouse — 3-5 Day Delivery Across Russia"
- **Right sticky aside:**
  - Label: "Premium brand supply for your business."
  - Inventory Status (replaces System Status): Lancôme, Estée Lauder, Dior, Gucci, Chanel, Armani, YSL, Tom Ford — with colored dots (green/yellow/gray)
  - Data display: SKU codes scrolling (replaces binary)
  - CTA: "View Catalog" with arrow icon

### 3. Brand Marquee (NEW)
- Infinite horizontal scroll of brand names in large monospace text
- Dark `#202020` background
- Brands: LANCÔME · ESTÉE LAUDER · DIOR · GUCCI · CHANEL · ARMANI · YSL · TOM FORD · GIVENCHY · BULGARI
- Top/bottom border lines with scaleLineX animation
- Hover pauses scroll

### 4. Product Categories (replaces Solutions)
- Title: "Product Categories"
- 5 cards (expand from 4):
  1. Skincare — Serums, creams, eye care, sunscreen
  2. Skincare Sets — Gift sets, holiday editions
  3. Lipstick & Lip Gloss — Classic shades, limited editions
  4. Fragrance — Men's, women's, unisex
  5. Color Cosmetics — Foundation, blush, eyeshadow palettes
- Reuse pullupSlider structure: geometric SVG icons, hover color flip, line borders, scroll animations

### 5. Advantages (NEW — reuse insightsBlock structure)
- Title: "Why Choose Us"
- **Left sticky panel (dark):** 4 big stats with count-up animation
  - 50+ Brands
  - 3,000+ SKUs
  - 500+ Partners
  - 8 Years in Market
- **Right scrolling grid (6 cards, 2-col):**
  1. 100% Authentic — Official authorized channels
  2. Wholesale Pricing — Tiered pricing, volume discounts
  3. Moscow Warehouse — 3-5 day fast delivery
  4. Professional Support — Bilingual service team
  5. Flexible MOQ — Low minimum orders, reduce risk
  6. Real-Time Inventory — Live stock system, no surprises

### 6. Cooperation Process (NEW)
- Title: "How To Partner With Us"
- Dark `#202020` background
- 4 steps, horizontal (desktop) / vertical (mobile):
  1. Register — Submit partnership application
  2. Catalog — Receive full product catalog & wholesale pricing
  3. Order — Select products, multiple payment options
  4. Delivery — Ships from Moscow warehouse, nationwide delivery
- Connecting lines between steps (scaleLineX animation)

### 7. Featured Products / News (replaces Insights)
- Left sticky: hero product image (e.g. Lancôme Advanced Génifique set)
- Right grid: 6-8 cards — new arrivals, seasonal promos, brand news, bestsellers

### 8. CTA / Contact (reuse original)
- Title: "Ready to Partner With Us?"
- Email input with parenthesis decoration
- Contact info: Telegram, WhatsApp, Email, Moscow address

### 9. Footer (reuse original)
- Logo + nav groups: Categories / Brands / About / Contact
- Bottom large SVG text: company brand name
- Copyright

## New Interactions
| Interaction | Implementation |
|-------------|---------------|
| Brand marquee | CSS @keyframes infinite horizontal scroll, hover pause |
| Inventory dots | setInterval random green/yellow/gray |
| Count-up numbers | IntersectionObserver triggers increment from 0 to target |
| SKU data scroll | Replaces binary, shows SKU codes cycling |

## File Structure
- `index.html` — single page, all sections
- `styles/common.css` — base reset, fonts, header, footer, CTA, keyframes
- `styles/home.css` — all section-specific styles
- `scripts/common.js` — loader, scroll observer, utilities
- `scripts/home.js` — page-specific: marquee, inventory dots, count-up, SKU scroll
