# Sober Girl competitor analysis: where the traffic is, and the hidden openings (2026-10-19)

**Question:** which keywords bring the top sober-app competitors their traffic, and which of them we can take for Sober Girl? We keep only searches that lead to using a sober tracker. Feeds into `docs/sobergirl-seo-plan-2026-10.md`.

**Sources:**
- DataForSEO Labs (US): SERP competitors for 30 app-intent searches, I Am Sober's organic competitors, and ranked keywords and top pages by estimated traffic for 9 competitors. Cost: $1.38.
- Google Ads Keyword Planner via ElixRank's API credentials (free): ideas seeded with app keywords and with competitor URLs. It also gives CPC, which shows commercial value.
- Raw data is in `docs/data/sobergirl-*-2026-10-19.json`.

**Terms used below:**
- **Traffic / ETV:** estimated monthly visits from Google, worked out from rank and search volume.
- **KD:** keyword difficulty on a 0–100 scale; lower is easier.
- **#n:** the competitor's Google position for that keyword.

## 1. Who the competitors are

**Who owns Google's results for app-intent searches** (sober tracker app, sobriety calculator, quit drinking app, days without alcohol, sobriety chip…):

| Rank | Domain | Avg position | What it is |
|---|---|---|---|
| 1 | aagrapevine.org | 24.6 | AA's magazine: its **sobriety calculator** |
| 2–3 | apps.apple.com, play.google.com | 3–5 | **Store listings rank top 5 for app queries**, so store listing optimization (ASO) is part of SEO here |
| 4 | iamsober.com | 11.9 | The leading tracker app |
| 5 | samhsa.gov | 1.0 | US government helpline |
| 6+ | recoveryconnection.com, fellowshiphall.com, victory-bay.com, district17pa-aa.org, newcomerskeepcoming.org | 4–8 | **Rehab centres and AA groups using free sobriety calculators as lead magnets** |
| | sober.com, reddit.com, sobertime.app, alcoholchange.org.uk, drinkaware.co.uk | 9–35 | Apps, forums, charities |

**Competitors' total organic traffic (US, estimated monthly visits):**

| Domain | Traffic | Where it comes from |
|---|---|---|
| recovered.org | 1,119,000 | Drug facts (pill IDs, legality, drug prices). Off-purpose for us. Their **recovery quotes** pages are on-purpose. |
| sober.com | 216,000 | AA meeting finder, prayers, steps. Off-purpose. |
| joinreframeapp.com | 38,500 | Mass Q&A blog (grief, medicines + alcohol, AA terms, hangovers). The app keywords themselves bring little. |
| oarhealth.com | 28,500 | Naltrexone telehealth (medication). Off-purpose. |
| iamsober.com | 17,600 | Home page (brand + "sober app"), "30 days without alcohol", celebrity recovery stories |
| sunnyside.co | 16,300 | Alcohol calories, hangovers, "soberish October" |
| joinmonument.com | 13,500 | Symptom pages, **"30 days without alcohol timeline", "one week sober", "three weeks without alcohol", recovery quotes** |
| mindtools.io | 3,400 | App review directory |
| soberish.co | 2,900 | Women's sober blog: stomach, magnesium, BPD |

**Takeaway:** the big competitors get most of their traffic from content unrelated to their app. On-purpose traffic is small for everyone. I Am Sober's whole tracker-app keyword set is worth about 3,000 visits a month. The prize is small but well within reach for a new site.

## 2. On-purpose keywords that bring competitors traffic

| Keyword | US vol | KD | Who ranks | Our status |
|---|---|---|---|---|
| i am sober app | 3,600 | 21 | iamsober #1 | alternative + vs pages exist |
| sober app | 2,900 | 50 | sober.com #4, iamsober #2 | too hard now |
| sobriety apps | 2,900 | 43 | sober.com #10, iamsober #4 | too hard now |
| reframe app | 4,400 | 17 | reframe #7, sunnyside #14, oar #9 | reframe pages exist |
| sober streak / sober streak app | 720 / 1,000 | 43–50 | iamsober #1–2 | wave 3 |
| sobriety calculator | 6,600 | 21 | iamsober #9 | **we rank 75: fix the page** |
| sobriety days calculator | 6,600 | 5 | iamsober #13 | **fix the page** |
| reframe app reviews | 1,600 | 8 | reframe #10, sunnyside #16, oar #7 | **missing** |
| sunnyside review / sunnyside app | 390 / 480 | 3–6 | sunnyside #1–2 | **missing** |
| 8 / 9 / 10 / 21 days no alcohol | 390–1,300 | 7–17 | iamsober #4–9, monument #3–5 | **missing or retitle** |
| 30 days no alcohol before and after pictures | 2,900 | 0 | iamsober #9, monument #14 | **missing** |
| clean tracker / days clean app | 320 / 720 | 17–42 | iamsober #1–2 | low priority |

## 3. Hidden openings (KD 0–15, weak competitor rankings, exact audience)

**1. Pink cloud** (early-sobriety euphoria): 8,100 at KD 0, plus "pink cloud sobriety" 260 at KD 0.
- **Audience:** someone in their first weeks, exactly our new user.
- **Competition:** none of the 9 app competitors rank for it.
- **Page:** what the pink cloud is, why it fades, and how to log mood daily so the dip doesn't surprise you. That hook matches the app's mood check-in.

