# Sober Girl programmatic SEO opportunities (2026-10-19)

Which keyword families repeat one pattern across many searches, so a single template (with real per-page data) can capture them? All of them are app-intent: the searcher is counting days or marking a milestone, which is exactly what Sober Girl does.

**Sources:**
- Google Ads Keyword Planner via ElixRank (free; US volumes), raw data in `docs/data/sobergirl-pseo-families-keyword-planner-2026-10-19.json`.
- Keyword difficulty (KD, 0–100) from the DataForSEO runs in `docs/sobergirl-competitor-analysis-2026-10.md`.

## 1. The families, sized

| Family | Keywords | US searches/mo (all variants) | KD | We have | Verdict |
|---|---|---|---|---|---|
| **"N days without alcohol / N days sober"** | 329 | **43,900** | 2–17 for most days | 24h, 3, 5, 10, 7 (1 week), 14 (2 weeks), 30, 60, 90, 100 | **#1 opportunity** |
| **Sobriety chips / coins by milestone** | 703 | 122,000 (mostly generic "aa chips" buyers); per-milestone part about 6,000 | 0–37 | none | **#2**: per-milestone chip pages with a free digital chip |
| **"N years sober / of sobriety"** | 72 | 10,700 | low | 1, 2, 3, 5 years + hub | **#3**: fill 4, 6–10, 12, 15, 20 |
| **"N months sober / without alcohol"** | 81 | 8,450 | low (1 month: 37) | 6 months, 60/90 days + hub | **#4**: fill 1, 2, 3, 4, 5, 7–11, 18 |
| **Competitor app review / alternative** | ~40 | about 10,000, mostly navigational | 3–21 | I Am Sober, Reframe, Sunflower, Try Dry | **#5**: small set, add 5–6 pages |
| Sobriety anniversary / birthday by year | 56 | 3,000 | 0 | anniversary-messages hub | Skip pSEO, strengthen the hub |
| Dry / sober month challenges | 191 | 18,500, of which "dry january" alone is 9,900 at KD 47 | high head, tiny tail | all main months | Refresh existing pages, no pSEO |
| "Days since date" calculators | 23 | 29,000 | n/a | n/a | Skip: generic date math, not sobriety |

Highest-volume days in the "N days" family (variants combined):

| Day | Searches/mo | Status |
|---|---|---|
| 3 | 5,800 (incl. "three days") | exists |
| 5 | 4,800 | exists |
| 4 | 2,400 | missing |
| 6 | 2,600 | missing |
| 2 | 2,800 | missing |
| 7 | 1,600 + "1 week without alcohol" 720 | exists |
| 10 | 1,500 | exists |
| 11 | 720 | missing |
| 9 | 720 | missing |
| 12, 14 | 590 each | 12 missing |
| 20, 21 | 390 each | missing |
| 13, 16, 17, 18, 40 | 320 each | missing |
| 15, 25, 50 | 210–260 | missing |
| 60, 90, 100 | 260–480 each | exist |

## 2. Templates

### A. Day page: `/sobergirl/{n}-days-without-alcohol`

**Scope:** days 1–31 individually, then 40, 45, 50, 75. Existing slugs (`3-days-sober` etc.) keep their URLs and are retitled. New days use the "without alcohol" phrasing, which has 5–10× the volume of "N days sober". Each page canonicalises to itself; we never create two pages for the same day.

**What every page has (unique per page):**
1. **Title / H1:** "{N} Days Without Alcohol: What's Happening in Your Body on Day {N}". The quick answer names the phase and the 2–3 changes research supports for that window.
2. **Live numbers:** hours sober, and drinks and money not spent at the reader's own usual amount. The money-saved calculator is embedded, prefilled for N days.
3. **Phase facts, sourced:** NIAAA, NHS and published studies. Days are grouped into phases (1–3, 4–7, 8–14, 15–21, 22–31, 32–60…), but each page quotes only the facts that apply to its day, plus a "what's next by day {N+k}" preview. The preview differs on every page.
4. **"Today's focus":** one concrete action tied to an app feature, unique per day. Examples: a mood check-in on day 4, a Craving SOS rehearsal on day 6, a money-saved screenshot on day 10. These 31 focus items are hand-written once and go in `data/sobergirl/pseo/days.ts`.
5. **Milestone strip:** previous and next milestone, plus the chip earned if any (links to template B).
6. **FAQ** answering the exact People-Also-Ask questions for that day. These come from the YoFluent research brief builder's SERP pull, per day.
7. **CTA:** "Sober Girl counts this for you every day", with both store buttons and a campaign tag (`day-{n}`).
8. **Safety block** on days 1–7 (withdrawal can be dangerous for heavy drinkers; SAMHSA helpline).

**Quality gates**, the same rules used for the Measure Kit and Examen pages:
- at least 450 words of unique text per page;
- 40% or less of 5-grams shared with any sibling day page;
- self-canonical;
- 3–5 internal links;
- no fact without a source.

If a day has no research-backed fact of its own, it still ships with its focus item, numbers and FAQ, but only if it passes the overlap gate. Otherwise that day redirects to the nearest day page.

