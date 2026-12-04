// Nurse Prep (SNLE Prep) app section. Served on nurseprep.shipailab.com (see proxy.ts): /x renders app/(nurseprep)/nurseprep/x,
// so links inside the section are root-relative ("/support"). Static files: public/nurseprep/<file> -> "/nurseprep/<file>".
export const NP_BASE = 'https://nurseprep.shipailab.com';
export const NP_NAME = 'SNLE Prep';
export const NP_EMAIL = 'contact@shipailab.com';
export const NP_PUBLISHER = 'Ship AI Solutions LLC';
export const NP_UPDATED = 'December 1, 2026';
export const NP_UPDATED_ISO = '2026-12-01';
export const NP_PACKAGE = 'com.shipailab.nurseprep';
// Flip to true when the Play listing is public. Until then the page says "coming soon" as plain text, not a dead button.
export const PLAY_LIVE = false;
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${NP_PACKAGE}`;
export const npUrl = (path = '') => `${NP_BASE}${path === '/' ? '' : path}`;
// Guide pages (SEO plan 2026-12-02). Facts from the SCFHS SNLE Examination Content Guideline (Sept 2025),
// text kept in ~/Desktop/scfhs-prep-app/sources/scfhs_snle_content_guideline_2025-09.txt.
// `ar` = the Arabic twin (hreflang pair). English slugs everywhere, Arabic pages live under /ar/.
export type NpGuideEntry = { path: string; title: string; published: string; modified: string; ar?: string; en?: string };
export const NP_GUIDES: NpGuideEntry[] = [
  { path: '/snle-exam', title: 'SNLE exam guide', published: '2026-12-02', modified: '2026-12-02', ar: '/ar/snle-exam' },
  { path: '/saudi-prometric-exam-for-nurses', title: 'Saudi Prometric exam for nurses', published: '2026-12-02', modified: '2026-12-02', ar: '/ar/saudi-prometric-exam-for-nurses' },
  { path: '/snle-practice-questions', title: 'SNLE practice questions with answers', published: '2026-12-02', modified: '2026-12-02', ar: '/ar/snle-sample-questions' },
  { path: '/mumaris-plus-guide-for-nurses', title: 'Mumaris Plus guide for nurses', published: '2026-12-02', modified: '2026-12-02', ar: '/ar/mumaris-plus-guide-for-nurses' },
  { path: '/scfhs-registration-for-nurses', title: 'SCFHS registration for nurses', published: '2026-12-03', modified: '2026-12-03' },
  { path: '/dataflow-scfhs-guide', title: 'DataFlow for SCFHS: steps, fees and time', published: '2026-12-03', modified: '2026-12-03', ar: '/ar/dataflow-scfhs' },
];
// Arabic guides (KP Saudi Arabia, Arabic, 2026-12-02: research/kp-ar-2026-12-02/ar-sa.csv).
export const NP_AR_GUIDES: NpGuideEntry[] = [
  { path: '/ar/snle-exam', title: 'اختبار الهيئة السعودية للتخصصات الصحية للتمريض', published: '2026-12-02', modified: '2026-12-02', en: '/snle-exam' },
  { path: '/ar/snle-sample-questions', title: 'نماذج اختبار الهيئة السعودية للتخصصات الصحية تمريض', published: '2026-12-02', modified: '2026-12-02', en: '/snle-practice-questions' },
  { path: '/ar/saudi-prometric-exam-for-nurses', title: 'حجز اختبار الهيئة في برومترك: الخطوات والرسوم والنتائج', published: '2026-12-02', modified: '2026-12-02', en: '/saudi-prometric-exam-for-nurses' },
  { path: '/ar/mumaris-plus-guide-for-nurses', title: 'ممارس بلس للتمريض: التسجيل والتصنيف والرسوم', published: '2026-12-03', modified: '2026-12-03', en: '/mumaris-plus-guide-for-nurses' },
  { path: '/ar/dataflow-scfhs', title: 'داتا فلو للهيئة السعودية للتخصصات الصحية: الخطوات والرسوم والمدة', published: '2026-12-03', modified: '2026-12-03', en: '/dataflow-scfhs-guide' },
];
export const NP_PAGES: { path: string; priority: number; lastmod?: string }[] = [
  { path: '/', priority: 1.0 },
  { path: '/support', priority: 0.4 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-of-service', priority: 0.2 },
  { path: '/disclaimer', priority: 0.3 },
  ...NP_GUIDES.map((g) => ({ path: g.path, priority: 0.8, lastmod: g.modified })),
  ...NP_AR_GUIDES.map((g) => ({ path: g.path, priority: 0.8, lastmod: g.modified })),
];
export const FAQ: { q: string; a: string }[] = [
  { q: 'Are these the real SNLE questions?', a: 'No. They are practice questions written for study. Real exam items are confidential, and this app does not use them or claim to.' },
  { q: 'Is SNLE Prep official?', a: 'No. It is an independent study app, not affiliated with the Saudi Commission for Health Specialties (SCFHS) or Prometric.' },
  { q: 'Is it free?', a: 'The first version is free, with every question and all three mock exams unlocked. There are no ads.' },
  { q: 'Do I need an internet connection?', a: 'No. The app works offline. It does not even ask for network access.' },
  { q: 'Are the questions in Arabic?', a: 'The app screens are in English and Arabic. The questions are in English, like the exam. Many explanations have an Arabic note you can open.' },
  { q: 'Does a mock exam score tell me if I will pass?', a: 'No. It shows how you did on that set of practice questions. Use it to find weak sections, not to predict the result.' },
  { q: 'What if I find a wrong or unclear question?', a: 'Email us the question and what is wrong. We fix questions in app updates.' },
  { q: 'Where is my progress stored?', a: 'Only on your phone. We have no account system and no server, so we cannot see or recover it.' },
];
