// Renders scripts/guide-images/out/*.html to images in public/affirmella/guides or public/nurseprep/guides
// (1600x900 webp for articles, full-size png for the downloadable templates in public/affirmella/templates).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const puppeteer = createRequire('/Users/Apple/Desktop/ElixRank/elixrank/package.json')('puppeteer');
const ROOT = new URL('../../', import.meta.url).pathname;
const OUT = `${ROOT}scripts/guide-images/out/`;
// Title written into each file's EXIF (ImageDescription) with author + copyright, same as the TikoNote blog images.
const TITLES = {
  'vision-board-7-steps': 'How to make a vision board in 7 steps',
  'vision-board-what-to-put-on-it': 'What to put on a vision board',
  'digital-vision-board-3-ways': '3 free ways to make a digital vision board',
  'vision-board-app-checklist': 'Checklist before you pay for a vision board app',
  'affirmation-rewrite-i-will-to-i-am': 'How to write an affirmation in the present tense',
  'daily-affirmation-routine': 'A daily affirmation routine',
  '369-method-3-6-9': 'The 369 method in one day',
  '369-method-33-days': '369 method 33-day tracker',
  'snle-blueprint-chart': 'SNLE blueprint chart',
  'snle-exam-day-timeline': 'SNLE exam day timeline',
  'saudi-prometric-booking-steps': 'Saudi Prometric exam booking steps',
  'saudi-prometric-test-day-checklist': 'Saudi Prometric test day checklist',
  'template-2027-phone': '2027 vision board template: phone wallpaper',
  'template-2027-printable': '2027 vision board template: printable',
  'template-2027-desktop': '2027 vision board template: desktop wallpaper',
  'law-of-assumption-5-steps': 'Law of assumption in 5 steps',
  'law-of-assumption-vs-attraction': 'Law of assumption vs law of attraction',
  'morning-affirmation-5-minutes': 'A 5-minute morning affirmation routine',
  'morning-affirmation-believable-rewrite': 'Morning affirmations: from too big to believable',
  'self-love-affirmation-ladder': 'The self-love affirmation ladder',
  'self-love-values-exercise': 'A 10-minute values exercise',
  'money-affirmation-action-pairs': 'Money affirmations paired with money habits',
  'money-affirmation-rewrite': 'From money worry to a believable money affirmation',
  'snle-scenario-question-steps': 'How to answer an SNLE scenario question',
  'mumaris-plus-steps': 'Mumaris Plus registration steps',
  'mumaris-plus-nurse-fees': 'SCFHS fees for nurses',
  'vision-board-ideas-life-areas': 'Vision board ideas by life area',
  'vision-board-examples-three': 'Three vision board examples',
  'how-to-manifest-6-steps': 'How to manifest something in 6 steps',
  'manifest-wish-to-plan': 'Manifestation example: from wish to plan',
  'affirmations-for-women-situations': 'Affirmations for women by situation',
  'affirmations-for-women-rewrite': 'Affirmations for women: from too big to believable',
  'dataflow-scfhs-steps': 'DataFlow application steps for SCFHS',
  'dataflow-scfhs-fees': 'DataFlow SCFHS fees for nurses',
  'dataflow-scfhs-steps-ar': 'خطوات التقديم في داتا فلو للهيئة السعودية للتخصصات الصحية',
  'dataflow-scfhs-fees-ar': 'رسوم داتا فلو للهيئة السعودية للتخصصات الصحية للتمريض',
  'mumaris-plus-steps-ar': 'خطوات التسجيل المهني في ممارس بلس',
  'mumaris-plus-nurse-fees-ar': 'رسوم الهيئة السعودية للتخصصات الصحية للتمريض',
  'affirmation-anxiety-routine': "A 2-minute routine for anxious moments",
  'affirmation-love-weekly-actions': "Love affirmations paired with a weekly action",
  'affirmation-sleep-routine': "A 5-minute bedtime affirmation routine",
  'scfhs-path-for-nurses': 'The SCFHS registration path for nurses',
  'words-of-affirmation-specific': 'Words of affirmation: from vague to specific',
  'subliminal-studies-results': 'What studies of subliminal self-help tapes found',
  'snle-blueprint-chart-ar': 'مخطط أقسام اختبار الهيئة للتمريض SNLE',
  'snle-exam-day-timeline-ar': 'الجدول الزمني ليوم اختبار الهيئة للتمريض',
  'snle-scenario-question-steps-ar': 'خطوات حل سؤال سيناريو في اختبار الهيئة للتمريض',
  'saudi-prometric-booking-steps-ar': 'خطوات حجز اختبار الهيئة للتمريض',
  'saudi-prometric-test-day-checklist-ar': 'قائمة يوم اختبار الهيئة للتمريض',
};
const exif = (name) => ({ IFD0: { ImageDescription: TITLES[name] ?? name, Artist: 'Hicham Zaidi', Copyright: '© 2026 Ship AI Solutions LLC' } });
const NP = new Set(['scfhs-path-for-nurses', 'dataflow-scfhs-steps-ar', 'dataflow-scfhs-fees-ar', 'mumaris-plus-steps-ar', 'mumaris-plus-nurse-fees-ar', 'dataflow-scfhs-steps', 'dataflow-scfhs-fees', 'snle-scenario-question-steps', 'mumaris-plus-steps', 'mumaris-plus-nurse-fees', 'snle-blueprint-chart-ar', 'snle-exam-day-timeline-ar', 'snle-scenario-question-steps-ar', 'saudi-prometric-booking-steps-ar', 'saudi-prometric-test-day-checklist-ar', 'snle-blueprint-chart', 'snle-exam-day-timeline', 'saudi-prometric-booking-steps', 'saudi-prometric-test-day-checklist']);
const b = await puppeteer.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
for (const f of fs.readdirSync(OUT).filter((x) => x.endsWith('.html'))) {
  const name = f.replace('.html', '');
  const html = fs.readFileSync(OUT + f, 'utf8');
  const [, w, h] = html.match(/width="(\d+)" height="(\d+)"/);
  await p.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
  await p.goto('file://' + OUT + f, { waitUntil: 'load' });
  await new Promise((r) => setTimeout(r, 300));
  const png = await p.screenshot({ type: 'png' });
  if (name.startsWith('template-')) {
    const file = name.replace('template-2027-', 'vision-board-2027-').replace('-phone', '-phone-wallpaper');
    await sharp(png).withExif(exif(name)).png({ compressionLevel: 9 }).toFile(`${ROOT}public/affirmella/templates/${file}.png`);
    await sharp(png).resize({ width: 480 }).withExif(exif(name)).webp({ quality: 82 }).toFile(`${ROOT}public/affirmella/templates/${file}-preview.webp`);
  } else {
    const dir = `${ROOT}public/${NP.has(name) ? 'nurseprep' : 'affirmella'}/guides`;
    fs.mkdirSync(dir, { recursive: true });
    await sharp(png).withExif(exif(name)).webp({ quality: 88 }).toFile(`${dir}/${name}.webp`);
  }
  console.log('rendered', name, w, h);
}
await b.close();