### B. Chip page: `/sobergirl/sobriety-chips/{milestone}`

**Scope:** a hub at `/sobergirl/sobriety-chips` (colours and meanings, history, what a chip is, a note that AA traditions vary by group and we are not AA), plus pages for 24 hours, 30 days / 1 month, 60 days, 90 days, 6 months, 9 months, 1 year, 18 months, and 2, 3, 4, 5, 10, 15, 20 years.

**Demand per milestone:**

| Milestone | Searches/mo |
|---|---|
| 1 year chip / coin | about 1,900 combined |
| 5 year | 460 |
| 10 year | 320 |
| 6 month | 260 |
| 1 month | 520 |
| 4 year | 260 |
| 3 month | 170 |
| 2 year | 220 |

**What every page has:**
1. Chip colour or type for that milestone, with the variation explained.
2. A **free digital chip**: an SVG rendered from the reader's name and date, downloadable as a PNG for sharing. This is the link magnet.
3. What the milestone means plus 5 short congratulation messages, which also catch "N year sober anniversary" searches.
4. Links to the matching day, month or year page.
5. CTA: "Sober Girl awards this badge automatically on day {N}".

### C. Month and year pages: `/sobergirl/{n}-months-sober`, `/sobergirl/{n}-years-sober`

Same structure as A. The live numbers become months and years of money and drinks, and the phase facts become long-term findings (liver, sleep, mood, relapse-risk research).

- **Months to add:** 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 18.
- **Years to add:** 4, 6, 7, 8, 9, 10, 12, 15, 20.
- **Thin-content guard:** years 6–9 and 12–20 have less research to draw on. Write them as "life at year N" pages with sourced long-term data and the chip, and drop any year that cannot pass the overlap gate.

### D. App review / alternative: `/sobergirl/{app}-review` and `/sobergirl/{app}-alternative`

| Page | Demand |
|---|---|
| Reframe app reviews | 1,600 + "reframe review" 320 + "reframe app reddit" 210 |
| Sunnyside review | 480 + "sunnyside app" 480 |
| Try Dry app review | 480 |
| Nomo app | 390 |
| Sober Time app | 590 |
| Monument app | 140 |

**Skip:** Oar Health (2,900, but it is a medication service) and Loosid (a dating app).

Each page needs real data only: store rating and count, price with date, features, and what 1–2★ and 5★ reviewers say, quoted and dated. Use the same comparison table format as the existing alternative pages.

## 3. Page count and expected payoff

| Template | New pages | Retitled pages | Family demand/mo |
|---|---|---|---|
| A. Days | about 26 (days 2, 4, 6, 8, 9, 11–13, 15–29, 31, 40, 45, 50, 75) | 9 existing day pages | 43,900 |
| B. Chips | 1 hub + 16 | — | about 6,000 per-milestone, plus the generic chip head terms |
| C. Months / years | about 20 | 5 existing | 19,100 |
| D. Apps | 6 | — | about 5,000 on-purpose |
| **Total** | **about 69** | **14** | **about 74,000** |

**Realistic target:** top-5 positions on half the day and chip pages within 3–4 months, which is about 15% of family demand, or **8,000–11,000 visits a month**. That is about 15× today's total impressions on /sobergirl.

**Why it is achievable:**
- KD is 0–17 across the family.
- Competitors hold these spots with single pages: Monument has about 4 day pages, I Am Sober one 30-day page.
- No one covers every day.

## 4. Build approach

**Writing standard:** all templates and drafts follow `docs/skills/04-seo-blog-writer.skill.md`, with the Sober Girl inputs filled in under plan section 3b. Content types:
- A (days) and C (months / years): how-to
- B (chips): use-case guide
- D (apps): comparison / alternatives
- Existing-page retitles: refresh (risky title changes need your approval)

1. **Data first:** `data/sobergirl/pseo/days.ts` holds per-day focus items, phase facts with source keys, and FAQ per day. Then `chips.ts`, `months-years.ts` and `apps.ts`. One `[slug]` renderer per template, reusing `ArticleView` blocks and the calculator components.
2. **Automation:** YoFluent's brief builder pulls People-Also-Ask questions and sources for every day, chip, month and year query, which costs about $1–2 in DataForSEO for all of them. The DeepSeek writer and Gemini reviewer draft the unique text into the data files as **drafts**. A script runs the 5-gram overlap gate, and you review the diff.
3. **Digital chip:** one SVG template, rendered client-side, with a PNG download. No server cost.
4. **Rollout in waves**, so Google sees quality before volume:
   - Wave 1: retitle the existing pages, add days 2, 4, 6, 9, 11, 12, the chips hub and the 1-year, 1-month and 6-month chip pages.
   - Wave 2: the rest of days 1–31 and the remaining chips.
   - Wave 3: months, years and app pages.
5. **Checkpoint after wave 1 (3–4 weeks):** at least 70% indexed and impressions growing on the new days. Otherwise fix quality before wave 2.
6. **Sitemaps and internal links:** each day page links to the previous day, next day, its chip and its phase hub. The hubs (`months-sober`, `years-sober`, a new days hub) link to all of them. That internal network is the main lever for ranking the set.
