# Agent Handoff: Project Context & Instructions

## 🎯 Quick Start for Agents

Welcome! You've been assigned to work on the Shopify Nurturing App Landing Page project. This document will get you up to speed quickly.

### What is this project?

A landing page for a Shopify app that automates customer nurturing through AI-generated emails, SMS, and social media content. The goal is to collect email signups for a waitlist before the app launches.

### Current Status

- [x] Brand Identity & Design System created
- [x] Landing Page Copy written (German & English)
- [x] Business Model & Pricing defined
- [x] Market Research completed
- [ ] Landing Page Implementation (YOUR TASK)
- [ ] Form Backend Integration
- [ ] Analytics Setup
- [ ] Deployment

---

## 📚 Essential Documents

Read these in order:

1. **PROJECT_BRIEF.md** - Complete project overview, goals, and strategy
2. **BRAND_IDENTITY.md** - Design system, colors, typography, components
3. **LANDING_PAGE_COPY.md** - All copy in German and English
4. **BUSINESS_MODEL.md** - Pricing, profitability, financial projections
5. **TECHNICAL_SPECS.md** - Technical requirements and stack
6. **CLAUDE_CODE_PROMPT.md** - Super-prompt for implementation

---

## 🚀 Your Task

### If you're a Developer

**Build the landing page** using the provided specifications:

1. Read `BRAND_IDENTITY.md` for design system
2. Review `LANDING_PAGE_COPY.md` for all content
3. Use `TECHNICAL_SPECS.md` for technical requirements
4. Use `CLAUDE_CODE_PROMPT.md` to generate code with Claude Code
5. Test on mobile and desktop
6. Deploy to Vercel/Netlify/GitHub Pages

**Deliverables:**
- [ ] Fully responsive landing page
- [ ] German & English language toggle
- [ ] Working form with validation
- [ ] Success/error states
- [ ] Lighthouse score > 90
- [ ] Mobile-first design
- [ ] WCAG AA accessibility

### If you're an AI/Agent

**Use this workflow:**

1. **Understand the project** - Read PROJECT_BRIEF.md
2. **Review the design** - Study BRAND_IDENTITY.md
3. **Get the copy** - Use LANDING_PAGE_COPY.md
4. **Check technical specs** - Review TECHNICAL_SPECS.md
5. **Generate code** - Use CLAUDE_CODE_PROMPT.md with Claude Code
6. **Validate** - Test on mobile/desktop, check accessibility
7. **Deploy** - Follow DEPLOYMENT_GUIDE.md

---

## 🎨 Design System Quick Reference

### Colors
- **Primary Text:** #0A0A0A (Deep Black)
- **Background:** #FFFFFF (Pure White)
- **CTA/Accent:** #0F9B8E (Teal)
- **Secondary Text:** #808080 (Medium Gray)
- **Subtle BG:** #F5F5F5 (Light Gray)

### Typography
- **Font:** Inter (Google Fonts)
- **H1:** 48px, 700 weight
- **H2:** 32px, 600 weight
- **Body:** 16px, 400 weight

### Spacing
- **Base unit:** 8px
- **Section gap:** 64px
- **Element padding:** 16px
- **Button padding:** 12px 24px

### Components
- **Buttons:** 6px border-radius, teal background, 200ms transition
- **Inputs:** 6px border-radius, 1px border, focus state with teal
- **Cards:** 8px border-radius, 1px border, hover effect

---

## 📋 Landing Page Sections

The page has 11 sections in this order:

1. **Navigation** - Fixed header with language toggle
2. **Hero** - Problem statement + CTA
3. **Problem** - 3 pain point cards
4. **Solution** - 4 feature cards
5. **Social Proof** - 3 testimonials
6. **How It Works** - 4-step timeline
7. **Pricing** - 3 subscription tiers
8. **CTA** - Call-to-action before form
9. **Waitlist Form** - Email capture (Name + Email + Shop Name)
10. **FAQ** - 6 accordion items
11. **Footer** - Links and contact

---

## 🔧 Technical Stack

- **HTML5** (semantic)
- **CSS3** (custom, no frameworks)
- **Vanilla JavaScript** (no dependencies)
- **Google Fonts** (Inter)
- **Responsive:** Mobile-first
- **Deployment:** Vercel, Netlify, or GitHub Pages

---

## 📱 Responsive Breakpoints

