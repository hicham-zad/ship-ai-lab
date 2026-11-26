# PCOS SEO plan (2026-11-13)

## Where we are (GSC, pulled 2026-11-13, data to Nov 10)

- Lifetime: **52 impressions, 0 clicks** across all /pcos pages. GSC data ends on Nov 10, the day the 23 guides went live, so we have **no read on the guides yet**.
- Only real signal: `/pcos/late-period-check` at #42–96 for "pcos period late", "pcos period delay", "pcos late period or pregnant". Landing `/pcos` sits at #3 on 3 impressions (brand-like).
- Index status (URL Inspection API, 38 sitemap URLs):
  - Indexed: 20 (landing, all old feature pages, cysterhood/pal/polly alternatives, do-i-have-pcos-quiz, is-pcos-genetic, pcos-new-name-pmos, pcos-vs-endometriosis, pcos-facial-hair, getting-pregnant-with-pcos)
  - Discovered, not indexed: homa-ir-calculator, lh-fsh-ratio-calculator, ferriman-gallwey-score, endometriosis-quiz, best-diet-for-pcos, adenomyosis-vs-fibroids
  - Crawled, not indexed: endometriosis-flare-up
  - Unknown to Google: best-pcos-apps, free-androgen-index-calculator, pcos-hair-loss, pcos-pregnancy-test, period-blood-clots, period-every-2-weeks, polycystic-ovaries-meaning, pattern-insights, support
- Structural problems: YMYL health content on an agency domain, author = "Ship AI Solutions LLC", one global `PCOS_GUIDES_UPDATED` date, no hero images, landing links 30+ pages in two flat grids, 12 feature pages target queries nobody searches.

SERP reads (2026-11-13):
- "best pcos tracker app": App Store listings + thin listicles (floriva-web.pages.dev, appshunter.io, healthify.nz). Beatable with a real comparison.
- "pcos period late": premom.com, healthifyme, cloudninecare ("how long can pcos delay your period"), NHS, Cleveland Clinic. The long-tail ones are weak blogs.

## Phase 0: get indexed (do first, no new pages)

1. Resubmit sitemap via API; IndexNow for all /pcos URLs.
2. Manual "Request indexing" in GSC UI for the 9 unknown URLs (user, ~10/day).
3. Contextual links from indexed pages to unindexed ones:
   - late-period-check → pcos-pregnancy-test, period-every-2-weeks, period-blood-clots
   - do-i-have-pcos-quiz → homa-ir, lh-fsh, free-androgen-index, ferriman-gallwey
   - pcos-vs-endometriosis → endometriosis-quiz, endometriosis-flare-up, adenomyosis-vs-fibroids
   - pcos-pal / polly / cysterhood alternatives → best-pcos-apps
   - pcos-facial-hair ↔ pcos-hair-loss ↔ ferriman-gallwey
4. Thin feature pages with no query (bloom-streak-plant, monthly-recap-card, pattern-insights, private-no-account): **decision needed** — noindex or fold into the landing, to raise the indexed-quality ratio.

Gate: no new pages until ≥80% of sitemap URLs are indexed.

## Phase 1: landing page (/pcos)

Target cluster: "pcos tracker app", "pcos app", "best app for pcos", "free pcos app", "pcos period tracker", "endometriosis tracker app".

1. Hero: keep H1 phrase. Add one line on what's different (free log, no account, endo too) and "PCOS (now called PMOS)" mention.
2. **Comparison table** vs PCOS Pal, Polly, Cysterhood, Flo, Clue: price, account required, endometriosis, food scanner, doctor PDF, data stays on phone. Prices re-read from store listings on build day. Each row links to the alternative page. This is what the "best pcos app" SERP lacks.
3. **Tools hub grouped by intent** instead of one flat grid: Calculators & quizzes / Periods / PCOS symptoms / Fertility / Endometriosis / App comparisons. Move it above the feature grid; feature grid goes lower and shorter.
4. **FAQ + FAQPage schema**: Is there a free PCOS app? Best app for PCOS? Can an app tell me if I have PCOS (→ quiz)? Does it track endometriosis? Is my data private? Is there an iPhone version?
5. **Who makes this** block: named person, how pages are sourced (2023 International PCOS Guideline, NICE, NHS), update policy. Same author on guides.
6. Schema: add BreadcrumbList + ItemList of tools. Check LCP (3 phone PNGs in hero), convert to webp if heavy.

## Phase 2: make guide pages rankable (template-level, GuidePage.tsx + guides.ts)

1. **Answer box** at top (40–60 words) answering the target query directly, for snippets/AI overviews.
2. **Info hero image** per page that answers the query in the picture (the Sober Girl pattern), keyword filename, ImageObject in JSON-LD, same image as OG.
3. **Per-page dateModified** + visible "Updated" and a named author (Person) instead of the LLC.
4. **Topic-tied app CTA** mid-page (e.g. hair-loss page → "track hair shedding days and take it to your doctor"), not just store badges at the bottom.
5. Read each page's SERP again and add the 1–2 sections the top 3 cover that we don't (SERP-first rule). Start with the 11 indexed guides.
6. Run check-meta style checks: description 70–155, one H1, title ≤60.

