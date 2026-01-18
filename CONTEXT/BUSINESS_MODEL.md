# Business Model: Shopify Nurturing App

## 1. Revenue Model

### Subscription Tiers

| Tier | Monthly Price | Annual Price | Included Credits | Target Customers | Monthly Usage |
|------|---------------|--------------|------------------|------------------|---------------|
| **Starter** | $29 | $290 (save $58) | 250 | Small shops (30-50 orders) | 210 messages |
| **Professional** | $79 | $790 (save $158) | 1,000 | Medium shops (100-200 orders) | 770 messages |
| **Business** | $199 | $1,990 (save $398) | 5,000 | Large shops (400-1,000 orders) | 3,840 messages |
| **Enterprise** | Custom | Custom | 20,000+ | Enterprise (1,000+ orders) | 10,000+ messages |

### Add-On Revenue

- **Overage Credits:** $0.06-0.15 per credit (depending on tier)
- **Annual Billing Discount:** 20% discount encourages annual commitment
- **Premium Support:** $99/month for priority support (Enterprise tier)

### Revenue Per Customer

| Tier | Monthly Revenue | Annual Revenue | % of Customer Base |
|------|-----------------|-----------------|-------------------|
| Starter | $29 | $348 | 60% |
| Professional | $79 | $948 | 30% |
| Business | $199 | $2,388 | 8% |
| Enterprise | $499+ | $5,988+ | 2% |

**Blended Average Revenue Per User (ARPU):** $70/month

---

## 2. Cost Structure

### LLM API Costs (with Caching)

**Using Gemini Direct (2.5 Flash-Lite):**
- Input tokens: $0.05/1M
- Output tokens: $0.20/1M
- With 90% caching: Effective cost $0.00001 per message

**Cost per Tier:**

| Tier | Monthly Credits | Cost per Message | Monthly LLM Cost |
|------|-----------------|------------------|------------------|
| Starter | 250 | $0.00001 | $0.0025 |
| Professional | 1,000 | $0.00001 | $0.01 |
| Business | 5,000 | $0.00001 | $0.05 |
| Enterprise | 20,000 | $0.00001 | $0.20 |

**LLM costs are negligible (< 0.01% of revenue)**

### Fixed Costs (Monthly)

| Category | Estimated Cost | Notes |
|----------|-----------------|-------|
| **Infrastructure** | $500-1,000 | Servers, databases, CDN |
| **Shopify App Fees** | $0 (revenue share) | 30% of revenue to Shopify |
| **Payment Processing** | 2.9% + $0.30 | Stripe fees |
| **Support & Operations** | $500-1,000 | Customer support, ops |
| **Marketing** | $1,000-2,000 | Ads, content, etc. |
| **Salaries** | $3,000-5,000 | Founder/team (part-time initially) |
| **Tools & Services** | $300-500 | Analytics, monitoring, etc. |
| **Total Fixed Costs** | $5,300-10,300 | Scales with growth |

### Variable Costs

- **Shopify Revenue Share:** 30% of subscription revenue
- **Payment Processing:** 2.9% + $0.30 per transaction
- **LLM Costs:** < 0.01% of revenue (negligible)

---

## 3. Unit Economics

### Per Customer Profitability

**Starter Tier ($29/month):**
- Gross Revenue: $29.00
- Shopify Fee (30%): -$8.70
- Payment Processing (2.9% + $0.30): -$1.14
- LLM Costs: -$0.0025
- **Net Revenue:** $18.86
- Allocated Fixed Costs: -$5.30
- **Profit per Customer:** $13.56/month

**Professional Tier ($79/month):**
- Gross Revenue: $79.00
- Shopify Fee (30%): -$23.70
- Payment Processing (2.9% + $0.30): -$2.59
- LLM Costs: -$0.01
- **Net Revenue:** $52.70
- Allocated Fixed Costs: -$5.30
- **Profit per Customer:** $47.40/month

**Business Tier ($199/month):**
- Gross Revenue: $199.00
- Shopify Fee (30%): -$59.70
- Payment Processing (2.9% + $0.30): -$6.07
- LLM Costs: -$0.05
- **Net Revenue:** $133.18
- Allocated Fixed Costs: -$5.30
- **Profit per Customer:** $127.88/month

