export const MK_BASE = 'https://shipailab.com/measure-kit';
export const MK_PLAY_URL = 'https://play.google.com/store/apps/details?id=app.measurekit.tools';
export const MK_FEATURES_UPDATED = '2026-10-16';

export interface Shot {
  file: string; // file name in /public/measure-kit
  alt: string;
  caption: string;
}

export interface Feature {
  slug: string;
  name: string;
  tier: 'Free' | 'Pro';
  short: string; // one line for cards
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string]; // [plain, highlighted]
  lede: string;
  shot: Shot;
  sections: { h2: string; paras: string[] }[];
  stepsH2: string;
  steps: { t: string; d: string }[];
  usesH2: string;
  uses: { t: string; d: string }[];
  limitsH2: string;
  limits: string[];
  faq: [string, string][];
  related: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: 'compass-app',
    name: 'Compass',
    tier: 'Free',
    short: 'A digital compass with true or magnetic north and a calibration prompt.',
    metaTitle: 'Compass App: True North & Magnetic Heading on Phone',
    metaDescription:
      'A clean digital compass app with heading in degrees, cardinal direction, true or magnetic north and a calibration prompt. Free, no account, no ads.',
    keywords: ['compass app', 'digital compass', 'phone compass', 'true north compass app', 'magnetic north app', 'heading app', 'free compass app'],
    h1: ['A compass app that shows', 'true north or magnetic north.'],
    lede:
      'Hold your phone flat and read your heading in degrees with the cardinal direction beside it. Switch between true north and magnetic north, and recalibrate if the reading looks off.',
    shot: {
      file: 'compass.png',
      alt: 'Measure Kit compass showing a heading in degrees with a cardinal direction and a rotating dial',
      caption: 'Heading in degrees, the cardinal direction and a dial that turns with you.',
    },
    sections: [
      {
        h2: 'True north versus magnetic north',
        paras: [
          'A magnetic compass points at the magnetic north pole, which is not in the same place as the geographic one. The gap between them, called declination, changes with where you are and can be several degrees. A map is drawn against true north, so using the wrong one can send you off line.',
          'Measure Kit lets you choose. True north needs your approximate location to work out the declination, so the app asks for location permission when you turn it on. If true north is not available at that moment, the app tells you and keeps showing magnetic heading rather than a wrong number.',
        ],
      },
      {
        h2: 'Reading the heading',
        paras: [
          'The dial rotates smoothly as you turn, and the large readout gives the heading in degrees together with the cardinal direction, such as north-east or south-south-west. The compass locks the screen to portrait, so the dial stays put while you rotate your body.',
          'Hold the phone flat and away from magnets, speakers, car dashboards and metal desks. Anything that bends the local magnetic field will bend your reading too.',
        ],
      },
      {
        h2: 'The figure-eight calibration prompt',
        paras: [
          'When the phone\'s sensor reports low accuracy, a card appears with a figure-eight animation. Move the phone through a slow figure-eight in the air for a few seconds and the sensor re-learns its surroundings. The prompt disappears once the accuracy recovers.',
        ],
      },
    ],
    stepsH2: 'How to get a reliable compass reading',
    steps: [
      { t: 'Open Compass and allow location', d: 'Location is only used to work out true north. The compass still works in magnetic mode without it.' },
      { t: 'Choose true or magnetic north', d: 'Use true north with a map, and magnetic north when you want what a physical compass would show.' },
      { t: 'Hold the phone flat and still', d: 'Keep it away from magnets, cases with magnetic clasps and large steel objects.' },
      { t: 'Calibrate if prompted', d: 'Follow the figure-eight card. Then save the heading if you need to keep it.' },
    ],
    usesH2: 'Everyday uses for a phone compass',
    uses: [
      { t: 'Hiking and orienting a map', d: 'Set the heading to true north and line the map up with the terrain.' },
      { t: 'Finding which way a room or window faces', d: 'Useful for plants, solar panels and furniture placement.' },
      { t: 'Pitching a tent or parking a caravan', d: 'Check wind direction or morning sun before you settle in.' },
      { t: 'Prayer direction and orientation checks', d: 'Read a heading in degrees and compare it with a bearing you already know.' },
    ],
    limitsH2: 'Limits worth knowing',
    limits: [
      'Phone compasses rely on a small magnetometer and are easily thrown off by nearby metal and electronics. Move away from interference and recalibrate.',
      'True north needs location. Indoors or underground it may be unavailable, and the app then falls back to magnetic north.',
      'Do not rely on any phone compass as your only navigation tool in remote areas.',
    ],
    faq: [
      ['Is the compass app free?', 'Yes, with no limits, no ads and no account.'],
      ['Why does the compass ask for my location?', 'Only to work out the difference between true and magnetic north for where you are. If you decline, the compass still works with magnetic north.'],
      ['Why is my compass pointing the wrong way?', 'Usually interference or a sensor that needs calibration. Move away from metal and magnets, then move the phone in a figure-eight when the prompt appears.'],
      ['Does it work without internet?', 'Yes. The compass uses the phone\'s sensors and does not need a connection.'],
      ['Can I save a heading?', 'Yes. The save button stores the heading and the north reference in History.'],
    ],
    related: [ 'protractor-app'],
  },
  {
    slug: 'protractor-app',
    name: 'Protractor',
    tier: 'Free',
    short: 'Two draggable arms, angle and reflex angle readout, and a gentle snap to whole degrees.',
    metaTitle: 'Protractor App: Measure Any Angle on Your Phone',
    metaDescription:
      'A free protractor app with two draggable arms, live angle and reflex angle readout, quick 45°, 90° and 135° presets and haptic ticks. No account needed.',
    keywords: ['protractor app', 'angle measure app', 'angle finder app', 'digital protractor', 'measure angle with phone', 'free protractor app'],
    h1: ['A protractor app you', 'drag with two fingers.'],
    lede:
      'Place a small object at the centre of the dial and drag both arms to its sides. The angle and the reflex angle appear instantly, and the arms nudge to whole degrees so the number stays clean.',
    shot: {
      file: 'protractor.png',
      alt: 'Measure Kit protractor with two arms set to 60 degrees and a reflex angle of 300 degrees',
      caption: 'Angle and reflex angle update as you drag either arm.',
    },
    sections: [
      {
        h2: 'A protractor that reads both angles',
        paras: [
          'A school protractor stops at 180°. Measure Kit draws a full circle with a fine tick scale and gives you two readings at once: the angle between the arms and the reflex angle, which is 360° minus the angle. That covers corners, mitres, brackets, hinges and wedge-shaped gaps without turning anything upside down.',
          'The numbers use the maths convention: zero points to the right and angles grow anticlockwise. Everything shown on screen is in degrees, with one decimal place.',
        ],
      },
      {
        h2: 'Dragging, snapping and presets',
        paras: [
          'Drag either arm and the reading follows your finger. The arms ease towards whole degrees, so you land on 60.0° rather than 59.7°, and a light haptic tick marks each step. For quick setups there are one-tap presets for 45°, 90° and 135°, and a reset button returns the arms to their starting position.',
          'The best way to measure a real object is to put it on the screen with its corner at the centre of the dial, line one arm up with one side, then line the other arm with the other side. Rotate the phone to landscape if the object is wide.',
        ],
      },
    ],
    stepsH2: 'How to measure an angle with the protractor',
    steps: [
      { t: 'Open Protractor', d: 'The circle fills the screen. In landscape it grows to use the extra width.' },
      { t: 'Put the corner at the centre', d: 'Rest the object flat on the glass with the vertex over the centre dot.' },
      { t: 'Drag the two arms to the sides', d: 'Each arm snaps gently to whole degrees. The angle and reflex angle update as you move.' },
      { t: 'Save the result', d: 'The save button stores the angle and the reflex angle together in History.' },
    ],
    usesH2: 'What an angle app is good for',
    uses: [
      { t: 'Woodworking and mitres', d: 'Check a corner before you cut, or copy an angle from an existing joint.' },
      { t: 'DIY brackets and shelves', d: 'Confirm a bracket is at 90° or find the angle of a bevelled edge.' },
      { t: 'Homework and geometry', d: 'See how an acute, right, obtuse and reflex angle relate by dragging the arms.' },
      { t: 'Crafts, jewellery and sewing', d: 'Match the angle of a pattern piece or a fold.' },
    ],
    limitsH2: 'Precision to expect',
    limits: [
      'The protractor measures what is on the screen, not an angle in space. To measure the tilt of a surface, use the bubble level in edge mode.',
      'Accuracy is limited by how carefully the object is placed and by your finger. It is approximate and for reference only.',
      'Whole-degree snapping is intentional. If you need fractions of a degree, use a dedicated angle finder.',
    ],
    faq: [
      ['Is the protractor app free?', 'Yes. It has no limits, no ads and no account.'],
      ['What is the reflex angle?', 'The larger angle on the other side of the arms, equal to 360° minus the angle. A 60° angle has a reflex angle of 300°.'],
      ['Can it measure angles on a wall or a roof?', 'Not directly, because the protractor measures an angle drawn on the screen. For the slope of a surface, use the bubble level in edge mode.'],
      ['Does it snap to whole degrees?', 'Yes, gently. The arms ease to the nearest degree and tick when they do.'],
      ['Are there presets?', 'Yes: 45°, 90° and 135° with one tap, plus a reset.'],
    ],
    related: [],
  },
];

