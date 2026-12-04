# Guide pages playbook (Affirmella, SNLE Prep, any app site)

How we plan, write, draw, check and ship SEO guide pages on the app subdomains. Written 2026-12-02 after waves 1 and 2.
Read this before every new batch. Check with `scripts/guide-audit.mjs` at the end.

## 1. Post types

| Type | Example | Shape | Must have |
|---|---|---|---|
| **How-to guide** | /vision-board/how-to-make-a-vision-board | quick answer → steps figure → numbered steps → examples → mistakes table → FAQ | one step-by-step image, real examples |
| **App / tool guide** | /free-affirmation-app, /vision-board/digital-vision-board-app | quick answer → what to look for (table) → how to do it in the app → honest limits | app facts ONLY from the app code (`manifest-app/content/*.json`, screens), no invented features |
| **Method guide** | /methods/369-method, /methods/law-of-assumption | quick answer → what it is (origin, sourced) → steps figure → examples table → app CTA → vs other method table → what research says → mistakes → FAQ | origin from a source, an honest "evidence" section |
| **Affirmation list** | /affirmations/morning, /self-love, /money | quick answer → routine or pairing figure → lines grouped by situation (H3 per group, 6–8 lines each) → CTA → research → rewrite table → FAQ | believable lines (Wood 2009 rule), a "too big → believable" rewrite figure, a count in the title that matches the list |
| **Exam guide** | /snle-exam | quick answer → format table → blueprint chart → exam day timeline → how to prepare → FAQ | every number from the official guideline PDF |
| **Practice questions** | /snle-practice-questions | quick answer → how-to-answer figure → questions grouped by blueprint section (`<SampleQuestions ids>`) → keyword table → study tips | questions from our VERIFIED bank only, a source per question, a "not real exam items" note. Never recalled or real items |
| **Booking / test-day guide** | /saudi-prometric-exam-for-nurses | quick answer → booking steps figure → costs (official only) → test-day checklist figure → reschedule rules → FAQ | official fees, reseller warning |
| **Process / portal guide** | /mumaris-plus-guide-for-nurses | quick answer → what the portal is (+ official login link) → services table → steps figure → documents → fees table + figure → durations → "what the official pages do not publish" | only official service pages; say plainly what is unknown |
| **Arabic twin (RTL)** | /ar/snle-exam, /ar/snle-sample-questions | same facts as the EN page, written in Arabic (not a word-for-word translation), Arabic images with `-ar` suffix | English slug under /ar/, hreflang pair, `<bdi>` around English inside Arabic |

## 2. Pipeline, in order

1. **Pick keywords (free).** Keyword Planner via ElixRank creds:
   `node --env-file=$HOME/Desktop/ElixRank/elixrank/.env.local scripts/ads-planner-ideas.mjs --seeds "x,y" --geo 2840 --lang 1000`
   (geo 2682 = Saudi Arabia, lang 1019 = Arabic). Check the Sober Girl/TikoNote plans so two pages never target the same keyword.
2. **Difficulty (paid, ask first).** DataForSEO KD only after the user says yes to a stated cost. No other paid call either.
3. **Read the real SERP.** Write what ranks and the gap in a comment at the top of the page file (`// SEO: ...`, `// SERP read <date>: ...`, `// Gap: ...`).
4. **Collect facts from sources only.**
   - Official PDFs and service pages (SCFHS etc.). If the text extraction comes out garbled, render the pages to PNG (Swift PDFKit tools in the scratchpad) and read them.
   - Studies: verify the DOI via Crossref or Europe PMC (publishers 403 curl). Add to `data/<app>/research.ts` `STUDIES`.
   - App facts: read the app code, never guess.
   - No number goes on a page without a link to where it came from. If a source does not say it, the page says "not published".
5. **Register the page.**
   - Affirmella: `AFF_GUIDES` in `data/affirmella/config.ts` (path, title, published, modified).
   - SNLE Prep: `NP_GUIDES` / `NP_AR_GUIDES` in `data/nurseprep/config.ts`. For twins, set `ar` / `en`. hreflang, sitemap `xhtml:link` and llms.txt then follow automatically.
   - Shared data (fees, questions) lives in `data/<app>/*.ts`, so the EN and AR pages can't drift apart.
6. **Write the page** with the shell for that site:
   - Affirmella: `GuideShell`, `Figure`, `AppCta`, `GuideFaq`, `MadeNote`, `RelatedGuides`, `articleSchema`, `faqSchema`, `guideMetadata` from `components/affirmella/Shell.tsx`.
   - SNLE Prep: `NpGuide`, `NpFigure`, `GuideLink`, `npGuideMetadata` from `components/nurseprep/Guide.tsx` (`lang="ar"` for Arabic).
