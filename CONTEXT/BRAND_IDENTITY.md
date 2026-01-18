# Brand Identity & Design System

## 1. Brand Positioning

**Brand Name:** [To be determined - suggestions: Nurture, Repeat, Retain, Bloom, etc.]

**Tagline:** "AI-powered customer relationships that drive repeat purchases"

**Core Value Proposition:** 
Automatically generate personalized emails, SMS, and social content that keeps customers coming back—without the manual work.

**Brand Personality:** 
- Minimalist, clean, modern
- Intelligent but approachable
- Efficient and no-nonsense
- Trustworthy and data-driven

---

## 2. Visual Identity

### 2.1 Color Palette

**Primary Colors:**
- **Deep Black:** `#0A0A0A` (Primary text, strong elements)
- **Pure White:** `#FFFFFF` (Background, clean space)
- **Accent Teal:** `#0F9B8E` (CTAs, highlights, interactive elements)

**Secondary Colors:**
- **Light Gray:** `#F5F5F5` (Subtle backgrounds, dividers)
- **Medium Gray:** `#808080` (Secondary text, disabled states)
- **Subtle Teal:** `#E0F7F5` (Hover states, light backgrounds)

**Usage Guidelines:**
- **Background:** Pure White or Light Gray
- **Primary Text:** Deep Black
- **Secondary Text:** Medium Gray
- **CTAs & Highlights:** Accent Teal
- **Hover/Focus States:** Subtle Teal

### 2.2 Typography

**Font Stack:**
```css
font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

**Font Sizes & Weights:**

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 48px | 700 | 1.2 |
| H2 | 32px | 600 | 1.2 |
| H3 | 24px | 600 | 1.2 |
| Body Large | 18px | 400 | 1.6 |
| Body Regular | 16px | 400 | 1.6 |
| Body Small | 14px | 400 | 1.6 |
| Caption | 12px | 400 | 1.4 |

**Monospace (for code):**
```
font-family: "SF Mono", Monaco, "Cascadia Code", Roboto Mono, Consolas, monospace;
```

### 2.3 Spacing System

**Base Unit:** 8px

**Spacing Scale:**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

**Usage:**
- **Padding:** md (16px) for most elements
- **Margin:** lg (24px) between sections
- **Gap:** sm (8px) for inline elements
- **Section Spacing:** 3xl (64px) vertical

### 2.4 Border Radius & Shadows

**Border Radius:**
- Buttons: 6px
- Cards: 8px
- Inputs: 6px
- Badges: 4px

**Shadows:**
- **Minimalist Approach:** No shadows
- **Alternative:** Subtle `0 1px 3px rgba(0,0,0,0.05)` for depth

### 2.5 Icons

**Style:** Minimalist, 2px stroke weight, 24px base size

**Icon Set:** Feather Icons or Heroicons (minimalist aesthetic)

**Usage:** Emojis for landing page (simple, universal), SVG for UI components

---

## 3. Component Library

### 3.1 Buttons

**Primary CTA Button (Teal)**
```css
Background: #0F9B8E
Text: White
Padding: 12px 24px
Border Radius: 6px
Font: 16px, 600 (Semibold)
Transition: 200ms ease
Hover: Background #0D8A7D (darken)
Focus: 2px outline #0F9B8E
```

**Secondary Button (Gray)**
```css
Background: #F5F5F5
Text: #0A0A0A
Padding: 12px 24px
Border Radius: 6px
Font: 16px, 600 (Semibold)
Hover: Background #E0E0E0
Focus: 2px outline #0F9B8E
```

**Button States:**
- **Default:** Full opacity
- **Hover:** Darker color
- **Active:** Slightly darker
- **Disabled:** 50% opacity, cursor not-allowed
- **Loading:** Show spinner

### 3.2 Input Fields

```css
Border: 1px solid #E0E0E0
Border Radius: 6px
Padding: 12px 16px
Font: 16px, 400
Placeholder: #808080
Transition: 200ms ease

Focus:
  Border Color: #0F9B8E
  Box Shadow: 0 0 0 3px rgba(15, 155, 142, 0.1)

Error:
  Border Color: #E74C3C
  Background: rgba(231, 76, 60, 0.05)
```

### 3.3 Cards

```css
Background: #FFFFFF
Border: 1px solid #F5F5F5
Border Radius: 8px
Padding: 24px
Transition: 200ms ease

Hover:
  Border Color: #0F9B8E
  Box Shadow: 0 1px 3px rgba(0,0,0,0.05)
