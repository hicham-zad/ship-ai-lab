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
    slug: 'ruler-app',
    name: 'Ruler',
    tier: 'Free',
    short: 'An on-screen ruler in cm, mm and inches with two draggable handles.',
    metaTitle: 'Ruler App: On-Screen Ruler in cm, mm & Inches',
    metaDescription:
      'A free ruler app with cm, mm and 1/16-inch scales and two draggable handles. Calibrate it with a bank card for real-size accuracy. No account, no ads.',
    keywords: ['ruler app', 'on-screen ruler', 'ruler on phone screen', 'inch ruler app', 'cm ruler app', 'mm ruler', 'real size ruler', 'free ruler app'],
    h1: ['A ruler app that measures', 'in real size.'],
    lede:
      'Lay a small object on your screen, drag two handles to its edges and read the length in centimetres and inches at the same time. The ruler is free, has no limits and works offline.',
    shot: {
      file: 'ruler.png',
      alt: 'Measure Kit ruler screen with a metric scale on one edge, an inch scale on the other and two handles marked A and B',
      caption: 'Handles A and B give the distance in your main unit, with the other unit underneath.',
    },
    sections: [
      {
        h2: 'How the on-screen ruler works',
        paras: [
          'The ruler draws a millimetre and centimetre scale along one edge of the screen and an inch scale, in sixteenths, along the opposite edge. Zero sits at the physical edge of your phone, so you can hold an object against the glass and read it straight off the scale.',
          'For anything that does not line up with zero, use the two handles. Drag handle A and handle B to the two ends of the thing you are measuring. The distance between them appears in large type in the unit you picked in Settings (centimetres or inches), with the other unit shown underneath. You never have to convert by hand.',
        ],
      },
      {
        h2: 'Why a phone ruler needs calibration',
        paras: [
          'A screen ruler is only as good as the app\'s idea of how many pixels fit in a millimetre. iPhones and iPads report a model, so Measure Kit uses a built-in table of pixel densities for each device. Android phones do not expose a trustworthy value, so on Android the ruler asks you to calibrate once when you first open it.',
          'Calibration takes about ten seconds. Place a bank card or any ID-1 sized card on the screen and drag the blue handle until the outline matches the short edge of the card. The app stores that scale and shows a "calibrated" note on the ruler from then on. You can recalibrate at any time from the card button.',
        ],
      },
    ],
    stepsH2: 'How to measure with the ruler, step by step',
    steps: [
      { t: 'Open Ruler from the home screen', d: 'On Android, calibrate with a bank card the first time. It is a one-off step you can skip and redo later.' },
      { t: 'Place the object on the screen', d: 'Rest it flat against the glass. For something longer than the screen, measure it in sections.' },
      { t: 'Drag handles A and B to the ends', d: 'The distance updates live in centimetres or inches, with the second unit shown below it.' },
      { t: 'Save it if you need it later', d: 'Tap the save button. Free accounts keep up to three measurements; Pro keeps unlimited history with notes.' },
    ],
    usesH2: 'What people use a phone ruler for',
    uses: [
      { t: 'Small objects and parts', d: 'Screws, keys, jewellery, buttons, fabric swatches and anything else shorter than your screen.' },
      { t: 'Checking sizes you do not have a ruler for', d: 'Is that cable the right length? Will this photo fit the frame? A phone is faster than finding a tape.' },
      { t: 'Converting between metric and imperial', d: 'Both units are shown together, which is handy when a pattern or a product page uses the other system.' },
      { t: 'Crafts and sewing', d: 'The 1/16-inch markings suit patterns and woodworking dimensions given in fractions.' },
    ],
    limitsH2: 'Accuracy and limits of a screen ruler',
    limits: [
      'The ruler is as long as your screen, so it suits objects up to roughly the height or width of the phone. For longer distances use the AR tape measure.',
      'Accuracy depends on calibration and on how the screen is rendered. Measurements are approximate and for reference only, not for anything safety-critical.',
      'A thick case or screen protector can make an object sit slightly away from the glass. Read the scale from straight above to avoid parallax.',
    ],
    faq: [
      ['Is the ruler app free?', 'Yes. The ruler has no usage limits and no ads. Only the AR tape measure, magnetic field detector and unlimited history need Pro.'],
      ['Why does the ruler ask me to calibrate with a card?', 'Android phones do not report their real screen density reliably, so the card gives the app a known length to scale from. iPhones and iPads use a built-in table instead.'],
      ['Does the ruler show inches and centimetres at the same time?', 'Yes. One unit is the main reading and the other appears under it. You choose which one leads in Settings.'],
      ['Can I measure something longer than my phone?', 'Not with the ruler. Use the AR tape measure to measure distances, paths and areas through the camera, or measure in sections.'],
      ['Does it work offline?', 'Yes. The ruler needs no internet connection and no account.'],
    ],
    related: ['ar-tape-measure-app', 'protractor-app', 'bubble-level-app'],
  },
  {
    slug: 'bubble-level-app',
    name: 'Bubble level',
    tier: 'Free',
    short: 'A digital spirit level with surface and edge modes and a haptic tick at 0.0°.',
    metaTitle: 'Bubble Level App: Free Digital Spirit Level for Phone',
    metaDescription:
      'Use your phone as a spirit level. Surface and edge modes, live angle in degrees, a haptic tick when you reach 0.0° and a set-zero calibration. Free.',
    keywords: ['bubble level app', 'spirit level app', 'level app', 'digital level', 'phone level', 'angle level app', 'surface level app', 'free level app'],
    h1: ['A bubble level app that tells you', 'exactly how far off you are.'],
    lede:
      'Lay your phone on a shelf, a frame or a worktop and read the tilt in degrees. When the surface is level the phone ticks once, so you can hang something straight without staring at the screen.',
    shot: {
      file: 'level.png',
      alt: 'Measure Kit bubble level showing a live tilt angle in degrees and a bubble dial',
      caption: 'Surface mode shows the bubble and the combined tilt in degrees.',
    },
    sections: [
      {
        h2: 'Two modes for two jobs',
        paras: [
          'Surface mode is for anything flat. Put the phone on a table, a shelf or a window sill and a bubble moves across a dial the way it would in a traditional spirit level. The big number is the combined tilt in degrees, built from the forward-back and left-right angles reported by the phone\'s motion sensors.',
          'Edge mode is for vertical and angled things. Stand the phone on its long edge against a door frame, a pipe or a ladder and the app reports the angle of that edge. The screen rotates so the lower long edge always counts as "down", so it also works in landscape.',
        ],
      },
      {
        h2: 'Haptic feedback and the 0.0° threshold',
        paras: [
          'Anything within 0.1° of flat is shown as exactly 0.0°, and the phone gives one firm haptic tick the moment you reach it. You can adjust a shelf bracket while looking at the shelf rather than the phone, then confirm by feel.',
          'Surface mode locks the screen to portrait so the display does not spin while you are tilting the phone. Edge mode unlocks rotation because the phone has to follow whatever you are measuring.',
        ],
      },
      {
        h2: 'Set zero for a perfect baseline',
        paras: [
          'No sensor is perfect, and a case can leave the phone sitting very slightly off. Rest the phone on a surface you trust to be level, tap the calibrate button and Measure Kit stores that reading as zero for the current mode. A reset button removes the offset again.',
        ],
      },
    ],
    stepsH2: 'How to use the bubble level',
    steps: [
      { t: 'Pick Surface or Edge mode', d: 'Surface for flat things, Edge for anything you can stand the phone against on its long side.' },
      { t: 'Calibrate on a known-flat surface (optional)', d: 'Tap set zero while the phone is on a surface you trust. Do this once per mode.' },
      { t: 'Place the phone on what you are checking', d: 'Keep it still. The angle updates live and ticks when you hit 0.0°.' },
      { t: 'Save the reading', d: 'Tap save to keep the angle in History, for example before and after adjusting.' },
    ],
    usesH2: 'Where a phone level comes in handy',
    uses: [
      { t: 'Hanging pictures and shelves', d: 'Rest the phone on the frame or on the bracket and adjust until it ticks.' },
      { t: 'Levelling appliances and furniture', d: 'Washing machines, tables and fridges wobble when a foot is off. Check each side.' },
      { t: 'Camping and caravans', d: 'Find out which way a pitch slopes before you park or pitch a tent.' },
      { t: 'Checking a slope', d: 'Edge mode reads the angle of a ramp, a roof pitch or a stair stringer in degrees.' },
    ],
    limitsH2: 'What to keep in mind',
    limits: [
      'A phone is not a certified level. Treat readings as approximate and verify critical work with a proper tool.',
      'Calibrate on a surface you trust. If that surface is itself off, the zero will be off too.',
      'Edge mode assumes the phone\'s long edge is the reference. A rounded or heavily cased phone will read slightly differently, so calibrate with the case on.',
    ],
    faq: [
      ['Is the bubble level app free?', 'Yes. Both modes, calibration and haptics are free and have no limits.'],
      ['How accurate is a phone as a level?', 'Typically within a fraction of a degree once calibrated, but it is not a certified instrument. It is ideal for pictures, shelves and furniture, less so for precision engineering.'],
      ['What does surface mode measure?', 'The tilt of the phone lying flat, as a bubble on a dial plus a single combined angle in degrees.'],
      ['What does edge mode measure?', 'The angle of the phone\'s long edge, so you can stand it against a surface and read the slope. It works in landscape too.'],
      ['Why did the phone vibrate?', 'It ticks once when the reading reaches 0.0°, which means within 0.1° of level.'],
    ],
    related: ['protractor-app', 'ruler-app', 'compass-app'],
  },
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
    related: ['bubble-level-app', 'magnetic-field-detector-app', 'protractor-app'],
  },
  {
    slug: 'protractor-app',
    name: 'Protractor',
    tier: 'Free',
    short: 'Two draggable arms, angle and reflex angle readout, and a gentle snap to whole degrees.',
    metaTitle: 'Protractor App: Measure Any Angle on Your Phone',
    metaDescription:
      'A free protractor app with two draggable arms, live angle and reflex angle readout, quick 45°, 90° and 135° presets and haptic ticks. No account needed.',
    keywords: ['protractor app', 'angle measure app', 'angle finder app', 'digital protractor', 'online protractor', 'measure angle with phone', 'free protractor app'],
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
    related: ['bubble-level-app', 'ruler-app', 'ar-tape-measure-app'],
  },
  {
    slug: 'decibel-meter-app',
    name: 'Decibel meter',
    tier: 'Free',
    short: 'A live dB readout with min, average and max on a quiet-to-dangerous scale.',
    metaTitle: 'Decibel Meter App: Free Noise Level Meter for Phone',
    metaDescription:
      'Check how loud a room is. A free decibel meter with live dB, min, average and max, colour bands from quiet to dangerous, and nothing recorded.',
    keywords: ['decibel meter app', 'noise meter app', 'sound meter app', 'db meter', 'noise level app', 'sound level meter phone', 'free decibel meter'],
    h1: ['A decibel meter app that', 'never records a sound.'],
    lede:
      'Hold your phone in a room and watch the dB number move. Min, average and max are tracked while you measure, and the bar changes colour as the level climbs from quiet to dangerous.',
    shot: {
      file: 'decibel.png',
      alt: 'Measure Kit decibel meter with a live dB value, a coloured level bar and min, average and max cards',
      caption: 'Live level, plus min, average and max for the current session.',
    },
    sections: [
      {
        h2: 'What a phone decibel meter can tell you',
        paras: [
          'Your microphone reports how loud the incoming sound is relative to its maximum. Measure Kit adds a fixed offset for your platform to turn that into an approximate sound pressure level in dB, clamped between 0 and 130. It is a good guide to how loud a place is and how one place compares with another.',
          'It is not a certified sound level meter. Microphones differ between phones, and automatic gain and noise processing can change what the app sees, so treat the number as an estimate and compare readings taken on the same phone.',
        ],
      },
      {
        h2: 'Quiet, normal, loud, dangerous',
        paras: [
          'The bar and a small tag use four bands. Under 40 dB is quiet, 40 to 70 dB is normal, 70 to 85 dB is loud and 85 dB and above is dangerous. 85 dB is the level commonly used in occupational guidance as the point where long exposure starts to risk hearing, which is why it marks the top band.',
          'While you measure, the app keeps the lowest, highest and average reading since you started, so a short spike does not hide in the noise. Pause to freeze the numbers, or reset to start a fresh measurement.',
        ],
      },
      {
        h2: 'Private by design',
        paras: [
          'The microphone is used for live level metering only. Nothing is recorded, stored or sent anywhere. The only thing saved is the number, and only if you tap save.',
        ],
      },
    ],
    stepsH2: 'How to measure noise with Measure Kit',
    steps: [
      { t: 'Open Decibel meter and allow the microphone', d: 'The permission is needed to read the level. No audio is kept.' },
      { t: 'Hold the phone steady', d: 'Keep the microphone uncovered and about at ear height for a room reading.' },
      { t: 'Wait a few seconds', d: 'Let min, average and max settle. Use pause to freeze them.' },
      { t: 'Save the average if you want a record', d: 'The saved entry stores the average with the minimum and maximum.' },
    ],
    usesH2: 'Common reasons to check noise',
    uses: [
      { t: 'Noisy neighbours or traffic', d: 'Keep dated readings of how loud it gets, with the maximum recorded.' },
      { t: 'Choosing a quiet desk, café or hotel room', d: 'Compare places on the same phone.' },
      { t: 'Baby sleep and home offices', d: 'See whether a fan, a white-noise machine or the street is the loudest thing in the room.' },
      { t: 'Concerts and workshops', d: 'Check when it has crossed into the dangerous band and it is time for ear protection.' },
    ],
    limitsH2: 'Limits of a phone microphone',
    limits: [
      'Readings are approximate and not certified. Do not use them for legal, workplace-safety or medical decisions.',
      'Very loud sounds can clip the microphone, so the real level may be higher than shown.',
      'A case, a hand or wind across the microphone changes the reading. Hold the phone clear and out of the wind.',
    ],
    faq: [
      ['Is the decibel meter app free?', 'Yes, with no limits, no account and no ads.'],
      ['Does it record my voice or the room?', 'No. The microphone is used for live metering only. Nothing is recorded or uploaded.'],
      ['How accurate is it?', 'It is an estimate. Phone microphones vary, so use it to compare and to spot loud places, not for certified measurements.'],
      ['What is a safe noise level?', 'Under 70 dB is comfortable for most people, 85 dB is commonly treated as the point where long exposure risks hearing, and the app marks that band as dangerous.'],
      ['What do min, average and max mean?', 'The lowest, mean and highest levels recorded since you started or last reset the measurement.'],
    ],
    related: ['magnetic-field-detector-app', 'measurement-history-export', 'ruler-app'],
  },
  {
    slug: 'ar-tape-measure-app',
    name: 'AR tape measure',
    tier: 'Pro',
    short: 'Measure distances, paths and rectangle areas through the camera with ARKit or ARCore.',
    metaTitle: 'AR Tape Measure App: Measure Distance & Area by Camera',
    metaDescription:
      'Point your camera, tap two points and read the distance. Measure paths and rectangle areas too, then save with a photo. AR tape measure for iPhone and Android.',
    keywords: ['ar tape measure', 'ar measure app', 'tape measure app', 'measure with camera', 'ar ruler app', 'measure distance with phone', 'measure room size app'],
    h1: ['An AR tape measure app', 'that lives in your pocket.'],
    lede:
      'Aim the camera at a surface, tap one point and then another, and the distance appears in the air between them. Switch to path or area for multi-segment lengths and floor space.',
    shot: {
      file: 'home.png',
      alt: 'Measure Kit home screen with tiles for ruler, level, compass, protractor, decibel meter, AR tape measure and magnetic detector',
      caption: 'AR tape measure sits on the home screen next to the other tools. Included in Pro.',
    },
    sections: [
      {
        h2: 'Three AR measuring modes',
        paras: [
          'Distance is the simplest: tap a start point and an end point on a surface and the length is drawn between them. Path lets you tap up to 30 points in a row, so you can measure a curved wall, a cable run or the perimeter of a room and get the total length. Area asks for three taps that define a rectangle and returns both the width and the height and the area.',
          'Labels follow your unit setting, so you see centimetres, metres, inches or feet, and square metres or square feet for area. Undo removes the last point and clear starts over.',
        ],
      },
      {
        h2: 'How augmented reality measuring works',
        paras: [
          'On iPhone and iPad the tool uses Apple\'s ARKit, and on Android it uses Google\'s ARCore. Both combine the camera image and the motion sensors to track the phone\'s position, find flat surfaces and place points in three-dimensional space. When the app has not found a surface yet it tells you to move the phone slowly until it does.',
          'AR measuring needs a supported device. Measure Kit checks this when you open the tool and tells you plainly if your phone is not supported, instead of showing a broken camera view.',
        ],
      },
      {
        h2: 'Save a photo with the measurement',
        paras: [
          'When you save, Measure Kit can capture a photo of the AR view with the labels drawn on it. Saved measurements carry the photo, so "the wall by the window" is still obvious three weeks later when you are in a furniture shop.',
        ],
      },
    ],
    stepsH2: 'How to take an AR measurement',
    steps: [
      { t: 'Open AR tape measure and allow the camera', d: 'Pick distance, path or area before you start.' },
      { t: 'Move the phone slowly over a surface', d: 'Wait until the cursor appears. Good light and a textured surface help tracking.' },
      { t: 'Tap to place points', d: 'Two for distance, up to 30 for a path, three for a rectangle area.' },
      { t: 'Save the measurement', d: 'Add a note in History, keep the AR photo and export it later if you need it.' },
    ],
    usesH2: 'When AR measuring beats a tape',
    uses: [
      { t: 'Will it fit?', d: 'Check a sofa, desk or appliance against the space before you buy.' },
      { t: 'Room and wall sizes', d: 'Get quick dimensions for paint, flooring or curtains.' },
      { t: 'Long or awkward distances', d: 'Measure across a garden, a doorway or something you cannot reach with a tape.' },
      { t: 'Floor area estimates', d: 'Use the area mode for a rug, a patio or a shelf footprint.' },
    ],
    limitsH2: 'How accurate is AR measuring?',
    limits: [
      'AR measurements are approximate and depend on lighting, surface texture and how steadily you move. Expect errors of a centimetre or more over short distances and more over long ones.',
      'Shiny, plain white or transparent surfaces can confuse tracking. Move to a textured spot or add something with an edge.',
      'Use a physical tape or a laser measure for anything that must be exact, such as cutting materials.',
    ],
    faq: [
      ['Is the AR tape measure free?', 'It is included in Measure Kit Pro, along with the magnetic field detector, unlimited history and export. The ruler, level, compass, protractor and decibel meter are free.'],
      ['Which phones support it?', 'iPhones and iPads with ARKit and Android phones with ARCore. The app checks support when you open the tool.'],
      ['How accurate is it?', 'Good enough for planning and comparisons, but not for precision work. Measure twice and keep a margin.'],
      ['Can I measure the area of a room?', 'Area mode measures a rectangle from three taps. For irregular rooms, use path mode for the perimeter.'],
      ['Does it work in the dark?', 'Poorly. AR tracking needs enough light to see the surface.'],
    ],
    related: ['ruler-app', 'measurement-history-export', 'protractor-app'],
  },
  {
    slug: 'magnetic-field-detector-app',
    name: 'Magnetic field detector',
    tier: 'Pro',
    short: 'A live µT reading, graph and a beep when the field spikes near magnets or steel.',
    metaTitle: 'Magnetic Field Detector App: Find Magnets & Steel',
    metaDescription:
      'See the magnetic field around your phone in µT, with a live graph and a beep that speeds up near magnets or steel. Adjustable sensitivity. Pro.',
    keywords: ['magnetic field detector app', 'magnetometer app', 'magnet detector app', 'emf meter app', 'find steel behind wall app', 'magnetic field meter', 'µT meter'],
    h1: ['A magnetic field detector that', 'beeps faster as you get close.'],
    lede:
      'Your phone has a magnetometer. Measure Kit turns it into a live reading in microtesla with a graph, an adaptive baseline and a beep that speeds up when the field rises above normal.',
    shot: {
      file: 'home.png',
      alt: 'Measure Kit home screen with the magnetic field detector tile alongside the other measuring tools',
      caption: 'The detector is on the home screen with the other tools. Included in Pro.',
    },
    sections: [
      {
        h2: 'What the reading means',
        paras: [
          'The number on screen is the strength of the magnetic field in microtesla (µT). Even with nothing nearby it is not zero, because the Earth\'s own field is typically somewhere between about 25 and 65 µT depending on where you are. Bringing the phone near a magnet or a piece of steel adds to that.',
          'A graph keeps the recent history of the reading, so you can see a spike appear and fade as you sweep the phone along a surface.',
        ],
      },
      {
        h2: 'An adaptive baseline, so alerts mean something',
        paras: [
          'Measure Kit keeps a slowly moving baseline, an estimate of the ambient field around you. A spike means the reading rose above that baseline by more than a threshold. Because the baseline adapts slowly while a spike is active, holding the phone still over a piece of metal keeps the alert on instead of fading away.',
          'Choose low, medium or high sensitivity. High reacts to a small rise of about 12 µT above baseline, medium to about 25 µT and low to about 45 µT. The stronger the field, the faster the beeps, and a haptic pulse goes with each one.',
        ],
      },
      {
        h2: 'Resetting the baseline',
        paras: [
          'If you walk into a new room or the baseline drifts, tap reset and the app takes the current reading as the new normal. Do this away from the thing you are looking for.',
        ],
      },
    ],
    stepsH2: 'How to find magnets and steel',
    steps: [
      { t: 'Open the detector and hold the phone still', d: 'Away from other magnets, speakers and laptops for a few seconds so the baseline settles.' },
      { t: 'Pick a sensitivity', d: 'Start on medium. Use high for weak targets and low in cluttered places.' },
      { t: 'Sweep slowly', d: 'Move the phone along the surface. The beeps speed up as the field rises.' },
      { t: 'Save the peak', d: 'Save the reading with a note in History to remember where you found it.' },
    ],
    usesH2: 'Practical uses',
    uses: [
      { t: 'Finding fixings behind plasterboard', d: 'Steel screws and nails can show up as small spikes along a wall, though it is not a stud finder.' },
      { t: 'Is it really a magnet?', d: 'Test jewellery clasps, catches, toys and fridge magnets.' },
      { t: 'Locating a lost steel object', d: 'Keys or tools that fell behind furniture can react when you pass over them.' },
      { t: 'Science projects', d: 'Compare the field near different objects and graph how it changes with distance.' },
    ],
    limitsH2: 'What it cannot do',
    limits: [
      'It only reacts to magnetic materials such as iron, steel, nickel and magnets. It will not find aluminium, copper, gold, silver or plastic.',
      'It is not a metal detector, an electrical safety tool or a health measurement. Do not use it to decide where it is safe to drill or cut near cables or pipes.',
      'The phone\'s own speaker and case magnets can influence the reading. Take the case off if it has a magnetic clasp.',
    ],
    faq: [
      ['Is the magnetic field detector free?', 'It is part of Measure Kit Pro, which also includes the AR tape measure, unlimited history and export.'],
      ['What is µT?', 'Microtesla, a unit of magnetic field strength. The Earth\'s field is roughly 25 to 65 µT depending on where you are.'],
      ['Can it find studs or pipes in a wall?', 'It may react to steel screws and nails, but it is not a stud finder and should not be trusted for safety decisions.'],
      ['Why does the alert stop after a while?', 'The baseline adapts slowly to the new level. Hold still over the target to keep it on, or move away and back.'],
      ['Will it find gold or aluminium?', 'No. It only detects magnetic materials.'],
    ],
    related: ['compass-app', 'decibel-meter-app', 'measurement-history-export'],
  },
  {
    slug: 'measurement-history-export',
    name: 'History & export',
    tier: 'Pro',
    short: 'Save measurements with notes and AR photos, then export them to CSV or PDF.',
    metaTitle: 'Save & Export Measurements to CSV or PDF | Measure Kit',
    metaDescription:
      'Keep every measurement in one history with notes and AR photos, then share it as a CSV or PDF file. Free users keep three; Pro keeps unlimited.',
    keywords: ['save measurements app', 'measurement history', 'export measurements csv', 'export measurements pdf', 'measurement log app', 'measure app with notes', 'measure app with photos'],
    h1: ['Keep every measurement,', 'then export it in one tap.'],
    lede:
      'Every tool in Measure Kit has a save button. Your measurements collect in one history, with notes and AR photos on Pro, and can be shared as a CSV or PDF file.',
    shot: {
      file: 'history.png',
      alt: 'Measure Kit history screen with a list of saved measurements from different tools',
      caption: 'One history for every tool, ready to export.',
    },
    sections: [
      {
        h2: 'One history for every tool',
        paras: [
          'A length from the ruler, an angle from the protractor, a heading from the compass, a noise level from the decibel meter and an AR area all land in the same list. Each entry keeps the main value, the unit, the time and any extra detail the tool provides, such as the reflex angle, the minimum and maximum noise level, or the width and height of an AR rectangle.',
          'Open an entry to add a note such as "kitchen window, left side", so the number still means something later.',
        ],
      },
      {
        h2: 'Free and Pro',
        paras: [
          'Free users can save up to three measurements. After that the app offers Pro rather than silently dropping results. Pro keeps an unlimited history, adds notes, keeps the AR photo captured with each AR measurement and unlocks export.',
        ],
      },
      {
        h2: 'CSV and PDF export',
        paras: [
          'Export hands a file to the system share sheet, so you can email it, save it to Files or Drive, or send it to a contractor in a message. CSV opens in Excel, Numbers and Google Sheets, with columns for date, tool, type, value, unit, details and note. In locales that use a decimal comma, the file uses semicolons so the columns split correctly. PDF gives a readable report for sharing or printing.',
        ],
      },
    ],
    stepsH2: 'How to save and export',
    steps: [
      { t: 'Measure something', d: 'Use any tool and tap the save button when the reading is right.' },
      { t: 'Open History', d: 'The History tab lists everything you have saved.' },
      { t: 'Add a note', d: 'Open an entry and describe what it is. On Pro, AR photos are attached automatically.' },
      { t: 'Export', d: 'Choose CSV or PDF and share the file from the system sheet.' },
    ],
    usesH2: 'Who benefits from a measurement log',
    uses: [
      { t: 'Renovation and moving', d: 'Collect every window, doorway and wall in one place and take it shopping.' },
      { t: 'Contractors and quotes', d: 'Send a PDF of dimensions with photos instead of a list of numbers in a message.' },
      { t: 'Noise complaints', d: 'Build a dated log of decibel readings to show a landlord or council.' },
      { t: 'Students and hobbyists', d: 'Export to a spreadsheet and graph results from experiments.' },
    ],
    limitsH2: 'Good to know',
    limits: [
      'History is stored on your device. There is no account and no cloud sync, so deleting the app deletes the history unless you exported it.',
      'Photos are only kept with AR measurements on Pro. Free users can still save the numbers.',
      'Exports contain the same approximate readings the tools produce. They are for reference, not certification.',
    ],
    faq: [
      ['How many measurements can I save for free?', 'Three. Pro removes the limit.'],
      ['Can I export without an account?', 'Yes. Export needs Pro, not an account. Nothing is uploaded to a server.'],
      ['What is in the CSV file?', 'Date, tool, type, value, unit, details and note, one row per measurement.'],
      ['Are my measurements backed up?', 'No. They stay on your device. Export a file if you want a copy.'],
      ['Can I add notes?', 'Yes, on Pro. Open any entry and write a note.'],
    ],
    related: ['ar-tape-measure-app', 'decibel-meter-app', 'ruler-app'],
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
