# Sentriora SEO Documentation

## Overview
This document outlines the SEO implementation for the Sentriora pre-launch website, verification procedures, and manual steps required for search engine registration.

## 1. Keywords Researched

### Primary Keywords
- AI website security assessment
- Website security for small businesses
- Affordable website security assessment
- AI-powered vulnerability assessment
- Website security certification
- Website security badge
- Automated website security testing
- SaaS security assessment
- E-commerce website security
- Website vulnerability monitoring
- Website security assessment India
- Multi-agent AI cybersecurity
- Sentriora
- Sentriora OLYMPUS

### Long-tail Keywords
- Best AI security platform for small business
- How website security certification works
- Weekly website vulnerability scanning
- AI cybersecurity for e-commerce sites
- Sentriora early access registration

## 2. Pages Optimized

| Page | Title | Meta Description | H1 | Structured Data |
|------|-------|------------------|-----|-----------------|
| / | Sentriora — AI Website Security Assessment & Certification | Discover Sentriora, an upcoming AI-powered website security platform offering multi-agent assessments, weekly reassessments and publicly verifiable security certification. Join early access at ₹499/month. | Security Verified. Trust Earned. | Organization, WebSite |
| /methodology/ | OLYMPUS Intelligence System \| Sentriora Methodology | Discover Sentriora's OLYMPUS multi-agent intelligence system. Three specialized agents (ZEUS, ATHENA, HEPHAESTUS) working together for rigorous security assessment. | The OLYMPUS Intelligence System | WebPage |
| /certification/ | Security Certification \| Sentriora Standards | Sentriora's security certification framework with OLYMPUS three-agent assessment system. Transparent, rigorous standards — certification is earned. | Security Certification Framework | WebPage |
| /verify/demo/ | Verification Demo \| Sentriora Public Record | Sentriora security certification verification demo. See how the OLYMPUS three-agent assessment system evaluates websites for certification. | (Dynamic) | WebPage |
| /pricing/ | Pricing \| Sentriora Early Access | Sentriora founding customer pricing at ₹499/month. Includes OLYMPUS three-agent security analysis, weekly reassessments, and public certification. | Simple, Transparent Pricing | WebPage |
| /register/ | Join Early Access \| Sentriora AI Security Platform | Join Sentriora's early access program for AI-powered website security assessment and certification. Founding customer pricing at ₹499/month. No payment required today. | Join Early Access | WebPage |
| /registered/ | Successfully Registered \| Sentriora Early Access | Your Sentriora early access registration is confirmed. Founding customer pricing at ₹499/month. No payment required today. | Successfully Registered! | WebPage |
| /privacy/ | Privacy Notice \| Sentriora | Sentriora's pre-launch privacy notice. Information collected through early access registration, purpose of collection, data retention, and your rights. | Privacy Notice | WebPage (noindex) |
| /terms/ | Terms of Service \| Sentriora | Sentriora's pre-launch terms of service. Early access status, no payment obligation, authorization requirements, certification limitations, third-party AI disclosure. | Terms of Service | WebPage (noindex) |
| /resources/ | Resources \| Sentriora Security Knowledge | Professional security resources from Sentriora. Learn about website security, AI-powered assessments, certification, and best practices for small businesses. | Security Resources | WebPage |
| /resources/why-website-security-matters/ | Why Website Security Matters for Small Businesses \| Sentriora Resources | Understand the real risks facing small business websites and why proactive security assessment is a business imperative, not optional. | Why Website Security Matters for Small Businesses | Article |
| /resources/what-security-certification-means/ | What Website Security Certification Actually Means \| Sentriora Resources | Demystify security certification. Learn what it proves, what it doesn't guarantee, and how to evaluate certification claims. | What Website Security Certification Actually Means | Article |
| /resources/how-ai-security-assessments-work/ | How AI-Powered Security Assessments Work \| Sentriora Resources | Explore the mechanics of multi-agent AI security analysis and how it differs from traditional vulnerability scanning. | How AI-Powered Security Assessments Work | Article |
| /resources/why-weekly-reassessments-matter/ | Why Weekly Website Security Reassessments Matter \| Sentriora Resources | New vulnerabilities emerge daily. Understand why continuous reassessment is essential for maintaining security posture. | Why Weekly Website Security Reassessments Matter | Article |
| /resources/ecommerce-website-security-fundamentals/ | E-Commerce Website Security Fundamentals \| Sentriora Resources | Essential security practices for online stores handling customer data, payments, and personal information. | E-Commerce Website Security Fundamentals | Article |

## 3. Technical SEO Implementation

### Implemented
- ✅ sitemap.xml (16 URLs with priorities and changefreq)
- ✅ robots.txt (allows all, disallows /registered/, references sitemap)
- ✅ Canonical URLs on all pages (self-referencing)
- ✅ HTTPS-compatible URLs in all metadata
- ✅ Consistent trailing slashes
- ✅ 404.html page with navigation
- ✅ Proper HTML5 semantic structure
- ✅ Mobile-responsive design
- ✅ Core Web Vitals optimization (lightweight CSS/JS, optimized SVGs)