---

## 4. Break-Even Analysis

### Break-Even Point

**Fixed Costs:** $7,800/month (conservative estimate)
**Average Profit per Customer:** $40/month (blended)

**Break-Even Customers = $7,800 / $40 = 195 customers**

With realistic customer acquisition:
- Month 1-2: 20-30 customers (via Product Hunt, Twitter)
- Month 3: 50-75 customers (word of mouth)
- Month 4: 100-150 customers (marketing)
- Month 5: 150-200 customers (momentum)
- **Month 6: Break-even achieved**

---

## 5. Financial Projections

### Year 1 Projection

**Conservative Scenario:**

| Month | Customers | MRR | LLM Costs | Fixed Costs | Profit |
|-------|-----------|-----|-----------|------------|--------|
| 1 | 10 | $700 | $0.05 | $7,800 | -$7,100 |
| 2 | 25 | $1,750 | $0.15 | $7,800 | -$6,050 |
| 3 | 50 | $3,500 | $0.30 | $7,800 | -$4,300 |
| 4 | 100 | $7,000 | $0.60 | $8,000 | -$1,000 |
| 5 | 150 | $10,500 | $0.90 | $8,000 | $2,500 |
| 6 | 200 | $14,000 | $1.20 | $8,000 | $6,000 |
| 7-12 | 300-400 | $21,000-28,000 | $1.50-2.00 | $8,000-9,000 | $13,000-19,000 |

**Year 1 Total Profit:** $38,250 (after month 6 break-even)

### Year 2 Projection

**Growth Scenario (50% monthly growth after month 6):**

| Period | Customers | MRR | Profit |
|--------|-----------|-----|--------|
| H1 | 600 | $42,000 | $38,000 |
| H2 | 1,000 | $70,000 | $62,000 |

**Year 2 Total Profit:** $108,000

### Year 3 Projection

**Mature Scenario (30% monthly growth):**

| Period | Customers | MRR | Profit |
|--------|-----------|-----|--------|
| H1 | 1,500 | $105,000 | $99,000 |
| H2 | 2,000 | $140,000 | $132,000 |

**Year 3 Total Profit:** $259,500

### 3-Year Total

| Metric | Value |
|--------|-------|
| Year 1 Profit | $38,250 |
| Year 2 Profit | $108,000 |
| Year 3 Profit | $259,500 |
| **3-Year Total** | **$405,750** |

---

## 6. Customer Acquisition Strategy

### Channels

| Channel | Cost per Acquisition | Expected Volume | Timeline |
|---------|----------------------|-----------------|----------|
| **Product Hunt** | $0 (organic) | 100-200 | Week 1 |
| **Twitter/X** | $0 (organic) | 50-100 | Ongoing |
| **Email Network** | $0 (organic) | 30-50 | Week 1 |
| **Paid Ads (Google)** | $10-20 | 50-100/month | Month 2+ |
| **Paid Ads (Facebook)** | $5-15 | 50-100/month | Month 2+ |
| **Content Marketing** | $0 (organic) | 20-50/month | Month 3+ |
| **Affiliate Program** | $5-10 per signup | 20-50/month | Month 3+ |
| **Word of Mouth** | $0 (organic) | 50-100/month | Month 3+ |

### Customer Acquisition Cost (CAC)

**Blended CAC:** $15-25 per customer
**Payback Period:** 1-2 months (with $40/month profit per customer)
**LTV:CAC Ratio:** 10:1 (excellent)

---

## 7. Pricing Strategy

### Launch Pricing (MVP Phase)

**Aggressive pricing to drive early adoption:**

| Tier | Launch Price | Final Price | Discount |
|------|--------------|------------|----------|
| Starter | $24.99 | $29 | -14% |
| Professional | $69.99 | $79 | -11% |
| Business | $179.99 | $199 | -10% |

**Rationale:** Lower prices to validate product-market fit and build user base.

### Scale Pricing (After 6 months)

After reaching 200-300 customers and validating PMF:

