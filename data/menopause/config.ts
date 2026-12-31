// Menopause Symptom Tracker section. Served on menopause.shipailab.com (see proxy.ts): menopause.shipailab.com/x renders
// app/(menopause)/menopause/x, so links inside the section are root-relative ("/support"). Static files: public/menopause/.
export const MP_BASE = 'https://menopause.shipailab.com';
export const MP_NAME = 'Menopause Symptom Tracker';
export const MP_EMAIL = 'contact@shipailab.com';
export const MP_PUBLISHER = 'Ship AI Solutions LLC';
export const MP_UPDATED = 'December 16, 2026';
export const MP_UPDATED_ISO = '2026-12-16';

export const MP_PACKAGE = 'app.menopausesymptomtracker';
// Flip PLAY_LIVE to true once the Play listing is public: the button then links instead of saying "coming soon".
export const PLAY_LIVE = false;
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${MP_PACKAGE}`;

export const mpUrl = (path = '') => `${MP_BASE}${path === '/' ? '' : path}`;

export const MP_PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/support', priority: 0.4 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-of-service', priority: 0.2 },
];

export const MP_SYMPTOMS = [
  'Hot flashes', 'Night sweats', 'Sleep problems', 'Mood changes', 'Anxiety', 'Brain fog', 'Fatigue', 'Joint aches', 'Headaches',
  'Heart palpitations', 'Vaginal dryness', 'Low libido', 'Bladder changes', 'Hair thinning', 'Dry skin', 'Weight changes',
];

export const MP_FAQ = [
  { q: 'What can I track in a menopause symptom tracker?', a: 'Hot flashes (with a one-tap counter and time of day), 22 symptoms rated none, mild, moderate or severe, sleep quality, bleeding or periods, and the medication, HRT or supplements you take. Everything is saved the moment you tap.' },
  { q: 'Does it work for perimenopause?', a: 'Yes. When you start, you say where you are: periods still regular, irregular, stopped for a while, hysterectomy or oophorectomy, or not sure. The period log adapts to that, and it is hidden after surgery.' },
  { q: 'Can I show my doctor?', a: 'Yes. Pro makes a one-page PDF for the last 30, 90 or 180 days: hot flashes per day, how often each symptom happened and how bad it was, periods, medication, and your notes. Share it from your phone before the appointment.' },
  { q: 'Do I need an account? Where is my data?', a: 'No account. Your entries are stored on your phone only. There is no server, no ads and no analytics. Export a CSV from Settings any time.' },
  { q: 'Does it work offline?', a: 'Yes. Logging, the calendar, patterns, reminders and reports all work with no internet.' },
  { q: 'What is free and what is Pro?', a: 'Tracking, calendar, patterns, period log, medication reminders and CSV export are free. Pro adds the doctor report PDF, as a yearly plan or a one-time lifetime purchase.' },
  { q: 'Does the app diagnose menopause or give medical advice?', a: 'No. It records what you log and shows simple counts, such as hot flashes on nights after poor sleep. It cannot say what caused a symptom or whether you are in menopause. See a doctor about symptoms, especially bleeding after your periods have stopped.' },
];
