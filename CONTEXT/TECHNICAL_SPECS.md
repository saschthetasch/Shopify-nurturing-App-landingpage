# Technical Specifications

## 1. Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling (no frameworks)
- **JavaScript (ES6+)** - Vanilla, no dependencies
- **Fonts** - Google Fonts (Inter)

### Deployment
- **Vercel** (recommended)
- **Netlify** (alternative)
- **GitHub Pages** (alternative)

### No External Dependencies
- No jQuery
- No Bootstrap/Tailwind
- No build process needed
- Single HTML file (or separate CSS/JS)

---

## 2. File Structure

```
index.html          # Main HTML file
styles.css          # All styling
script.js           # All functionality
```

Or optionally:
```
index.html
css/
  ├── styles.css
  ├── variables.css
  └── responsive.css
js/
  ├── script.js
  ├── form.js
  └── language.js
assets/
  ├── images/
  └── icons/
```

---

## 3. HTML Structure

### Semantic HTML
- Use `<nav>` for navigation
- Use `<section>` for major sections
- Use `<article>` for content blocks
- Use `<footer>` for footer
- Use `<button>` for buttons (not `<div>`)
- Use `<label>` for form labels
- Use `<form>` for forms

### Meta Tags
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="AI-powered customer automation for Shopify stores">
<meta name="keywords" content="Shopify, automation, email marketing, customer retention">
<meta name="theme-color" content="#0F9B8E">
```

### Open Graph Tags (for social sharing)
```html
<meta property="og:title" content="[App Name] - Shopify Automation">
<meta property="og:description" content="Automatically generate personalized emails and social posts">
<meta property="og:image" content="/og-image.png">
<meta property="og:url" content="https://[domain].com">
```

---

## 4. CSS Architecture

### CSS Variables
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
  --font-size-h1: 48px;
  --font-size-h2: 32px;
  --font-size-h3: 24px;
  --font-size-body: 16px;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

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

### BEM Naming Convention
```css
/* Block */
.card { }

/* Element */
.card__title { }
.card__content { }

/* Modifier */
.card--featured { }
.card--error { }
```

### Mobile-First Media Queries
```css
/* Mobile first (320px+) */
.element { }

/* Tablet (768px+) */
@media (min-width: 768px) {
  .element { }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .element { }
}