## Phase 3: double down on GSC (recheck ~2026-12-01, then every 2 weeks)

- Extend `scripts/gsc-watch.py` with a `--section pcos` filter.
- Rules per page: #8–20 → add sections/FAQs for its exact queries; #20–50 with impressions → build siblings; indexed 4+ weeks with 0 impressions → rework or merge.
- Known sibling now: **"how long can pcos delay your period"** (SERP = healthifyme, cloudninecare blogs) next to late-period-check, plus strengthen "pcos late period or pregnant" via pcos-pregnancy-test.
- Backlog (only after the gate): lean PCOS, PCOS weight gain, PCOS fatigue, AMH levels by age chart, PCOS blood test checklist, foods to avoid with PCOS.

## Phase 4: authority

- Play listing website field → /pcos (and App Store when live).
- Pinterest pins of the info heroes / calculators (worked for other sites).
- Longer term decision: own domain for the app vs staying on shipailab.com (YMYL on an agency domain caps rankings).

## Progress log

- 2026-11-13: Phase 0 step 3 (contextual links) and Phase 1 (landing) done locally.
- 2026-11-13: Phase 2 items 1, 3, 4 done locally. `data/pcos/answers.ts` holds an answer box (35-50 words, only facts already on the page) + topic CTA + optional per-page `updated` for all 23 guides and 2 features (late-period-check, endometriosis-pain-tracker). GuidePage/FeaturePage render it under the lede, show "By Hicham Zaidi, maker of PCOS & Endo Tracker · Updated <date>", and JSON-LD author is now a Person (`PCOS_AUTHOR_LD` in features.ts) with dateModified + image. Typecheck/lint clean, checked on next dev. Not deployed.
- Left in Phase 2: info hero images (item 2) and per-page SERP re-reads (item 5, start with the 11 indexed guides).
- 2026-11-13: SERP re-read (item 5) for 6 indexed guides. Added: is-pcos-genetic → "Genes are not the whole story", "Men can carry PCOS genes too" (UK Biobank 176,360 men), 2025 Nat Genet multi-ancestry GWAS mention, FAQ "Can men carry PCOS genes?"; getting-pregnant-with-pcos → "When to see a fertility specialist" (ASRM 2023 12/6 months; ASRM 2026 no-delay rule, cycles <25/>35 days) + FAQ. Both dated 2026-11-13 via answers.ts. pcos-vs-endometriosis, pcos-new-name-pmos, do-i-have-pcos-quiz already cover what the top results cover. pcos-facial-hair: SERP mentions eflornithine cream and electrolysis, which we don't; add only after checking the 2023 guideline text. Next: the remaining indexed pages (late-period-check, competitor alternatives).
- 2026-11-13: pcos-facial-hair: read the 2023 guideline text (eflornithine and electrolysis are NOT in it, so not added). Added laser points from rec 4.8.4-4.8.5 (blond/grey/white hair, COCP + laser, low fluence, IPL, no evidence for home IPL kits), spironolactone 25-100 mg note (4.6.5), FAQ on home IPL. late-period-check already matches the SERP (test first, 45+ days, 3 months no period → doctor). Next: competitor alternative pages (prices re-check is outward reading only).
- 2026-11-13: Phase 2 item 2 started. Info images (1200x900 webp, keyword filenames) for 5 tool pages: homa-ir, lh-fsh, free-androgen-index, ferriman-gallwey, period-blood-clots. Generator scripts/generate-pcos-info.mjs (numbers copied from each page), data in data/pcos/info-images.ts. Shown under the answer box with alt + figcaption, ImageObject in Article JSON-LD, <image:image> in sitemap. Sitemap PCOS lastmod now per page (answers.ts `updated`, else 2026-11-10). OG share cards unchanged. Next images: late-period-check (cycle timeline), pcos-vs-endometriosis (side by side), do-i-have-pcos-quiz (3 criteria), period-every-2-weeks, best-pcos-apps (comparison).
- 2026-11-13: info images batch 2: late-period-check (timeline; FeaturePage now supports info images in its own section), pcos-vs-endometriosis, do-i-have-pcos-quiz (irregular-cycle rules), period-every-2-weeks (FIGO limits). 9 images in sitemap. best-pcos-apps skipped on purpose: prices in an image go stale. Remaining candidates: pcos-pregnancy-test, endometriosis-quiz, polycystic-ovaries-meaning, adenomyosis-vs-fibroids, is-pcos-genetic.
- 2026-11-13: info images batch 3: pcos-pregnancy-test, endometriosis-quiz, polycystic-ovaries-meaning, adenomyosis-vs-fibroids. 13 pages now have an info image.
- 2026-11-13: audit of all 39 PCOS sitemap URLs on dev: all indexable, canonical correct, 1 H1, descriptions 70-155, FAQPage on all guides/features. 12 metaTitles over 60 chars shortened (keyword kept first).
