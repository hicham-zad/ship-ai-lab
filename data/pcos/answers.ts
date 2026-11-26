/*
 * Answer-first boxes and topic-tied app prompts for the PCOS pages (2026-11-13).
 *
 * `a`   = the direct answer to the page's main query, 35 to 60 words, shown at the top of the page for snippets and
 *         AI overviews. Every fact is already on the page itself (sections, FAQ or sources); do not add new facts here.
 * `cta` = why opening the tracker helps with this exact topic. Replaces the generic "Track it in the app" text.
 * `updated` = per-page date override (ISO). Without it the page uses PCOS_GUIDES_UPDATED.
 */

export interface PcosAnswer {
  q: string;
  a: string;
  cta?: string;
  updated?: string;
}

export const PCOS_ANSWERS: Record<string, PcosAnswer> = {
  // ---- features with search demand
  'late-period-check': {
    q: 'Is a late period normal with PCOS?',
    a: 'Long cycles are common with PCOS because ovulation happens less often. If you could be pregnant, take a test first. A cycle over 45 days is worth mentioning to your doctor, and 3 months or more with no period is worth a visit, even if you feel fine.',
    updated: '2026-11-13',
  },
  'endometriosis-pain-tracker': {
    q: 'What should an endometriosis pain diary record?',
    a: 'NICE says a pain and symptom diary helps your talks with doctors. Record pain from 0 to 10 each day, where it hurts, bleeding and clots, and what you took for it. A few cycles of entries show whether the pain follows your period.',
  },

  // ---- calculators and quizzes
  'homa-ir-calculator': {
    q: 'How do you calculate HOMA-IR?',
    a: 'HOMA-IR = fasting glucose (mg/dL) × fasting insulin (µIU/mL) ÷ 405, or glucose in mmol/L × insulin ÷ 22.5. There is no single official cut-off: many studies use 2.5 and above for insulin resistance, and under 1.0 is usually called insulin-sensitive.',
    cta: 'Log your fasting glucose with each test, so your doctor sees the trend instead of one number.',
    updated: '2026-11-13',
  },
  'lh-fsh-ratio-calculator': {
    q: 'What LH:FSH ratio suggests PCOS?',
    a: 'Divide LH by FSH from the same test, taken on cycle day 2 to 5. A ratio around 1 is typical; 2:1 or more is often discussed with PCOS. It is not part of the diagnosis: PCOS needs two of irregular cycles, high androgens and polycystic ovaries.',
    cta: 'Your cycle history is the first PCOS criterion. Log period days so you know which day your blood test fell on.',
    updated: '2026-11-13',
  },
  'free-androgen-index-calculator': {
    q: 'How is the free androgen index calculated?',
    a: 'FAI = total testosterone (nmol/L) ÷ SHBG (nmol/L) × 100. There is no single normal range: for adult women, one NHS lab uses 0.3 to 5.6 and another 0.7 to 10.9. Always read your result against the range printed on your own report.',
    cta: 'Log acne, hair growth and hair loss days next to your cycles, the signs a doctor weighs with your FAI.',
    updated: '2026-11-13',
  },
  'ferriman-gallwey-score': {
    q: 'What Ferriman-Gallwey score means hirsutism?',
    a: 'The modified Ferriman-Gallwey score rates 9 body areas from 0 to 4, for a total of 0 to 36. The 2023 international PCOS guideline uses a score of 4 to 6 or more to detect hirsutism, depending on ethnicity. Older studies used 8.',
    cta: 'Log hair growth in the app and re-score every few months, so a doctor sees whether treatment is working.',
    updated: '2026-11-13',
  },
  'do-i-have-pcos-quiz': {
    q: 'How do I know if I have PCOS?',
    a: 'Doctors diagnose PCOS in adults when you have two of three features, after other causes are ruled out: irregular cycles, signs of high androgens (like excess hair growth) and polycystic ovaries on a scan. A quiz can show which features you match, not diagnose you.',
    cta: 'Irregular cycles are criterion one. A few months of logged period dates is the evidence your doctor will ask for.',
    updated: '2026-11-13',
  },
  'endometriosis-quiz': {
    q: 'What are the signs of endometriosis?',
    a: 'NICE says doctors should suspect endometriosis with one or more of: long-term pelvic pain, period pain that affects daily life, pain during or after sex, pain when pooing or peeing during your period, and fertility problems with any of these. Only a doctor can diagnose it.',
    cta: 'NICE recommends a pain and symptom diary. Log pain by day and place so your appointment starts with facts.',
    updated: '2026-11-13',
  },
  'pcos-pregnancy-test': {
    q: 'When should I take a pregnancy test with PCOS?',
    a: 'With irregular periods you may not know when your period is due. The NHS says to test at least 21 days after you last had unprotected sex. PCOS does not cause false positives, but late ovulation means early tests are often negative.',
    cta: 'Log period starts so you always know your cycle day, and when a test makes sense.',
    updated: '2026-11-13',
  },
  'period-blood-clots': {
    q: 'Are period blood clots normal?',
    a: 'Small clots on heavier days are common. The NHS lists clots larger than about 2.5 cm (a 10p coin, close to a US quarter) as a sign of heavy periods, along with changing pads every 1 to 2 hours. A PBAC score of 100 or more points to heavy bleeding.',
    cta: 'Log clots and pad changes each day. Your doctor can read a PBAC-style record far better than a memory.',
    updated: '2026-11-13',
  },
  'period-every-2-weeks': {
    q: 'Is it normal to get your period every 2 weeks?',
    a: 'No. FIGO limits for ages 18 to 45 put a normal cycle at 24 to 38 days, so a period every 14 days is too frequent. First check whether it is really a period: bleeding between periods is always worth seeing a doctor about.',
    cta: 'Log every bleeding day for two or three cycles, so a doctor can tell periods from spotting.',
    updated: '2026-11-13',
  },

  // ---- PCOS explained
  'pcos-new-name-pmos': {
    q: 'What is the new name for PCOS?',
    a: 'PCOS is now called polyendocrine metabolic ovarian syndrome (PMOS). The name was published in The Lancet on May 12, 2026, after a global process led by Monash University. It is the same condition: if you have a PCOS diagnosis, you have PMOS.',
  },
  'polycystic-ovaries-meaning': {
    q: 'What does polycystic ovaries mean?',
    a: 'It means ovaries with more follicles than usual (20 or more in one ovary on a modern scan) or a volume of 10 mL or more. The follicles are eggs that were not released, not harmful cysts. Polycystic ovaries alone are not PCOS.',
    cta: 'A scan is one of three PCOS criteria. Logging cycles and symptoms covers the other two.',
    updated: '2026-11-13',
  },
  'is-pcos-genetic': {
    q: 'Is PCOS genetic?',
    a: 'Partly. PCOS often runs in families, and a Dutch twin study found identical twins about twice as alike for PCOS as non-identical twins. Gene studies found at least 14 gene regions involved. There is no single PCOS gene and no genetic test for it.',
    updated: '2026-11-13',
  },
  'pcos-hair-loss': {
    q: 'Can PCOS cause hair loss?',
    a: 'Yes. High androgens with PCOS can cause female pattern hair loss: thinning on the top of the head and a wider parting. But hair loss alone is a weak sign of PCOS, and the 2023 guideline recommends no supplement for it. See a GP to check the cause.',
    cta: 'Log hair loss days with your cycles and take a monthly photo of your parting to see real change.',
  },
  'pcos-facial-hair': {
    q: 'How do you reduce PCOS facial hair?',
    a: 'The 2023 guideline recommends the combined pill, laser or light therapy for facial hair, and anti-androgens if there is not enough improvement after at least 6 months. Shaving, waxing or threading treat the hair you have meanwhile. No natural remedy has good evidence.',
    cta: 'Log hair growth and treatment start dates, so after 6 months you and your doctor can judge what worked.',
    updated: '2026-11-13',
  },
  'getting-pregnant-with-pcos': {
    q: 'Can you get pregnant with PCOS?',
    a: 'Yes. Many people with PCOS get pregnant, some naturally and some with treatment. PCOS makes ovulation less frequent, so it can take longer. Under the 2023 guideline, letrozole is the first-line medicine to help you ovulate.',
    cta: 'Logged cycle lengths show how often you ovulate, one of the first things a fertility doctor asks about.',
    updated: '2026-11-13',
  },
  'best-diet-for-pcos': {
    q: 'What is the best diet for PCOS?',
    a: 'There is no single best diet. The 2023 international PCOS guideline found no evidence that any one diet beats another for weight, hormones, fertility or mood. Any healthy eating pattern you can keep up has benefits, alongside regular physical activity.',
    cta: 'Scan packaged food to see added sugar and fiber with the reason for each grade, without a meal plan to buy.',
  },

  // ---- endometriosis
  'pcos-vs-endometriosis': {
    q: 'What is the difference between PCOS and endometriosis?',
    a: 'Endometriosis is mainly a pain condition: tissue like the womb lining grows outside the womb. PCOS, now called PMOS, is a hormone and metabolic condition that mainly affects cycles and ovulation. Both can affect fertility, and you can have both, though it is uncommon.',
    cta: 'Log cycle dates for PCOS and pain by day and place for endometriosis, in one diary.',
    updated: '2026-11-13',
  },
  'endometriosis-flare-up': {
    q: 'What helps an endometriosis flare up?',
    a: 'The NHS suggests painkillers like ibuprofen or paracetamol, heat on your tummy, warm baths and gentle exercise. Get urgent advice the same day if pain is severe or worse than usual and painkillers have not helped. There is no standard length for a flare.',
    cta: 'Log each flare with pain level, place and what helped. A few cycles show your pattern.',
  },
  'adenomyosis-vs-fibroids': {
    q: 'What is the difference between adenomyosis and fibroids?',
    a: 'Fibroids are separate non-cancerous growths in or around the womb that a scan can count and measure. Adenomyosis is the womb lining growing into the muscle wall itself. Both cause heavy, painful periods, and they need different treatments.',
    cta: 'Log heavy days, clots and pain, so your doctor can compare them with what the scan shows.',
    updated: '2026-11-13',
  },

  // ---- app comparisons
  'best-pcos-apps': {
    q: 'What is the best app for PCOS?',
    a: 'It depends on what you need. For meal plans: PCOS Pal or Cysterhood, both paid. For free information: AskPCOS from Monash University. For a free, private record of irregular cycles, symptoms and pain to show your doctor: PCOS & Endo Tracker.',
  },
  'pcos-pal-alternative': {
    q: 'Is PCOS Pal free?',
    a: 'PCOS Pal is free to download, but its App Store listing says it works through a paid subscription or a Lifetime purchase. In the US the annual plan is $69.99 and Lifetime is $69 or $199 (checked November 10, 2026).',
  },
  'cysterhood-alternative': {
    q: 'How much does Cysterhood cost?',
    a: 'On the US App Store (checked November 10, 2026), Cysterhood monthly plans are $27.99 to $29.99 and annual plans are $149.99, $209.00 or $214.99. The app is free to download; the program is a paid membership.',
  },
  'pcos-polly-alternative': {
    q: 'Is PCOS Polly free?',
    a: 'PCOS Polly is free to download, but most features need a membership, listed from $9.99 to $79.99 on the US App Store (checked November 10, 2026). Its privacy label lists health data as linked to you.',
  },
};
