# Sober Girl: fix existing pages before new ones (plan, 2026-11-12)

Source: GSC sc-domain:shipailab.com, 2026-10-06 to 2026-11-11, pages containing "sobergirl". SERP read: WebSearch (US) on 2026-11-12. All pages below are indexed (URL Inspection 2026-11-12), so the drops are ranking losses, not indexing.

## Rules for every fix
1. Before editing, fetch the top 3 results for the main query and list what they cover and what they miss. Put that list in a header comment on the page.
2. Keep the slug. Change the title only where this plan says so (no-retitle rule for day pages still applies).
3. Answer the query in the first 2 lines (quickAnswer), then add a table or asset the top results lack.
4. Every page ends with a reason to open the tracker today.
5. Run check-meta + audit-seo, bump `updated`, build.
6. Measure 14 days after deploy: position and impressions per page against the numbers below.

## Step 0: ship what is already fixed (needs a yes)
Fixes from Nov 7-10 (i-am-sober-alternative, compare descriptions, waves 10-13) are local only. Google has not seen them. Deploying them first gives a clean baseline.

## Tier 1: striking distance, app intent

| # | Page | Now | Main query (impr) | Top of SERP | Gap we fill |
|---|---|---|---|---|---|
| 1 | reframe-app-cost | #13 | is reframe app free (34+14+6) | App Store, ChoosingTherapy review, Healthline | One-line answer ("No: free download, 7-day trial, no free tier, then $X"), prices by country from App Store pages, how to cancel the trial before you are charged |
| 2 | i-am-sober-vs-reframe | #24 for its own query | i am sober vs reframe (34) | ChoosingTherapy compare (Sep 2026), OAR Health | Side-by-side table (price, free tier, clock reset, coaching, privacy), "pick X if..." box, real App Store complaint stats. Remove cost detail that copies page 1 |
| 3 | i-am-sober-alternative | #6 | i am sober alternative | ChoosingTherapy, Lifeline AU, iamsober.com | Comparison table at the top, add apps the SERP names (WeConnect, Nomo), clear "free / private" columns |
| 4 | sobriety-chips | #8 then #33 | aa 30 day chip color, virtual sobriety chip | Wikipedia, aacle.org, recoverychip, soberspeak | Sources disagree on colors. Give one color chart (table + image), say clearly that colors vary by group, chip image per milestone, ChipMaker above the fold |
| 5 | sobriety-quotes | #17-20 | funny sobriety quotes (17+14+13+6) | Weak: content farms, Goodreads, Ranker | Put "Funny sobriety quotes" first as its own H2, shareable quote cards, mark quotes as original or attributed |
| 6 | sobriety-anniversary-messages | #44 for speech | sobriety anniversary speech (13) | Anaheim Lighthouse step guide, soberspeak sample | Speech section: 3-part structure, 1-minute template, sample speeches for 30 days, 1 year and 5 years |

Cannibalization to fix inside Tier 1:
- Cost queries are split across reframe-app-cost, i-am-sober-vs-reframe and reframe-vs-try-dry. Only reframe-app-cost should answer price in full. The other two get one line and a link.

## Tier 2: seasonal (do in December)
| 7 | dry-february | #18.7 | dry february (26) | News, Canadian Cancer Society, university pages | 2027 dates, 28-day plan, printable tracker, Canada "Dry Feb" note |
| 8 | 90-days-sober | #31 | 90 days sober (20) | Monument, NuView, Alcohol Change UK stories | What changes at 30 vs 60 vs 90 days table, "preparing for 90 days" section. Keep the DE 3-monate hreflang pair |

## Tier 3: big query, needs a decision
| 9 | sobriety-calculator | #71 | sobriety calculator (32), how many days sober (20), sobriety date calculator (12) | Tool pages: GigaCalculator, AA, American Addiction Centers, Omni | Three of our pages compete for the same queries (sobriety-calculator, how-to-count-sober-days, sobriety-counter). Point every internal "calculator" link to /sobriety-calculator and take calculator wording off the other two. That is a retitle of sobriety-counter, so ask first |

## Not fixing now
Off-purpose pages at #55-90: easy-mocktails, hangxiety, gray-area-drinking, alcohol-flush-reaction, best-app-to-quit-drinking. how-much-alcohol-is-too-much-for-women and is-a-bottle-of-wine-a-day-too-much are health-info pages; only a small "how many shots" table if time allows.

## Order
Step 0, then 1 + 2 together (shared cost cleanup), then 4, 3, 5, 6. Tier 2 in early December. Tier 3 after a yes on the retitle.
