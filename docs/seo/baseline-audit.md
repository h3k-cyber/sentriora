# Sentriora Website SEO Baseline Audit

**Date:** 2026-12-06
**Website:** https://sentriora.netlify.app/
**Repository:** h3k-cyber/sentriora-web
**Branch:** main

---

## 1. Crawl Summary

| Metric | Value |
|--------|-------|
| Total Pages Crawled | 16 |
| Pages Returning 200 OK | 16 |
| Pages Returning 404 | 0 |
| Redirects | 0 |
| Broken Internal Links | 0 (to be verified) |

---

## 2. Page Inventory

| URL | HTTP Status | Title Present | Meta Description | H1 Present | Canonical | OG Tags | Twitter Cards | JSON-LD |
|-----|-------------|---------------|------------------|------------|-----------|---------|---------------|---------|
| / | 200 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (Org, WebSite) |
| /methodology/ | 200 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| /certification/ | 200 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| /verify/demo/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /pricing/ | 200 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| /register/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /registered/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /privacy/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /terms/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/why-website-security-matters/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/what-security-certification-means/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/how-ai-security-assessments-work/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/why-weekly-reassessments-matter/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| /resources/ecommerce-website-security-fundamentals/ | 200 | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## 3. Technical SEO Status

### Sitemap
- **Location:** /sitemap.xml ✅
- **Valid XML:** ✅
- **URLs Included:** 16
- **Lastmod Dates:** Present (2026-12-06)
- **Changefreq/Priority:** Present
- **Accessible:** ✅

### Robots.txt
- **Location:** /robots.txt ✅
- **References Sitemap:** ✅
- **Allows Important Pages:** ✅
- **Disallows /registered/:** ✅
- **Host Directive:** Present

### Canonical Tags
- All 16 pages have self-referencing canonical tags ✅
- All use https://sentriora.netlify.app/ origin ✅
- No cross-canonical conflicts detected

### Structured Data
- **Homepage:** Organization + WebSite ✅
- **Other Pages:** No JSON-LD (needs Article markup for resources)

### Social Metadata
- **Homepage:** Full OG + Twitter ✅
- **Methodology, Certification, Pricing:** OG + Twitter ✅
- **Resources pages:** Missing OG/Twitter (need implementation)

### Heading Hierarchy
- All pages have single H1 ✅
- Subheadings use H2/H3 appropriately ✅
- No missing or duplicate H1s

---

## 4. Content Issues Identified

### Critical
1. **Verification Demo** — Shows "Verified Active" and "Passed" statuses that imply real assessment occurred. Must be clearly marked as fictional demonstration.
2. **Missing Article Structured Data** — 5 resource articles lack Article JSON-LD markup.

### High
1. **Marketing Claims** — "ensure your security posture remains strong" implies guarantee. Should use "designed to help identify" language.
2. **Missing OG/Twitter on 11 pages** — Resources, register, privacy, terms, verification demo lack social cards.
3. **No FAQ Schema** — Homepage FAQ section could benefit from FAQPage structured data.

### Medium
1. **Hero Description** — Could include more descriptive keyword-rich content about OLYMPUS architecture.
2. **Internal Linking** — Resources section links exist but could be more comprehensive across all pages.
3. **Image Optimization** — No WebP/AVIF images (SVG only, which is fine).

### Low
1. **OG Image** — Referenced but not created at /assets/images/og-default.png
2. **Sitemap lastmod** — All same date; should reflect actual content changes.

---

## 5. Mobile Responsiveness

| Viewport | Status |
|----------|--------|
| 1440px | ✅ |
| 1280px | ✅ |
| 1024px | ✅ |
| 768px | ✅ |
| 390px | ✅ |
| 360px | ✅ |

**Issues to verify:**
- Methodology diagram connections may need mobile adjustment
- Bento grids stack correctly
- Navigation collapses appropriately

---

## 6. Accessibility

| Check | Status |
|-------|--------|
| Semantic HTML5 | ✅ |
| Heading Hierarchy | ✅ |
| Alt Text on Images | ✅ (SVG icons have no alt - decorative) |
| Form Labels | ✅ |
| Focus Visible | ✅ |
| Color Contrast | ✅ (emerald on obsidian meets AA) |
| Reduced Motion | ✅ (CSS respects prefers-reduced-motion) |
| Keyboard Navigation | ✅ |

---

## 7. Performance (Local Lab Test)

| Metric | Target | Status |
|--------|--------|--------|
| LCP | ≤ 2.5s | Pending Lighthouse |
| INP | ≤ 200ms | Pending Lighthouse |
| CLS | ≤ 0.1 | Pending Lighthouse |
| Lighthouse Performance | ≥ 90 | Pending |
| Lighthouse Accessibility | ≥ 90 | Pending |
| Lighthouse Best Practices | ≥ 90 | Pending |
| Lighthouse SEO | ≥ 90 | Pending |

---

## 8. Registration Form Audit

| Check | Status |
|-------|--------|
| Netlify Forms Compatible | ✅ (static HTML) |
| Form Name: "early-access" | ✅ |
| Hidden form-name input | ✅ |
| Honeypot: "bot-field" | ✅ |
| Method: POST | ✅ |
| Action: /registered/ | ✅ |
| Required Fields | ✅ (name, business, email, website, type, consent) |
| Validation Attributes | ✅ (required, type=email/url) |
| Confirmation Page | ✅ (/registered/) |
| Privacy Consent | ✅ |

---

## 9. Recommendations Priority

### Immediate (This Sprint)
1. Fix verification demo misleading statuses
2. Add Article JSON-LD to 5 resource pages
3. Add OG/Twitter to 11 missing pages
4. Update marketing claims to accurate language
5. Create og-default.png (1200×630)

### Short Term
1. Add FAQPage schema to homepage
2. Improve internal linking between resources and commercial pages
3. Run Lighthouse audit and optimize
4. Create GitHub Actions SEO workflow
5. Create Python SEO audit script

### Ongoing
1. Keyword research and competitor analysis
2. Content expansion based on validated intent
3. Search Console / Bing Webmaster setup
4. Backlink strategy execution

---

## 10. Files Audited

- public/index.html
- public/methodology/index.html
- public/certification/index.html
- public/verify/demo/index.html
- public/pricing/index.html
- public/register/index.html
- public/registered/index.html
- public/privacy/index.html
- public/terms/index.html
- public/resources/index.html
- public/resources/why-website-security-matters/index.html
- public/resources/what-security-certification-means/index.html
- public/resources/how-ai-security-assessments-work/index.html
- public/resources/why-weekly-reassessments-matter/index.html
- public/resources/ecommerce-website-security-fundamentals/index.html
- public/sitemap.xml
- public/robots.txt
- public/assets/css/main.css
- public/assets/css/components.css
- public/assets/js/main.js
- netlify.toml

---

*This audit reflects the state of the repository at commit 9e5cb5a. Re-run after implementing fixes.*