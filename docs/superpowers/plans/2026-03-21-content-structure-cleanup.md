# Content Structure Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore the site to a clean, reviewable content-first state by fixing encoding-corrupted copy, finishing the resource/tutorial content architecture, and validating build plus preview.

**Architecture:** Keep Astro content collections as the source of truth for tutorials, resources, and courses, while simplifying public page flows around tutorials, resources, about, and subscribe. Public pages should read from shared data helpers and only expose courses as a placeholder until real paid content is ready.

**Tech Stack:** Astro 6, Astro content collections, Markdown content, static site output, `@astrojs/sitemap`

---

### Task 1: Clean shared site copy and collection helpers

**Files:**
- Modify: `src/data/site.ts`
- Modify: `src/data/content.ts`
- Modify: `src/content.config.ts`

- [ ] Restore all shared labels, navigation, FAQ copy, resource labels, and metadata to clean UTF-8 Chinese text.
- [ ] Align helper mappings so tutorial categories, resource types, and resource status badges render correctly.
- [ ] Keep the collection schema stable for tutorials/resources and keep courses available for placeholder routing.

### Task 2: Rewrite public page copy and page flow

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/pages/about.astro`
- Modify: `src/pages/tutorials.astro`
- Modify: `src/pages/resources.astro`
- Modify: `src/pages/faq.astro`
- Modify: `src/pages/subscribe.astro`
- Modify: `src/pages/courses.astro`
- Modify: `src/pages/tutorials/[slug].astro`
- Modify: `src/pages/courses/[slug].astro`

- [ ] Remove public-facing乱码 and keep homepage order focused on hero, tutorials, resources, about, and subscribe.
- [ ] Keep courses in a clear “筹备中” state without purchase-style expectations.
- [ ] Preserve tutorial detail CTA layers and tutorial list filtering.

### Task 3: Rewrite supporting components and markdown content

**Files:**
- Modify: `src/components/SiteHeader.astro`
- Modify: `src/components/SiteFooter.astro`
- Modify: `src/components/SectionHeading.astro`
- Modify: `src/components/SubscribePanel.astro`
- Modify: `src/components/TallyEmbed.astro`
- Modify: `src/components/ResourceCard.astro`
- Modify: `src/components/ArticleFooterCTA.astro`
- Modify: `src/content/tutorials/*.md`
- Modify: `src/content/resources/*.md`
- Modify: `src/content/courses/*.md`

- [ ] Replace corrupted component copy with clean text.
- [ ] Keep resource anchors and related links working.
- [ ] Rewrite seed Markdown so list pages and detail pages are immediately reviewable.

### Task 4: Finish SEO/build verification

**Files:**
- Modify: `astro.config.mjs`
- Modify: `package.json`
- Modify: `package-lock.json`
- Verify: local preview routes

- [ ] Install `@astrojs/sitemap`.
- [ ] Run `npm run build` and fix any regressions.
- [ ] Verify homepage, tutorials, resources, about, courses, and at least one tutorial detail page render successfully in local preview.