```

### 3.4 Form Elements

**Label:**
```css
Font: 14px, 600
Color: #0A0A0A
Margin Bottom: 8px
```

**Help Text:**
```css
Font: 12px, 400
Color: #808080
Margin Top: 4px
```

**Error Message:**
```css
Font: 12px, 400
Color: #E74C3C
Margin Top: 4px
```

---

## 4. Layout Principles

**Grid System:** 12-column grid, 16px gutter

**Max Width:** 1200px (desktop), full width (mobile)

**Padding:**
- Desktop: 48px horizontal
- Tablet: 32px horizontal
- Mobile: 16px horizontal

**Section Spacing:** 64px vertical between major sections

**Container Widths:**
- Mobile: 100% - 32px padding
- Tablet: 750px
- Desktop: 1200px

---

## 5. Micro-Interactions

**Button Hover:** Smooth color transition (200ms)

**Input Focus:** Border color change + subtle background

**Form Submission:** 
- Button shows loading spinner
- On success: Show checkmark + success message
- On error: Show error message below form

**Accordion:**
- Smooth expand/collapse (300ms)
- Rotate arrow icon
- Only one open at a time

**Smooth Scrolling:**
- Duration: 500ms
- Easing: ease-in-out

---

## 6. Accessibility

**Contrast Ratio:** 4.5:1 minimum (WCAG AA)

**Focus States:** Visible 2px outline in Accent Teal

**Font Size:** Minimum 14px for body text

**Touch Targets:** Minimum 44px for buttons

**Semantic HTML:**
- Use `<nav>`, `<section>`, `<article>`, `<footer>`
- Use `<button>` for buttons, not `<div>`
- Use `<label>` for form labels

**ARIA Labels:**
- Add `aria-label` to icon buttons
- Add `aria-expanded` to accordion items
- Add `aria-invalid` to error inputs

**Keyboard Navigation:**
- Tab through all interactive elements
- Enter to activate buttons
- Arrow keys for accordion items

---

## 7. Responsive Design

**Breakpoints:**
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1199px
- Large Desktop: 1200px+

**Mobile-First Approach:**
- Start with mobile styles
- Add media queries for larger screens
- Ensure touch-friendly (44px+ targets)

**Grid Layouts:**
- Mobile: 1 column
- Tablet: 2 columns (where applicable)
- Desktop: 3-4 columns

---

## 8. Brand Voice & Tone

**Headlines:** Direct, benefit-focused, clear

**Body Copy:** Conversational but professional, action-oriented

**CTAs:** Action verbs, specific outcomes

**Error Messages:** Helpful, not blaming

**Examples:**

| Type | Example |
|------|---------|
| Headline | "Deine Kunden kaufen nur einmal? Das ändern wir." |
| Body | "Automatisierte KI-generierte E-Mails, SMS und Social Posts die Kunden zum Wiederkaufen bringen." |
| CTA | "Auf Warteliste setzen" |
| Error | "Bitte gib eine gültige E-Mail-Adresse ein." |

---

## 9. Design Assets Needed

- [ ] Logo (minimalist, monochrome)
- [ ] Favicon (16x16, 32x32, 180x180)
- [ ] Social media preview image (1200x630)
- [ ] Email header template
- [ ] Loading animations (spinner, skeleton)
- [ ] Success/Error illustrations (optional)
- [ ] Icon set (24px, 2px stroke)

---

## 10. CSS Variables

```css
:root {
  /* Colors */
  --color-black: #0A0A0A;
  --color-white: #FFFFFF;
  --color-teal: #0F9B8E;
  --color-teal-dark: #0D8A7D;
  --color-gray-light: #F5F5F5;
  --color-gray: #808080;
  --color-gray-border: #E0E0E0;
  --color-teal-light: #E0F7F5;
  --color-error: #E74C3C;

  /* Typography */
  --font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "SF Mono", Monaco, "Cascadia Code", Roboto Mono, Consolas, monospace;
  
  --font-size-h1: 48px;
  --font-size-h2: 32px;
  --font-size-h3: 24px;
  --font-size-body-lg: 18px;
  --font-size-body: 16px;
  --font-size-body-sm: 14px;
  --font-size-caption: 12px;

  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --line-height-tight: 1.2;
  --line-height-normal: 1.6;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;

  /* Transitions */
  --transition-fast: 200ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;
}
```

---

## 11. Dark Mode (Optional)

If dark mode is needed in future:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-black: #FFFFFF;
    --color-white: #0A0A0A;
    --color-gray-light: #1A1A1A;
    --color-gray-border: #333333;
  }
}
```

---

## 12. Design Checklist

- [ ] All colors use CSS variables
- [ ] All spacing uses CSS variables
- [ ] All typography uses CSS variables
- [ ] Buttons have hover/focus states
- [ ] Inputs have focus/error states
- [ ] Cards have hover states
- [ ] Mobile responsive (tested on 320px, 768px, 1024px)
- [ ] Accessibility (contrast, focus, ARIA)
- [ ] Performance (< 2s load time)
- [ ] Cross-browser tested

---

**Version:** 1.0
**Last Updated:** January 2026
**Status:** Ready for implementation