7. **Draw the images** in `scripts/guide-images/draw.mjs` (sketchnote style, brand set by `brand = BRANDS.aff | BRANDS.np`), add the title to `TITLES` in `render.mjs` (and the name to the `NP` set for nurse images), then:
   `cd scripts/guide-images && node draw.mjs && node render.mjs`
   Render writes webp with EXIF title, artist Hicham Zaidi and copyright. Look at every image (make a contact sheet) and fix overlaps before going on.
8. **Check.** Run lint and tsc on the changed folders, then the audit, phone screenshots and open the pages (section 4).
9. **Stop there.** No commit, push or deploy unless the user asks.

## 3. Writing rules

- **Format = TikoNote post layout:** sketchnote images, plain text, tables. No cards, phone mockups, icon tiles or sparkle icons (AI slop).
- **Title** ≤ 60 chars with the main keyword up front. **Meta description** 70–155 chars. **One H1.**
- **Quick answer box** first (also targets ChatGPT/Perplexity answers), then a **FAQ** (5 questions, FAQPage schema).
- **Length:** aim for 1,200+ words of real content. Never pad.
- **Every image:** `alt` (describes what is drawn, includes the keyword naturally) **and** `title`.
- **Every link:** a `title` attribute. Internal links use `<Link>`; external links `target="_blank" rel="noopener noreferrer"`.
- **Sources:** linked inline where the fact is used **and** listed at the bottom (`MadeNote sources` / `NpGuide sources`).
- **Author:** Hicham Zaidi (byline + Person schema, worksFor Ship AI Solutions LLC). The "how this was made" note says AI-assisted drafting checked by hand.
- **Plain English,** short sentences, no em dashes in copy, no hype ("science-backed", "proven") unless a cited study says so.
- **Health/money/exam pages:** a get-help note (self-love), not-financial-advice note (money), not-real-exam-items note (practice questions).
- **JSX:** put `{' '}` after `</strong>` or `</a>` when text follows, or the words merge (the audit catches this).
- **Arabic:** English slug, `<bdi>` + nowrap around English phrases, SVG text `direction="rtl"`, Arabic labels in images.

## 4. Checks before telling the user it is done

```bash
npx eslint "app/(affirmella)" "app/(nurseprep)" "app/(nurseprep-ar)" components/affirmella components/nurseprep data
npx tsc --noEmit -p .
npx next dev -p 3457        # if not running
node scripts/guide-audit.mjs http://affirmella.localhost:3457/<path> http://nurseprep.localhost:3457/<path> ...
node <scratchpad>/shot2.mjs <outdir> 390 <urls>    # phone screenshots, look at them
```

The audit fails a page on: non-200, not exactly one H1, image missing alt or title, link missing title, a missing space after `</strong>`/`</a>`, missing Article/Breadcrumb/FAQ schema, no author, no sources, or a description outside 70–155. It warns on titles over 60 and pages under 1,200 words.

Then open the new pages in the browser for the user.

## 5. Batches so far

| Wave | Date | Pages |
|---|---|---|
| 1 | 2026-12-02 | Affirmella: free-affirmation-app, 369-method, how-to-make-a-vision-board, digital-vision-board-app · SNLE: snle-exam, saudi-prometric-exam-for-nurses · AR: /ar/snle-exam, /ar/snle-sample-questions, /ar/saudi-prometric-exam-for-nurses |
| 2 | 2026-12-02 | Affirmella: methods/law-of-assumption, affirmations/morning, affirmations/self-love, affirmations/money · SNLE: snle-practice-questions, mumaris-plus-guide-for-nurses · fee update on both booking pages |

Next ideas: Arabic twin of the Mumaris page (/ar/mumaris-plus-guide-for-nurses), more affirmation lists from the app categories (confidence, health, love, career), and a 2027 vision board page.

## 6. Quality bar for search AND AI answers (added 2026-12-03)

- Open with a **Quick answer** that states the fact in 2 sentences (LLMs quote this).
- Add a **definitions block** (`<dl>`) for any term a reader may ask about (SCFHS, SNLE, DataFlow...). One sentence each, with the number.
- Prefer **tables for numbers** (fees, times, steps): easy to quote, no ambiguity.
- Every claim traces to a linked source; unknowns are written as "not published", never guessed.
- State dates on the page (Updated) and keep `llms.txt` in sync (automatic from the config lists).
- **Never pick topics by guess**: run Keyword Planner first (research/kp-*/), build from the numbers.
- Use one **hub page** per cluster that links every detail page in order (example: /scfhs-registration-for-nurses).
- Check at 390px width: `.guide-article table` scrolls inside the page (app/guide-article.css).
