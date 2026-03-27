# P0 Conversion, Series, and About Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the highest-priority conversion and content-ordering issues on the live site without breaking the current Astro content architecture.

**Architecture:** Keep Astro content collections as the source of truth, but add a thin site-level contact configuration so CTA surfaces can switch from placeholder email subscription to real private-channel entry points. Rework tutorial listing and homepage selection around explicit series metadata instead of publish date alone. Preserve the current page structure and visual language while making the main user journeys clearer.

**Tech Stack:** Astro 6, Astro content collections, Markdown content, static site output, Cloudflare Pages

---

### Task 1: Add site-level contact and trust configuration

**Files:**
- Modify: `src/data/site.ts`
- Modify: `src/components/SiteHeader.astro`
- Modify: `src/components/SubscribePanel.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/pages/about.astro`
- Modify: `src/components/ArticleFooterCTA.astro`

- [ ] Add a single site-level contact configuration object for the real primary CTA, secondary CTA, and trust/contact copy.
- [ ] Replace top-level “订阅更新” CTA usage with “联系我” style copy wired to the shared configuration.
- [ ] Keep newsletter UI available only as a secondary or fallback element until a real email flow exists.
- [ ] Update About page sections so real profile/contact data can be dropped in by editing one data file.
- [ ] Note the only remaining blocker: actual Xiaohongshu / Feishu / WeChat targets are still needed from the user.

### Task 2: Rebuild tutorial ordering around series instead of publish date

**Files:**
- Modify: `src/content.config.ts`
- Modify: `src/data/content.ts`
- Modify: `src/data/site.ts`
- Modify: `src/pages/tutorials.astro`
- Modify: `src/pages/index.astro`

- [ ] Extend tutorial frontmatter schema with explicit series metadata (`series`, `seriesOrder`, optional `featured`).
- [ ] Backfill tutorial Markdown frontmatter for existing EDM and CRO series articles.
- [ ] Add helpers that group and sort tutorials by series order instead of date when rendering the full library.
- [ ] Keep homepage selection curated so both EDM and CRO are visible at a glance.
- [ ] Preserve category filtering behaviour where it still makes sense.

### Task 3: Clean up high-confusion public placeholders

**Files:**
- Modify: `src/pages/courses.astro`
- Modify: `src/components/CourseCard.astro`
- Modify: `src/pages/about.astro`

- [ ] Remove misleading course price/status signals that imply purchasable products before launch.
- [ ] Tighten About copy so it no longer feels template-like even before real metrics are supplied.
- [ ] Keep the site honest about what is live now versus what is still being prepared.

### Task 4: Verify live-critical flows

**Files:**
- Verify: homepage, tutorials library, one EDM tutorial, one CRO tutorial, about, courses

- [ ] Run `npm run build`.
- [ ] Confirm generated homepage now surfaces both main content tracks.
- [ ] Confirm tutorial library order follows series sequence rather than reverse publish date.
- [ ] Confirm main CTA surfaces no longer dead-end on the inactive email form.
