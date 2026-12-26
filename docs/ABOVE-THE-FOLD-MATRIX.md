# EXFCT Website - Above-the-Fold Alignment Matrix

## 🎯 DECISION: All Above-the-Fold Content is CENTERED

### Rationale:
- Creates a strong, focused first impression
- Aligns with the brand's authoritative positioning
- Provides visual consistency across all pages
- Works well with the sacred Tier 1 brand bar (EXFCT wordmark)

---

## 📊 ABOVE-THE-FOLD STANDARD

### Structure (All Pages):
```
┌─────────────────────────────────────────────────────────┐
│                    TOP BAR (Tier 1)                        │
│  ┌─────────────────────────────────────────────────┐   │
│  │  EXFCT Wordmark (left-aligned, sacred)             │   │
│  └─────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                    SUB-BAR (Tier 2)                       │
│  ┌─────────┬─────────────────┬─────────────────────┐   │
│  │ SYSTEM   │    [Dynamic]     │   DECK/EXEC or       │   │
│  │ CONSOLE  │   Slide Counter  │   EXPRESS/PLANS       │   │
│  └─────────┴─────────────────┴─────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                    ABOVE-THE-FOLD                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                    CENTERED                           │   │
│  │  ┌───────────────────────────────────────────┐  │   │
│  │  │              EYEBROW (Gold)                   │  │   │
│  │  │           "The Global Patchwork"              │  │   │
│  │  └───────────────────────────────────────────┘  │   │
│  │  ┌───────────────────────────────────────────┐  │   │
│  │  │              HEADER (White)                  │  │   │
│  │  │           "Explore the Jurisdictions"        │  │   │
│  │  └───────────────────────────────────────────┘  │   │
│  │  ┌───────────────────────────────────────────┐  │   │
│  │  │              SUBTITLE/INTRO                 │  │   │
│  │  │    "EU AI Act. US federal rules..."          │  │   │
│  │  └───────────────────────────────────────────┘  │   │
│  │  ┌───────────────────────────────────────────┐  │   │
│  │  │              PRIMARY CTA                    │  │   │
│  │  │    [Calculate Your Risk] [Access Feed]      │  │   │
│  │  └───────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                    BELOW-THE-FOLD                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                    LEFT-ALIGNED                     │   │
│  │  ┌─────────────────────┬─────────────────────┐  │   │
│  │  │  Column 1:           │  Column 2:           │  │   │
│  │  │  Primary Content     │  - Related Links     │  │   │
│  │  │  - What It Is        │  - News Feed         │  │   │
│  │  │  - Overview          │  - More Resources    │  │   │
│  │  │  - Features          │  - Recent Events     │  │   │
│  │  │  - Use Cases         │  - Recommended Reading│  │   │
│  │  └─────────────────────┴─────────────────────┘  │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## 📋 PAGE-BY-PAGE MATRIX

### ✅ Already Centered (No Changes Needed):
- `/` (Home) - SplitSlider is centered
- `/jurisdictions` - JurisdictionsHero is centered
- `/product` - ProductDossier header is centered
- `/plans` - Pricing page header is centered

### ⚠️ Needs Centering:
- `/architecture` - Currently left-aligned
- `/changelog` - Currently left-aligned
- `/commit` - Currently left-aligned
- `/composer` - Currently left-aligned
- `/evidence-docket` - Currently left-aligned
- `/exposure` - Currently left-aligned
- `/founder-pass` - Currently left-aligned
- `/roadmap` - Currently left-aligned
- `/safe-harbor` - Currently left-aligned
- `/vision` - Currently left-aligned
- `/white-label` - Currently left-aligned
- `/zero-contact` - Currently left-aligned

### 🎯 Action Items:
1. Update all above-the-fold sections to use `text-align: center` and `mx-auto`
2. Standardize header hierarchy:
   - Eyebrow: `.exfct-eyebrow` (gold, centered)
   - Main Header: `.exfct-header-xl` (white, centered)
   - Subtitle: `.exfct-body-lg` (white/70%, centered)
   - CTA Buttons: `.exfct-btn` (centered)

---

## 📄 BELOW-THE-FOLD STANDARD

### Structure:
```css
/* Single column (default) */
.section {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: left; /* Below-fold is LEFT-ALIGNED */
}

/* Two column layout (optional) */
.two-column {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
}

/* Column 1: Primary content */
.column-primary {
  /* Main content goes here */
}

/* Column 2: Sidebar (news, resources, related links) */
.column-sidebar {
  /* Secondary content: news feed, more resources, etc. */
}
```

### Sidebar Content Ideas:
- **News Feed**: Recent blog posts, announcements
- **More Resources**: Related whitepapers, industry briefs
- **Recommended Reading**: Curated list of relevant content
- **Recent Events**: Webinars, workshops
- **Quick Links**: Important pages for this section

---

## 🎨 CSS CLASSES FOR STANDARDIZATION

### Above-the-Fold (Centered):
```css
.exfct-hero {
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
}
```

### Below-the-Fold (Left-Aligned):
```css
.exfct-section {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: left;
}

.exfct-section-two-col {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}
```

---

## ✅ IMPLEMENTATION CHECKLIST

- [ ] Standardize all above-the-fold sections to CENTERED
- [ ] Standardize all below-the-fold sections to LEFT-ALIGNED
- [ ] Add optional two-column layout for below-the-fold
- [ ] Update SubBar to show EXPRESS/PLANS on static pages
- [ ] Decide on breadcrumbs: all pages or none
- [ ] Create sidebar content for key pages (news, resources, links)

---

## 📊 RECOMMENDATION: Breadcrumbs

**Decision: KEEP on Resource Pages Only**

### Rationale:
- Resource pages (blog, whitepapers, industry) benefit from breadcrumb navigation
- 70 pages is a lot, but most are content pages that need navigation aids
- Non-resource pages (product, plans, contact) don't need breadcrumbs
- Keeps the UI clean while providing value where needed

### Implementation:
- Keep breadcrumbs on `/resources/*` pages
- Remove from all other pages
- OR: Add to all pages for consistency (recommended for 70-page site)

**Final Recommendation: Add breadcrumbs to ALL pages for consistency**
- 70 pages is large enough to benefit from breadcrumbs everywhere
- Provides better UX and SEO
- Consistent with enterprise-grade positioning
