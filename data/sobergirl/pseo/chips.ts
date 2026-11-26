import type { Article } from '../articles';
import { figure } from './shared';

// Sobriety chips hub (plan section A): the colours and meanings, a free digital chip, and a plain
// statement that chips are a twelve-step tradition and Sober Girl is not AA. Colours are the "typical"
// list from the Sobriety coin article, and the page says they vary by group.

export const CHIP_ARTICLES: Article[] = [
  {
    slug: 'sobriety-chips',
    kicker: 'Milestones',
    sources: [],
    metaTitle: 'Sobriety Chip Colors: 24 Hours to 1 Year + Free Virtual Chip',
    metaDescription:
      'Make a free virtual sobriety chip: enter your sober date and download a PNG. AA chip colors too: silver 24 hours, red 30 days, green 90, bronze 1 year.',
    h1: 'Sobriety chips and coins: colors, meanings and a free digital chip',
    dek: 'Make a free digital chip for your milestone, then see what the colors mean, where chips came from, and how to mark a day without one.',
    quickAnswer:
      'A sobriety chip (or coin) is a token that marks time without drinking. In twelve-step groups they are usually given at 24 hours, then at 30, 60 and 90 days, then at 6 and 9 months and each year, and the typical colors are silver for 24 hours, red for 30 days, gold for 60, green for 90 and bronze for a year [[coinWiki]]. There is no official AA chip, the system is optional, and colors and intervals vary by group [[coinWiki]]. You can make a free digital chip above, and Sober Girl awards its own badges at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days.',
    keywords: ['sobriety chips', 'sobriety chip', 'sobriety coin', 'aa sobriety coin', 'sobriety coins aa', 'aa sobriety chip', 'sobriety chip colors', 'sober chip maker', 'digital sobriety chip', 'sobriety coin colors'],
    heroAlt:
      'Sobriety chip colors chart for the first year: silver 24 hours, red 1 month, gold 2 months, green 3 months, purple 4, pink 5, dark blue 6, copper 7, red 8, purple 9, gold 10, green 11 months and bronze at 1 year',
    heroImage: 'sobriety-chip-colors-chart',
    heroTitle: 'Sobriety chip colors: the first year',
    sections: [
      {
        id: 'maker',
        h2: 'Make a free digital sobriety chip',
        blocks: [
          {
            t: 'p',
            x: 'Enter the date of your last drink and pick up the chip for your latest milestone, or choose any chip from 24 hours to 20 years. Add a name if you want one on it. Download it as a PNG to keep, print, or share with the person who helped you get there.',
          },
          { t: 'chipmaker' },
        ],
      },
      {
        id: 'colors',
        h2: 'Sobriety chip colors and what they mark',
        blocks: [
          {
            t: 'p',
            x: 'The usual pattern is a chip at 24 hours, then monthly in the first stretch, then yearly. The list below is the typical set. Groups differ in whether they use chips at all and in which colors they assign [[coinWiki]], so treat it as a guide, not a rule.',
          },
          {
            t: 'table',
            caption: 'Typical colors from the Sobriety coin article [[coinWiki]]. Practices vary by group, and Wikipedia is a secondary source that cites AA’s own history.',
            head: ['Milestone', 'Typical color', 'Sober Girl badge'],
            rows: [
              ['24 hours', 'Silver', 'Day 1'],
              ['30 days (1 month)', 'Red', 'Day 30'],
              ['60 days (2 months)', 'Gold', 'Day 60'],
              ['90 days (3 months)', 'Green', 'Day 90'],
              ['6 months', 'Dark blue', 'Day 180'],
              ['9 months', 'Purple', 'None (the counter shows it)'],
              ['1 year and each year after', 'Bronze', 'Day 365'],
            ],
          },
          {
            t: 'h3',
            x: 'Every chip in the first year, month by month',
          },
          {
            t: 'p',
            x: 'The short table above skips months. The typical sequence has thirteen basic coins in the first year, and the same color can come round twice, so one color does not always mean one milestone [[coinWiki]]. Green is the clearest case: it is the 90-day chip and also the 11-month chip. After the one-year bronze chip, every later yearly chip is traditionally bronze too [[coinWiki]].',
          },
          {
            t: 'table',
            caption: 'Typical first-year sequence from the Sobriety coin article [[coinWiki]]. Groups differ, and some skip months or use other colors.',
            head: ['Time sober', 'Typical chip color'],
            rows: [
              ['24 hours', 'Silver'],
              ['30 days (1 month)', 'Red'],
              ['60 days (2 months)', 'Gold'],
              ['90 days (3 months)', 'Green'],
              ['4 months', 'Purple'],
              ['5 months', 'Pink'],
              ['6 months', 'Dark blue'],
              ['7 months', 'Copper'],
              ['8 months', 'Red'],
              ['9 months', 'Purple'],
              ['10 months', 'Gold'],
              ['11 months', 'Green'],
              ['1 year, then every year', 'Bronze'],
            ],
          },
          {
            t: 'p',
            x: 'A standard chip is about the size of a poker chip, 34 mm (1.34 in) across, and a larger version is 39 mm (1.5 in) [[coinWiki]]. The AA logo has not been licensed for use on medallions, so chips sold online come from private companies, not from AA [[coinWiki]].',
          },
          figure(
            'sobriety-chips-colors',
            'A row of seven chips from silver at 24 hours to bronze at 1 year with the usual milestone under each',
            'Typical sobriety chip colors',
            'Typical colors only. Groups differ. Example illustration.',
          ),
        ],
      },
      {
        id: 'history',
        h2: 'Where sobriety chips came from',
        blocks: [
          {
            t: 'p',
            x: 'Marking sobriety with a token is older than AA. Temperance societies gave medallions to members who pledged to stop drinking, and a nun in Akron, Sister Ignatia, gave newly released patients a Sacred Heart medallion [[coinWiki]]. The AA chip tradition is believed to have begun in Indianapolis in 1942, though the exact origin is unclear, and giving chips is attributed to a group in Elmira, New York, in 1947 [[coinWiki]]. The raised-center bronze medallion most people picture was first made commercially in 1973 [[coinWiki]].',
          },
          {
            t: 'p',
            x: 'Counting also comes from that world. In AA, members count from the first full day without a drink [[coinWiki]], which is the same rule Sober Girl uses for its day 1.',
          },
        ],
      },
      {
        id: 'not-aa',
        h2: 'Chips are a tradition, not a requirement',
        blocks: [
          {
            t: 'callout',
            kind: 'note',
            title: 'We are not AA',
            x: 'There is no official AA medallion or chip. The chips are part of AA culture but are not conference-approved, and the chip system is optional and not part of all groups [[coinWiki]]. Sober Girl is a separate app made by ShipAI Lab. The digital chip above is a keepsake, not an AA product, and we have no affiliation with Alcoholics Anonymous.',
          },
          {
            t: 'p',
            x: 'You do not need a group, a sponsor or a chip to count your days. Plenty of people want something to hold or share when they reach 30 days or a year, and others prefer a note in a journal. All of that is a valid way to mark it.',
          },
        ],
      },
      {
        id: 'without',
        h2: 'Marking a milestone without a chip',
        blocks: [
          {
            t: 'ul',
            items: [
              'Take a screenshot of your counter on the day, with the money saved beside it.',
              'Spend part of the money you saved on one thing you will keep, and write the day on the receipt.',
              'Write three lines about who you were on day 1 and who you are now. The [journal prompts](/sobergirl/sober-journal-prompts) can start you off.',
              'Tell one person the number. Hearing someone say well done is the part chips were always for.',
            ],
          },
          {
            t: 'p',
            x: 'In Sober Girl, the badge for each milestone is awarded automatically, and the tree grows a stage at the same days. Plus adds shareable milestone cards. See what to expect around each one in [sobriety milestones](/sobergirl/sobriety-milestones), or work out your day count with the [sobriety calculator](/sobergirl/sobriety-calculator).',
          },
          { t: 'cta', title: 'Earn every badge automatically', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. Free to start.' },
        ],
      },
    ],
    faqs: [
      { q: 'What color is the 30-day sobriety chip?', a: 'Red is the typical 30-day color, with silver for 24 hours, gold for 60 days and green for 90 days. Groups differ, and there is no official AA chip, so the color you are given may not match.' },
      { q: 'What does the green sobriety chip mean?', a: 'Green is the typical 90-day (3 month) chip. In the usual first-year sequence it comes round again at 11 months. Colors vary by group, so ask yours if you want to be sure.' },
      { q: 'What color is the 1-year sobriety chip?', a: 'Bronze. Chips after the first year are traditionally bronze as well.' },
      { q: 'What is a virtual sobriety chip?', a: 'A digital version of the token, shown on a screen or saved as an image. You can make one free above: enter your sober date, pick a milestone, add a name if you like and download a PNG.' },
      { q: 'What are the sobriety chip colors in order?', a: 'The typical first-year order is silver (24 hours), red (1 month), gold (2), green (3), purple (4), pink (5), dark blue (6), copper (7), red (8), purple (9), gold (10), green (11) and bronze at 1 year and every year after. Groups differ.' },
      { q: 'How big is a sobriety coin?', a: 'The standard size is about 34 mm (1.34 in), with a larger 39 mm (1.5 in) version. Sizes differ between makers.' },
      { q: 'Do I have to be in AA to have a sobriety chip?', a: 'No. Chips are a twelve-step tradition, and the system is optional even within AA. You can make a digital chip above or mark the day your own way.' },
      { q: 'Is a sobriety coin the same as a sobriety chip?', a: 'Yes. Coin, chip and medallion are used for the same thing: a token marking a length of time without drinking. Which word you hear depends on the group and the region.' },
      { q: 'When do you get your first sobriety chip?', a: 'Usually at 24 hours, then at 30, 60 and 90 days, then at 6 and 9 months and each year. AA counts from the first full day without a drink.' },
      { q: 'Does Sober Girl give out chips?', a: 'Sober Girl has milestone badges at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days, plus a tree that grows with your count. It is not affiliated with AA, and the badges are its own.' },
    ],
    related: ['sobriety-milestones', 'sobriety-calculator', '30-days-sober', '90-days-sober', '1-year-sober', 'sobriety-gifts'],
    shots: [
      { file: 'milestones', alt: 'Sober Girl milestones screen showing the badges from 1 day up to 365 days', title: 'Badges that arrive on their own', caption: 'Badges at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. Example data.' },
      { file: 'share', alt: 'Sober Girl shareable milestone card with a day count', title: 'A card to share', caption: 'Shareable milestone cards are part of Plus. Example data.' },
    ],
  },
];