**2. White knuckling:** 18,100 at KD 0 for the meaning, plus "white knuckle sobriety" 170 at KD 0. Variants "white knuckle(d/s) meaning" get 5,400 each at KD 0–4.
- **Competition:** Monument ranks #14–27 and Reframe #48–62, so the top results aren't sobriety pages.
- **Page:** what white-knuckling sobriety means, why willpower alone wears out, and the alternatives (urge surfing, a craving plan). That hook matches the **Craving SOS** feature.
- **Risk:** part of the head term's audience means it in the everyday sense (fear, flying). So target "white knuckling sobriety / white knuckle meaning recovery" in the title.

**3. Sobriety chips and coins:** sober chips / sober coins 2,900 each at KD 0, sobriety chip(s) 2,900 at KD 0, "1 year sober chip" 480 at KD 0. Planner CPC is $11–13, so advertisers pay for these clicks.
- **Plan:** the chip-colour guide plus a free **digital chip maker** that pushes to the app's milestone badges (plan v2, A).

**4. Recovery quotes:** recovery quotes 5,400 at KD 0, "recovery sayings and quotes" 5,400 at KD 0, inspirational 1,900 at KD 0, motivational 1,900 at KD 0, "proud of your recovery" 320 at KD 0.
- **Competition:** recovered.org gets about 2,000 visits a month from these (#1–3), and Monument ranks #6–17.
- **What we have:** our sobriety-quotes page ranks 8–11 for "funny sobriety quotes".
- **Page:** a separate **recovery quotes** page with shareable cards and "get one every day in the app". Check first whether the app shows daily quotes; if not, link to the milestone cards.

**5. Sobriety gifts:** sober gifts 1,000 at KD 0, sobriety gifts 880 at KD 0, sobriety birthday 140 at KD 0, sober anniversary 210 at KD 0.
- **Searcher:** a friend or partner of someone sober.
- **Page:** a gift guide whose lead gift is free: a digital chip from the chip maker plus a shared milestone card. Sober Girl Plus could be a gift too, if gifting is possible.

**6. AA alternatives:** "alcoholics anonymous alternatives" 1,300 at KD 16, "aa alternatives" 1,300 at KD 15.
- **Competition:** Oar #6, Sunnyside #51.
- **Searcher:** someone who wants to stop without meetings, high intent for an app.
- **Page:** a neutral list of SMART Recovery, Women for Sobriety, Moderation Management, LifeRing, apps and therapy, with Sober Girl as the private daily option.

**7. "One week / 11 days / 12 days without alcohol":** 1,000 at KD 13 / 720 / 590 at KD 6. These add to plan v2's day-page list.

**8. r/stopdrinking:** "reddit stop drinking" 6,600 at KD 11.
- **Searcher:** someone looking for the community, high intent.
- **Page:** a respectful guide to online sober communities (r/stopdrinking, Women for Sobriety online, SMART online) and how to pair one with a private tracker.
- **Rule:** we never post promotional content on Reddit itself.

**Not worth it (yet):**
- "habit tracker app" (6,600 at KD 52) and "counter app" (KD 36): generic and hard.
- "day counter app" (3,600 at KD 13): mixed intent (relationships, countdowns). Test later.
- "help me quit drinking" (KD 41): hard, though high CPC.
- Drug, medication and AA-meeting content.

## 4. What competitors do that we can copy

- **Monument:** a page per sobriety stage ("one week sober: what to expect", "three weeks without alcohol", "30 days timeline") gets 250–900 visits a month each. This confirms plan v2's section B.
- **Rehab centres:** free calculators earn top-10 spots for "sobriety calculator" from sites with no app. A good calculator page is enough to rank.
- **Store listings:** Apple and Google Play rank top 5 for "sober tracker app", "sobriety counter app" and "quit drinking app". Our App Store and Play titles and subtitles are SEO for those searches. Check that both include "sober tracker / sobriety counter" (iOS is listed as "Drink Less: Alcohol Free Days").
- **Comparison pages:** Sunnyside ranks with "reframe vs sunnyside" and Oar with "reframe app cost". Competitors rank for each other's brand names, and the searchers are choosing an app right now.

## 5. Changes to the plan (priority order, all app-intent)

1. Sobriety calculator upgrade (6,600 at KD 5–7; we rank 45–75).
2. Retitle the day pages to "X days without alcohol". New day pages: 2, 4, 6, 8, 9, 11, 12, 21.
3. Sobriety chips guide + digital chip maker, plus a **sobriety gifts** page that uses it.
4. **Pink cloud** page (new).
5. **White knuckling sobriety** page (new) → Craving SOS.
6. **Recovery quotes** page (new), next to sobriety-quotes.
7. Reframe app reviews, Sunnyside review / alternative.
8. **AA alternatives** page (new).
9. 30 days without alcohol: before and after.
10. Online sober communities (r/stopdrinking) page.
11. Store listing check: keywords in the iOS and Play titles and subtitles.
12. Dry January 2027 (by Dec 1), AUDIT-C quiz.