- **Mobile:** 320px - 767px (1 column)
- **Tablet:** 768px - 1023px (2 columns)
- **Desktop:** 1024px+ (3-4 columns)

---

## ✅ Quality Checklist

Before considering the project complete:

- [ ] All 11 sections implemented
- [ ] German & English copy correct
- [ ] Language toggle working
- [ ] Form validation working
- [ ] Success/error states visible
- [ ] Mobile responsive (tested at 320px, 768px, 1024px)
- [ ] Desktop responsive (tested at 1200px+)
- [ ] Lighthouse score > 90
- [ ] Accessibility: WCAG AA
- [ ] Page load time < 2s
- [ ] No console errors
- [ ] Cross-browser tested (Chrome, Firefox, Safari, Edge)
- [ ] Form submission working (localStorage or API)

---

## 🚨 Common Issues & Solutions

### Issue: Form not submitting
**Solution:** Check browser console for errors. Ensure validation passes. Check if backend API is configured.

### Issue: Mobile layout broken
**Solution:** Check media queries. Ensure padding/margin scales correctly. Test at exact breakpoints.

### Issue: Language toggle not working
**Solution:** Check localStorage implementation. Ensure all copy is properly keyed. Verify event listeners.

### Issue: Low Lighthouse score
**Solution:** Optimize images, minify CSS/JS, lazy load elements, reduce unused CSS.

### Issue: Accessibility issues
**Solution:** Add ARIA labels, ensure focus states visible, check contrast ratios, use semantic HTML.

---

## 📞 Support & Questions

If you get stuck:

1. **Check the documentation** - Read the relevant .md file
2. **Review the design system** - Check BRAND_IDENTITY.md
3. **Check the copy** - Ensure you're using exact copy from LANDING_PAGE_COPY.md
4. **Test in browser** - Use browser dev tools to debug
5. **Ask for clarification** - Contact project lead if needed

---

## 🎯 Success Metrics

The project is successful when:

1. **Landing page is live** and accessible
2. **Email signups are captured** (form working)
3. **Design matches brand system** (colors, typography, spacing)
4. **Copy is accurate** (German & English)
5. **Mobile responsive** (works on all devices)
6. **Performance is good** (Lighthouse > 90)
7. **Accessibility is compliant** (WCAG AA)
8. **No bugs or errors** (console clean)

---

## 📊 Project Files Structure

```
CONTEXT/
├── PROJECT_BRIEF.md          ← Start here
├── AGENT_HANDOFF.md          ← You are here
├── BRAND_IDENTITY.md         ← Design system
├── LANDING_PAGE_COPY.md      ← All copy (DE & EN)
├── BUSINESS_MODEL.md         ← Pricing & financials
├── TECHNICAL_SPECS.md        ← Tech requirements
├── CLAUDE_CODE_PROMPT.md     ← Implementation prompt
├── MARKET_RESEARCH.md        ← Competitor analysis
├── API_SPECIFICATIONS.md     ← Form & integrations
└── DEPLOYMENT_GUIDE.md       ← How to deploy
```

---

## 🔄 Workflow

1. **Read** all documents in CONTEXT folder
2. **Understand** the project goals and design system
3. **Implement** the landing page using Claude Code
4. **Test** on mobile and desktop
5. **Validate** against quality checklist
6. **Deploy** to production
7. **Monitor** form submissions and analytics

---

## 💡 Pro Tips

- **Start with mobile** - Design mobile-first, then enhance for desktop
- **Use CSS variables** - Makes styling consistent and maintainable
- **Test early** - Don't wait until the end to test responsiveness
- **Validate forms** - Ensure email validation works before submission
- **Optimize images** - Use modern formats (WebP) with fallbacks
- **Lazy load** - Load images and components as needed
- **Minify assets** - Reduce CSS/JS file sizes
- **Monitor performance** - Use Lighthouse regularly

---

## 📝 Next Steps

1. Read PROJECT_BRIEF.md completely
2. Study BRAND_IDENTITY.md
3. Review LANDING_PAGE_COPY.md
4. Check TECHNICAL_SPECS.md
5. Use CLAUDE_CODE_PROMPT.md to generate code
6. Test and validate
7. Deploy

---

## 🎉 You're Ready!

You have all the information needed to build this landing page. The project is well-documented, the copy is ready, and the design system is defined.

**Let's build something great!**

---

**Version:** 1.0
**Last Updated:** January 2026
**Status:** Ready for agent assignment