### Pending Manual Configuration (Netlify)
- [ ] Netlify custom headers for caching (already in `_headers`)
- [ ] Netlify form spam protection enabled
- [ ] Netlify branch deploys for staging

## 4. Structured Data

### Organization (Homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sentriora",
  "url": "https://sentriora.netlify.app/",
  "logo": "https://sentriora.netlify.app/favicon.svg",
  "sameAs": [],
  "description": "AI-powered website security assessment and certification platform for small businesses."
}
```

### WebSite (Homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Sentriora",
  "url": "https://sentriora.netlify.app/"
}
```

### Article (Resources pages)
Each resource page includes Article structured data with:
- headline, description, author (Organization), datePublished, dateModified

### BreadcrumbList
Implemented via semantic HTML nav structure

## 5. Social Sharing Optimization

### Open Graph (All Pages)
- og:title, og:description, og:url, og:type (website/article)
- og:image (to be added: branded 1200x630 preview image)

### Twitter Card (All Pages)
- twitter:card: summary_large_image
- twitter:title, twitter:description

### Action Required
Create branded social sharing image (1200x630px) at `/assets/images/og-default.png`

## 6. Search Engine Registration Procedures

### Google Search Console
1. Go to https://search.google.com/search-console
2. Add property: `https://sentriora.netlify.app`
3. Verify ownership via:
   - **HTML file upload**: Download verification file, place in `public/`, deploy
   - **DNS TXT record**: Add TXT record to domain DNS
   - **Google Analytics**: If GA4 configured
4. Submit sitemap: `https://sentriora.netlify.app/sitemap.xml`
5. Request indexing for key pages: `/`, `/methodology/`, `/certification/`, `/pricing/`, `/register/`, `/resources/`

### Bing Webmaster Tools
1. Go to https://www.bing.com/webmasters
2. Add site: `https://sentriora.netlify.app`
3. Verify ownership (same methods as Google)
4. Submit sitemap
5. Configure crawl settings

### Yandex Webmaster (Optional)
1. Go to https://webmaster.yandex.com
2. Add and verify site
3. Submit sitemap

## 7. Performance Targets

### Core Web Vitals Targets
- **LCP**: ≤ 2.5s
- **INP**: ≤ 200ms
- **CLS**: ≤ 0.1

### Lighthouse Targets
- Performance: ≥ 90
- Accessibility: ≥ 90
- Best Practices: ≥ 90
- SEO: ≥ 90

### Optimization Implemented
- Minimal CSS (single main.css + components.css)
- Single vanilla JS file
- Optimized inline SVGs (no external icon fonts)
- System font stack with Google Fonts preconnect
- No render-blocking third-party scripts
- Netlify CDN with automatic compression (Brotli/Gzip)

## 8. Content Strategy

### Resources Section (5 Articles Published)
1. Why Website Security Matters for Small Businesses
2. What Website Security Certification Actually Means
3. How AI-Powered Security Assessments Work
4. Why Weekly Website Security Reassessments Matter
5. E-Commerce Website Security Fundamentals

### Internal Linking Strategy
- Resources → Methodology, Certification, Pricing, Register
- Methodology → Register
- Certification → Verification Demo, Register
- Pricing → Register
- Homepage → All major pages

## 9. Remaining SEO Issues

| Issue | Priority | Status |
|-------|----------|--------|
| Open Graph default image missing | High | ⬜ Create `/assets/images/og-default.png` (1200x630) |
| Article structured data on resources | Medium | ⬜ Add JSON-LD Article markup |
| Google Search Console verification | High | ⬜ Manual step by founder |
| Bing Webmaster Tools verification | Medium | ⬜ Manual step by founder |
| XML sitemap submission to search engines | High | ⬜ After GSC/Bing verification |
| Core Web Vitals real-user monitoring | Medium | ⬜ Add web-vitals library (optional) |
| FAQ schema on homepage FAQ section | Low | ⬜ Add JSON-LD FAQPage |

## 10. AI Search Discoverability

Content optimized for AI-powered search:
- Clear entity definitions: "Sentriora is an AI-powered website security assessment platform"
- Structured explanations of OLYMPUS architecture (ZEUS, ATHENA, HEPHAESTUS)
- Explicit limitations and pre-launch status
- FAQ sections with direct Q&A format
- Educational resources with authoritative tone

## 11. Verification Checklist (Pre-Launch)

- [ ] All pages return 200 OK
- [ ] No broken internal links
- [ ] All canonical URLs correct
- [ ] Sitemap.xml validates
- [ ] Robots.txt accessible
- [ ] Structured data validates (Google Rich Results Test)
- [ ] Open Graph preview renders correctly (Facebook Sharing Debugger)
- [ ] Twitter Card renders correctly (Twitter Card Validator)
- [ ] Mobile usability passes (Google Mobile-Friendly Test)
- [ ] Lighthouse scores ≥ 90 (all categories)
- [ ] Netlify Forms functional
- [ ] GSC property verified
- [ ] Sitemap submitted to GSC
- [ ] Key pages indexed (check `site:sentriora.netlify.app`)

---

*This document should be updated as SEO improvements are implemented and search engine verification is completed.*