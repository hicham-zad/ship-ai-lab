# affirmella.shipailab.com: site plan (2026-11-23)

App: Affirmella (~/Desktop/manifest-app), offline manifestation app, Android first, iOS later.
Package `app.affirmella.manifest`. Pro = $29.99/yr (3-day trial) or $49.99 lifetime, RevenueCat.
Site language: English only (v1). Look: Affirmella palette (cream #F8F3EF, plum #4A2C51, rose #C9557A, tints), Outfit font, rounded cards. No sparkle icons, no "#1", no promised outcomes.

---

## 0. Plumbing (copy the ksef subdomain pattern)

| File | What |
|---|---|
| `data/affirmella/config.ts` | `AFF_BASE = 'https://affirmella.shipailab.com'`, name, `contact@shipailab.com`, publisher `Ship AI Solutions LLC`, updated date, `PLAY_URL`, `AFF_PAGES` list for the sitemap, `affUrl()` |
| `app/(affirmella)/layout.tsx` | own root layout, `lang="en"`, Outfit font, icons, `metadataBase`, robots, Organization + SoftwareApplication schema |
| `app/(affirmella)/affirmella.css` | palette tokens |
| `app/(affirmella)/affirmella/**` | all pages below (links are root-relative: `/support`, not `/affirmella/support`) |
| `app/affirmella-robots.txt/route.ts` | same as ksef (AI bots allowed) + sitemap line |
| `app/affirmella-sitemap.xml/route.ts` | `AFF_PAGES` + methods + affirmation categories + guides |
| `app/affirmella-llms.txt/route.ts` | short app summary + page list for AI search |
| `proxy.ts` | `SUBDOMAIN_APPS` add `affirmella: '/affirmella'` (old `shipailab.com/affirmella/*` then 308s to the subdomain automatically) |
| `app/sitemap.ts` | make sure no affirmella URLs leak into the main sitemap |
| `components/affirmella/` | Header, Footer (legal links), StoreBadges (Play live, App Store "coming soon"), MethodPage, AffirmationList, FAQ, PhoneShot, Breadcrumbs |
| `public/affirmella/` | icon 64/180/192/512, OG default 1200x630, phone screenshots (from sim), method/affirmation share images |

App side: `manifest-app/lib/config.ts` → `legalBaseUrl: 'https://affirmella.shipailab.com'` (the old URL would still redirect, but Play reviewers should see the final URL). Same URLs go into Play Console (privacy policy + website).

Go-live infra (when you say so): Cloudflare CNAME `affirmella` → tunnel, tunnel ingress `affirmella.shipailab.com → :3100`. GSC: `sc-domain:shipailab.com` already covers the subdomain; submit `affirmella.shipailab.com/sitemap.xml` + IndexNow.

---

## 1. Must-have pages (needed before the Play submission): BUILT 2026-11-23

### `/` Landing
1. **Hero**: H1 "Manifestation app that works offline" (final wording after SERP read). Sub: affirmations in your own voice, vision board, 369 + scripting, no account, no $30/month. Play badge + phone screenshot.
2. **3 promises strip**: works in airplane mode · no sign-up, data stays on your phone · pay once or yearly, no ads.
3. **Methods grid**: 11 cards (369, 55x5, 33x3, scripting, whisper, pillow, two-cup, 17-second, law of assumption, gratitude, affirmations) → each links to its method page.
4. **Your voice**: record, loop for free, rain/piano/waves beds, sleep timer.
5. **Vision board**: 2:3 template, own photos, export/share.
6. **Scripting helper**: shows the "I will" → "I am" fix (real screenshot).
7. **33-day program + streak** (with grace day).
8. **Pricing**: Free vs Pro table, $29.99/yr (3-day trial) and $49.99 lifetime. Honest: what is free, what is Pro.
9. **FAQ** (6-8 Qs: is it free, works offline?, where is my data, how to cancel, iPhone?, refunds).
10. **Final CTA** + footer (Support, Privacy, Terms, Methods, Affirmations, Vision board).
Schema: SoftwareApplication (Android, offers), Organization, FAQPage.

### `/privacy-policy`
Facts from the app code (re-check before writing):
- No account, no sign-in. Affirmations, journal, recordings, vision boards, photos stay on the device.
- No analytics SDK, no ads, no AI, no server of ours.
- Permissions and why: notifications (reminders, 369 times), microphone (record affirmations), photos (only the images she picks for a board), save to gallery (board export).
- Purchases: Google Play Billing + RevenueCat (anonymous app user ID, purchase receipts, device/OS info). Link RevenueCat + Google privacy policies.
- Backups: a file she exports herself; we never receive it.
- Delete data: Settings → reset, or uninstall. Purchases: Google account.
- Not for children under 13. Contact email. Updated date.
- Matches the Play **Data safety** form (purchase history shared with RevenueCat as service provider; nothing else collected).

### `/terms-of-service`
Subscription + trial + auto-renew + lifetime, cancel in Google Play, refunds via Google, license, user content stays hers, **disclaimer**: manifestation is a self-reflection practice, not medical, psychological or financial advice, no results promised. Governing law, contact.

### `/support`
Contact email, FAQ: restore purchase, cancel subscription (Play steps), move data to a new phone (backup/restore), reminders not firing (battery optimisation, exact alarms), recordings missing, delete all data. Short "how to start" for new users.

---

## 2. SEO structure (hub and spokes)

```
/                         landing (app intent)
├─ /methods               hub: every method, 1 line each, "which one to start with"
│  ├─ /methods/369-method
│  ├─ /methods/55x5-method
│  ├─ /methods/33x3-method
│  ├─ /methods/scripting          (+ scripting examples)
│  ├─ /methods/law-of-assumption
│  ├─ /methods/whisper-method
│  ├─ /methods/pillow-method
│  ├─ /methods/two-cup-method
│  ├─ /methods/17-second-rule
│  └─ /methods/gratitude-journal
├─ /affirmations          hub: 12 categories
│  └─ /affirmations/{self-love|money|love|career|glow-up|peace|2027|confidence|health|friends|home|travel}
├─ /vision-board          hub: how to make one on your phone
│  ├─ /vision-board/2027-templates   (free printable/phone templates, PNG + PDF)
│  └─ /vision-board/ideas
├─ /tools                 free web tools (lead magnets, run in the browser)
│  ├─ /tools/369-tracker           (counter + printable 33/45-day sheet)
│  ├─ /tools/scripting-tense-checker (port of the app's offline "I will → I am" rules)
│  └─ /tools/affirmation-maker      (templates × feelings, same as onboarding)
├─ /compare               app-intent pages (proven best on shipailab per GSC)
│  ├─ best free manifestation app / manifestation app without subscription
│  ├─ offline affirmation app
│  └─ "is <app> free" / "<app> alternative" for Aya, Manifest: Vision Board, Orly, Manifestive (facts read from Play listings the same day)
└─ /support /privacy-policy /terms-of-service
```

**Method page template** (one component, data in `data/affirmella/methods.ts`, reuse `manifest-app/content/methods.json`):
quick answer box (2-3 lines) → steps → real examples → how long / when → common mistakes → printable or mini-tool → "do it in Affirmella" card with screenshot → FAQ → related methods + matching affirmation category.

**Affirmation category page**: 30-60 lines from `content/affirmations.json` (copy button per line), "say it in your own voice" tip, 2-3 shareable 2:3 images (also Pinterest pins), link to matching method.

**Internal links**: every method → 2 methods + 1 affirmation category + landing; every affirmation page → 1 method + vision board; hubs link all children; footer links hubs.

**Tech checklist (every page)**: title ≤60, description 70-155, canonical on `affirmella.shipailab.com`, keywords meta, OG + Twitter card (per-page OG image), Article (author, datePublished/modified) + BreadcrumbList schema, one H1, alt text, no hreflang (English only), in sitemap + llms.txt, IndexNow on publish. Run the repo's meta/SEO check scripts after each build.

---

## 3. Rollout order

| Wave | Pages | Why now |
|---|---|---|
| 0 | plumbing + `/`, privacy, terms, support | Play submission needs the legal URLs |
| 1 | `/vision-board/2027-templates`, `/methods/369-method`, `/methods/scripting`, `/affirmations/2027` | "2027 vision board" peaks late Dec to Jan: must be indexed by mid-Dec |
| 2 | `/methods` hub + 55x5, law of assumption, 33x3, whisper; `/affirmations` hub + self-love, money, love | biggest TikTok method searches |
| 3 | remaining methods + affirmation categories | long tail |
| 4 | `/compare` pages + `/tools` | app intent, lead magnets |

Per page, before writing: Keyword Planner volume (ElixRank) → read the real SERP (top 3) → list gaps → build around the gaps (cite in the header comment). No DataForSEO.

Pinterest: each affirmation/vision-board page gets 3-5 2:3 pins linking to it (same pattern as Sober Girl/PCOS boards).

---

## 4. Open decisions
1. Subdomain name = `affirmella`: the app name is still pending your Google check. Confirm before wave 0.
2. Landing H1 angle: "offline manifestation app" vs "369 method app" vs "affirmations in your own voice" (pick after the SERP/volume check).
3. Competitor names on `/compare` pages only (the landing and store listing stay clean)?