export const getFeature = (slug: string) => FEATURES.find((f) => f.slug === slug);

/**
 * Answer-first block and fact sheet shown near the top of each page. Short, self-contained and
 * quotable, so search assistants can lift them without the surrounding text.
 */
export const GEO: Record<string, { answer: string; facts: [string, string][] }> = {
  'ruler-app': {
    answer:
      'Measure Kit\'s ruler is a free on-screen ruler for Android and, soon, iPhone. It shows millimetres, centimetres and 1/16-inch markings, lets you drag two handles to read a length in both units, and can be calibrated with a bank card for real-size accuracy.',
    facts: [
      ['Units', 'mm, cm and inches (1/16 in steps)'],
      ['Calibration', 'Bank card on Android; built-in device table on iPhone and iPad'],
      ['Cost', 'Free, no limits'],
      ['Needs', 'No account, no internet, no special permissions'],
    ],
  },
  'bubble-level-app': {
    answer:
      'Measure Kit\'s bubble level is a free digital spirit level. Surface mode shows a bubble and the combined tilt in degrees for flat objects, edge mode reads the angle of the phone\'s long edge, and the phone gives a haptic tick when the reading reaches 0.0°.',
    facts: [
      ['Modes', 'Surface and edge'],
      ['Level threshold', 'Within 0.1° is shown as 0.0° with a haptic tick'],
      ['Calibration', 'Set-zero per mode, with reset'],
      ['Cost', 'Free, no limits'],
    ],
  },
  'compass-app': {
    answer:
      'Measure Kit\'s compass shows your heading in degrees with the cardinal direction and lets you switch between true north and magnetic north. True north uses your approximate location to correct for declination, and a figure-eight prompt appears when the sensor needs calibrating.',
    facts: [
      ['Reference', 'True north or magnetic north'],
      ['Permission', 'Location (only for true north)'],
      ['Calibration', 'Figure-eight prompt when sensor accuracy is low'],
      ['Cost', 'Free, no limits'],
    ],
  },
  'protractor-app': {
    answer:
      'Measure Kit\'s protractor is a free angle-measuring tool with two draggable arms. It shows the angle and the reflex angle (360° minus the angle) with one decimal, eases to whole degrees, and has presets for 45°, 90° and 135°.',
    facts: [
      ['Readout', 'Angle and reflex angle in degrees'],
      ['Range', 'Full 360° circle'],
      ['Presets', '45°, 90°, 135° and reset'],
      ['Cost', 'Free, no limits'],
    ],
  },
  'decibel-meter-app': {
    answer:
      'Measure Kit\'s decibel meter reads your phone\'s microphone and shows an approximate sound level in dB, plus the minimum, average and maximum since you started. Levels are banded as quiet (under 40 dB), normal (40 to 70), loud (70 to 85) and dangerous (85 and above). Nothing is recorded.',
    facts: [
      ['Range shown', '0 to 130 dB (estimated)'],
      ['Bands', 'Quiet under 40, normal 40-70, loud 70-85, dangerous 85+'],
      ['Privacy', 'Microphone used for metering only; no audio is recorded or sent'],
      ['Accuracy', 'Approximate; not a certified sound level meter'],
    ],
  },
  'ar-tape-measure-app': {
    answer:
      'Measure Kit\'s AR tape measure uses the phone camera with ARKit on iPhone and ARCore on Android to measure a distance between two taps, a path of up to 30 points, or the area of a rectangle from three taps. It is included in Measure Kit Pro.',
    facts: [
      ['Modes', 'Distance, path (up to 30 points), rectangle area'],
      ['Technology', 'ARKit (iPhone, iPad) and ARCore (Android)'],
      ['Saving', 'Measurement plus an AR photo, with notes'],
      ['Cost', 'Included in Pro'],
    ],
  },
  'magnetic-field-detector-app': {
    answer:
      'Measure Kit\'s magnetic field detector shows the magnetic field strength around your phone in microtesla (µT) with a live graph. It compares the reading with a slowly adapting baseline and beeps faster as the field rises above it, at low, medium or high sensitivity. It is included in Measure Kit Pro.',
    facts: [
      ['Unit', 'Microtesla (µT); Earth\'s field is roughly 25-65 µT'],
      ['Alert thresholds', 'About 45 (low), 25 (medium) and 12 µT (high) above baseline'],
      ['Detects', 'Magnets and magnetic metals such as iron and steel'],
      ['Cost', 'Included in Pro'],
    ],
  },
  'measurement-history-export': {
    answer:
      'Measure Kit saves measurements from every tool into one history. Free users can keep three; Pro keeps unlimited entries with notes and AR photos and exports them as CSV or PDF through the system share sheet. Data stays on the device with no account.',
    facts: [
      ['Free limit', '3 saved measurements'],
      ['Pro', 'Unlimited history, notes, AR photos, CSV and PDF export'],
      ['CSV columns', 'Date, tool, type, value, unit, details, note'],
      ['Storage', 'On the device only; no account or cloud sync'],
    ],
  },
};