| Tier | Price | Increase |
|------|-------|----------|
| Starter | $29 | +16% |
| Professional | $79 | +13% |
| Business | $199 | +11% |

**Rationale:** Increase prices based on proven value.

### Maturity Pricing (After 12 months)

After reaching 1,000+ customers:

| Tier | Price | Increase |
|------|-------|----------|
| Starter | $39.99 | +38% |
| Professional | $99.99 | +27% |
| Business | $249.99 | +26% |

**Rationale:** Premium pricing based on market position and proven ROI.

---

## 8. Profitability Scenarios

### Scenario A: Conservative (100 customers)

| Metric | Value |
|--------|-------|
| Total MRR | $7,000 |
| Total Costs | $1,820 |
| Monthly Profit | $5,180 |
| Annual Profit | $62,160 |

### Scenario B: Growth (500 customers)

| Metric | Value |
|--------|-------|
| Total MRR | $35,000 |
| Total Costs | $3,500 |
| Monthly Profit | $31,500 |
| Annual Profit | $378,000 |

### Scenario C: Scale (2,000 customers)

| Metric | Value |
|--------|-------|
| Total MRR | $140,000 |
| Total Costs | $8,000 |
| Monthly Profit | $132,000 |
| Annual Profit | $1,584,000 |

---

## 9. Key Financial Metrics

| Metric | Target | Notes |
|--------|--------|-------|
| **Gross Margin** | 70%+ | After Shopify fees & payment processing |
| **Net Margin** | 50%+ | After all costs |
| **CAC Payback Period** | 1-2 months | Very fast |
| **LTV:CAC Ratio** | 10:1+ | Excellent |
| **Monthly Churn Rate** | < 5% | Target |
| **Annual Churn Rate** | < 40% | Target |
| **MRR Growth** | 20-30%/month | Year 1 target |
| **Customer Retention** | > 60% | Year 1 target |

---

## 10. Funding & Runway

### Bootstrap Scenario (No external funding)

**Initial Investment Needed:** $5,000-10,000
- Domain, hosting, legal setup
- Marketing collateral
- Initial operations

**Runway:** 2-3 months (until break-even)

**Recommendation:** Bootstrap initially, raise Series A after reaching $50k MRR.

---

## 11. Exit Scenarios

### Acquisition Targets

- **Klaviyo** - Email marketing leader ($9.5B valuation)
- **Yotpo** - E-commerce platform ($1.5B valuation)
- **Shopify** - Direct acquisition
- **HubSpot** - CRM leader ($15B valuation)

### Acquisition Multiples

- **SaaS companies:** 5-10x ARR
- **At $2M ARR:** $10-20M acquisition price
- **At $5M ARR:** $25-50M acquisition price

---

## 12. Risk Factors & Mitigation

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **Low conversion rate** | High | A/B test landing page, optimize copy |
| **High churn rate** | High | Focus on customer success, onboarding |
| **LLM API costs increase** | Medium | Diversify providers, use caching |
| **Shopify API changes** | Medium | Monitor Shopify updates, maintain flexibility |
| **Competitor entry** | Medium | Build strong brand, focus on quality |
| **Market saturation** | Low | Expand to other platforms (WooCommerce, etc.) |

---

## 13. Key Assumptions

1. **Average customer lifetime:** 24 months
2. **Churn rate:** 5% monthly (95% retention)
3. **Upsell rate:** 15% of customers upgrade tiers
4. **LLM costs:** Remain < 1% of revenue
5. **CAC:** $15-25 per customer
6. **Conversion rate:** 5-10% of landing page visitors
7. **Market size:** 2M+ Shopify stores

---

## 14. Success Metrics

| Milestone | Target | Timeline |
|-----------|--------|----------|
| Landing page live | - | Week 1 |
| 100 email signups | - | Week 2 |
| 500 email signups | - | Month 1 |
| 1,000 email signups | - | Month 1 |
| Beta launch | 50 customers | Month 2 |
| Break-even | 200 customers | Month 6 |
| $10k MRR | 400 customers | Month 9 |
| $50k MRR | 1,500 customers | Month 18 |

---

**Version:** 1.0
**Last Updated:** January 2026
**Status:** Ready for implementation