/* Large Desktop (1200px+) */
@media (min-width: 1200px) {
  .element { }
}
```

---

## 5. JavaScript Functionality

### Form Validation
```javascript
function validateForm(formData) {
  // Validate name (not empty)
  if (!formData.name.trim()) {
    return { valid: false, error: "Name is required" };
  }

  // Validate email (proper format)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    return { valid: false, error: "Invalid email format" };
  }

  return { valid: true };
}
```

### Form Submission
```javascript
async function submitForm(event) {
  event.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    shopName: document.getElementById('shopName').value || null
  };

  const validation = validateForm(formData);
  if (!validation.valid) {
    showError(validation.error);
    return;
  }

  // Show loading state
  showLoading();

  try {
    // Store in localStorage (client-side)
    const existing = JSON.parse(localStorage.getItem('waitlist') || '[]');
    existing.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('waitlist', JSON.stringify(existing));

    // Or send to API (if backend available)
    // await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify(formData) });

    showSuccess();
  } catch (error) {
    showError("Something went wrong. Please try again.");
  }
}
```

### Language Toggle
```javascript
function toggleLanguage() {
  const currentLang = localStorage.getItem('language') || 'de';
  const newLang = currentLang === 'de' ? 'en' : 'de';
  
  localStorage.setItem('language', newLang);
  
  // Update all text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[newLang][key];
  });
  
  // Update language toggle button
  document.getElementById('langToggle').textContent = newLang === 'de' ? 'EN' : 'DE';
}
```

### Smooth Scrolling
```javascript
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
```

### Accordion
```javascript
document.querySelectorAll('.accordion__header').forEach(header => {
  header.addEventListener('click', function() {
    const content = this.nextElementSibling;
    const isOpen = content.style.display === 'block';
    
    // Close all other accordions
    document.querySelectorAll('.accordion__content').forEach(el => {
      el.style.display = 'none';
    });
    
    // Toggle current
    content.style.display = isOpen ? 'none' : 'block';
  });
});
```

---

## 6. Performance Requirements

### Page Load Time
- **Target:** < 2 seconds
- **Measure:** Use Lighthouse, PageSpeed Insights

### Lighthouse Scores
- **Performance:** > 90
- **Accessibility:** > 90
- **Best Practices:** > 90
- **SEO:** > 90

### Core Web Vitals
- **Largest Contentful Paint (LCP):** < 2.5s
- **First Input Delay (FID):** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.1

### Optimization Tips
- Minify CSS and JavaScript
- Lazy load images
- Use modern image formats (WebP with fallback)
- Remove unused CSS
- Defer non-critical JavaScript
- Use CSS variables instead of inline styles
- Cache static assets

---

## 7. Accessibility Requirements

### WCAG AA Compliance

**Color Contrast:**
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum

**Focus States:**
- Visible 2px outline in accent color
- Clear focus indicator on all interactive elements

**Keyboard Navigation:**
- Tab through all interactive elements
- Enter to activate buttons
- Arrow keys for accordion items
- Escape to close modals

**Semantic HTML:**
- Use proper heading hierarchy (H1 > H2 > H3)
- Use `<label>` for form inputs
- Use `<button>` for buttons
- Use `<nav>` for navigation

**ARIA Labels:**
```html
<button aria-label="Close menu">×</button>
<div aria-expanded="false" role="region">Content</div>
<input aria-invalid="false" aria-describedby="error-msg">
```

---

## 8. Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 9. Responsive Design

### Breakpoints
```css
/* Mobile: 320px - 767px */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px - 1199px */
/* Large Desktop: 1200px+ */
```

### Mobile-First Approach
1. Design for mobile (320px)
2. Add media queries for larger screens
3. Ensure touch-friendly (44px+ tap targets)
4. Test on real devices

### Responsive Images
```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description" loading="lazy">
</picture>
```

---

## 10. Form Handling

### Client-Side (localStorage)
```javascript
// Store form data in browser
const formData = { name, email, shopName, timestamp };
const existing = JSON.parse(localStorage.getItem('waitlist') || '[]');
existing.push(formData);
localStorage.setItem('waitlist', JSON.stringify(existing));
```

### Server-Side (API)
```javascript
// Send to backend API
const response = await fetch('/api/waitlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, shopName })
});
```

### Email Integration (Optional)
- Mailchimp API
- ConvertKit API
- SendGrid API
- Custom backend

---

## 11. Analytics Setup (Optional)

### Google Analytics
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Events to Track
- Page views
- Form submissions
- Language toggles
- CTA clicks
- Scroll depth

---

## 12. SEO Optimization

### Meta Tags
- Title tag (60 chars)
- Meta description (160 chars)
- Open Graph tags
- Twitter Card tags

### Structured Data
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "[App Name]",
  "description": "...",
  "url": "https://[domain].com"
}
</script>
```

### Sitemap
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://[domain].com/</loc>
    <lastmod>2026-01-18</lastmod>
  </url>
</urlset>
```

---

## 13. Security

### HTTPS
- All traffic must be HTTPS
- SSL certificate required

### CSRF Protection
- Add CSRF token to forms
- Validate on server

### Input Validation
- Validate on client and server
- Sanitize user input
- Escape output

### Privacy
- GDPR compliant
- Privacy policy required
- Clear data handling practices

---

## 14. Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
```bash
git push origin main
# Enable GitHub Pages in repository settings
```

---

## 15. Testing Checklist

- [ ] HTML validation (W3C)
- [ ] CSS validation (W3C)
- [ ] JavaScript console (no errors)
- [ ] Form validation (all cases)
- [ ] Language toggle (DE/EN)
- [ ] Mobile responsive (320px, 768px, 1024px)
- [ ] Desktop responsive (1200px+)
- [ ] Lighthouse score > 90
- [ ] Accessibility (WCAG AA)
- [ ] Cross-browser (Chrome, Firefox, Safari, Edge)
- [ ] Performance (< 2s load time)
- [ ] SEO (meta tags, structured data)

---

**Version:** 1.0
**Last Updated:** January 2026
**Status:** Ready for implementation
