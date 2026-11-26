import { MK_BASE } from './features';

// Free browser tools that sit beside the Measure Kit feature pages. Each owns the "online ..." queries; the feature page
// of the same name keeps the "app" queries (see keywords in features.ts). Written 2026-10-22.

export const MK_TOOLS_UPDATED = '2026-10-22';
export const MK_TOOLS_BASE = `${MK_BASE}/tools`;

export interface Tool {
  slug: string;
  name: string;
  /** Slug of the Measure Kit feature page this tool pairs with. */
  feature: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string];
  lede: string;
  answer: string;
  facts: [string, string][];
  sections: { h2: string; paras: string[] }[];
  stepsH2: string;
  steps: { t: string; d: string }[];
  limitsH2: string;
  limits: string[];
  faq: [string, string][];
  appLine: string;
}

export const TOOLS: Tool[] = [
  {
    slug: 'online-ruler',
    name: 'Online Ruler',
    feature: 'ruler-app',
    short: 'A real-size ruler in cm, mm and inches, calibrated with a bank card.',
    metaTitle: 'Online Ruler: Real Size in cm, mm and Inches (Free, Calibrate with a Card)',
    metaDescription:
      'A free online ruler that shows real size in centimetres, millimetres and inches. Calibrate once with a bank card so it matches your screen, then measure. No sign-up.',
    keywords: ['online ruler', 'online ruler inches', 'online ruler in cm', 'mm ruler online', 'millimeter ruler online', 'centimeter ruler online', 'real size ruler', 'actual size ruler', 'virtual ruler', 'ruler on screen', 'ruler on phone'],
    h1: ['Online ruler:', 'real size in cm, mm and inches'],
    lede: 'Hold a bank card to your screen, match its width once, and this ruler shows true centimetres, millimetres and inches on your phone, tablet or computer.',
    answer:
      'This online ruler is accurate only after you calibrate it. A web page cannot know how big your screen really is, so you match the grey shape to a bank card, which is 85.6 mm wide, and the ruler scales from that. After that it shows centimetres and millimetres or inches in sixteenths, and your setting is remembered in this browser.',
    facts: [
      ['Units', 'Centimetres with millimetre marks, or inches in 1/16 steps'],
      ['Calibration', 'Match a bank card (85.6 mm wide) once; saved in your browser'],
      ['Length', 'Up to 30 cm or 12 in, scroll sideways for the rest'],
      ['Cost', 'Free, no sign-up, nothing is uploaded'],
    ],
    sections: [
      {
        h2: 'Why an online ruler needs calibrating',
        paras: [
          'Web pages draw in CSS pixels, and a CSS pixel is only defined as a fixed fraction of an inch on paper. On a real phone or laptop, the physical size of a pixel varies with the screen, the zoom level and the display scaling. That is why a ruler that assumes a standard pixel size is often off by several percent.',
          'A bank card gives you a known length that you can hold against the glass. A standard ID-1 card is 85.60 mm wide and 53.98 mm tall, the same everywhere. Once you stretch the grey shape to match it, the page knows how many screen pixels make a millimetre on your device.',
        ],
      },
      {
        h2: 'Reading centimetres, millimetres and inches',
        paras: [
          'In centimetre mode the long marks are whole centimetres with numbers, the medium marks are half centimetres and the short marks are millimetres. In inch mode the long marks are whole inches, and the shorter marks go down through half, quarter, eighth and sixteenth of an inch. One inch is exactly 25.4 millimetres, so you can check a reading either way.',
          'Hold the object flat against the screen with its edge on the zero mark, then read where the other end falls. A screen is glass over a display, so look straight down at the mark to avoid reading it at an angle.',
        ],
      },
    ],
    stepsH2: 'How to use the online ruler',
    steps: [
      { t: 'Calibrate with a card', d: 'Lay a credit or debit card on the screen. Drag the slider until the grey shape is exactly as wide as the card.' },
      { t: 'Pick your unit', d: 'Switch between centimetres with millimetres, or inches in sixteenths.' },
      { t: 'Measure', d: 'Put the edge of the object on zero and read the other end. Scroll sideways for anything longer than the screen.' },
    ],
    limitsH2: 'What this ruler cannot do',
    limits: [
      'It is only as accurate as your calibration. Check it against a real ruler before you rely on it for anything that has to fit.',
      'Changing browser zoom or rotating a tablet changes the pixel size, so calibrate again if you do.',
      'It cannot measure anything longer than a couple of metres without help. For a room or a table, use the AR tape measure in the app.',
      'It is for reference measurements. For cutting, building or anything that must be exact, use a physical tape or ruler.',
    ],
    faq: [
      ['How do I get an actual-size ruler on my screen?', 'Calibrate it with a bank card. Lay the card on the screen, drag the slider until the grey shape matches the card’s width, and the ruler then shows real centimetres and inches on that device.'],
      ['Is an online ruler accurate?', 'Only as accurate as the calibration. A card is a good reference, but you should check the result against a real ruler, and calibrate again after changing zoom or rotating the screen.'],
      ['How wide is a credit card?', 'A standard bank card is 85.60 mm wide and 53.98 mm tall (ISO/IEC 7810 ID-1), which is about 3.37 by 2.13 inches.'],
      ['Can I use it on my phone?', 'Yes. It works in a phone browser. Because phone screens are small, scroll the ruler sideways to measure longer objects.'],
      ['Does the online ruler store anything?', 'It remembers your calibration in your browser so you do not repeat it. Nothing is uploaded, and no account is needed.'],
    ],
    appLine: 'Want the ruler in your pocket, with two draggable handles and no browser? Measure Kit’s ruler works offline.',
  },
  {
    slug: 'online-protractor',
    name: 'Online Protractor',
    feature: 'protractor-app',
    short: 'Measure the angle between two lines, or on a photo you choose.',
    metaTitle: 'Online Protractor: Measure Any Angle on Screen or on a Photo (Free)',
    metaDescription:
      'A free online protractor. Drag three handles to measure the angle between two lines in degrees and radians, or load a photo and measure an angle on it. Nothing is uploaded.',
    keywords: ['online protractor', 'protractor online', 'angle measurer online', 'measure angle online', 'angle finder online', 'digital protractor online', 'measure angle from photo'],
    h1: ['Online protractor:', 'measure any angle'],
    lede: 'Drag two lines to any corner and read the angle in degrees. Load a photo of the object and measure on the picture itself.',
    answer:
      'This online protractor measures the angle between two lines. Drag the orange handle to the corner, drag each blue handle along an edge, and the angle appears in degrees, with the long-way-round angle and radians beside it. You can load a photo from your device and measure on it, and the photo never leaves your browser.',
    facts: [
      ['Output', 'Degrees to one decimal, the reflex angle and radians'],
      ['Range', '0 to 180 degrees between the lines, plus the 360-degree complement'],
      ['Photo mode', 'Load an image from your device; it stays in your browser'],
      ['Cost', 'Free, no sign-up'],
    ],
    sections: [
      {
        h2: 'How the angle is worked out',
        paras: [
          'The tool takes the corner point and the two end points and finds the direction of each line from the corner. The angle is the difference between the two directions, and it is always reported as the smaller of the two angles the lines make, with the larger one shown as the long way round.',
          'Because you place the handles by eye or finger, the reading is as good as your placement. Zoom in on a photo before you load it if you need the corner to be exact, and place the corner handle on the exact meeting point of the edges.',
        ],
      },
      {
        h2: 'Measuring on a photo',
        paras: [
          'Photograph the object straight on, from directly in front and with the camera parallel to the surface. If you shoot from an angle, perspective changes the shapes and the angles you measure will be wrong. Load the picture, move the corner handle to the corner, then drag each blue handle along an edge.',
          'This is useful for rafters, tile cuts, picture frames, furniture legs and roof pitch references in a photo. For a real object in front of you, the angle can be read directly with the phone’s sensors in the app.',
        ],
      },
    ],
    stepsH2: 'How to measure an angle online',
    steps: [
      { t: 'Place the corner', d: 'Drag the orange handle to the point where the two edges meet.' },
      { t: 'Set the two lines', d: 'Drag each blue handle along an edge. The angle updates as you move.' },
      { t: 'Optional: use a photo', d: 'Choose a photo of the object, taken straight on, and measure on the picture.' },
    ],
    limitsH2: 'What this protractor cannot do',
    limits: [
      'Angles in a photo are only right if the photo was taken square to the object, because perspective distorts angles.',
      'It measures what you place, so the result is only as precise as your handle placement.',
      'It cannot read the angle of a real surface. For that, the app’s protractor reads the phone’s tilt sensors.',
      'For cutting or construction that must be exact, check with a physical angle gauge.',
    ],
    faq: [
      ['How do I measure an angle online?', 'Drag the orange handle to the corner and each blue handle along an edge. The angle between the two lines shows in degrees at the top.'],
      ['Can I measure an angle from a photo?', 'Yes. Choose a photo from your device and measure on it. Take the photo straight on, because photos taken from an angle distort the angles.'],
      ['Is the photo uploaded anywhere?', 'No. The image is shown in your browser only and is never sent to a server.'],
      ['What is the reflex angle?', 'It is the angle the long way round, which is 360 degrees minus the angle between the lines. It is shown next to the main reading.'],
      ['How accurate is it?', 'It is as accurate as you place the handles. Zoom into your photo before loading it for a more exact corner, and use a physical gauge if the result must be exact.'],
    ],
    appLine: 'For the angle of a real surface, Measure Kit’s protractor reads your phone’s sensors, with no photo needed.',
  },
  {
    slug: 'online-decibel-meter',
    name: 'Online Decibel Meter',
    feature: 'decibel-meter-app',
    short: 'A browser microphone level meter with min, average and max.',
    metaTitle: 'Online Decibel Meter: Free Sound Level Meter in Your Browser',
    metaDescription:
      'A free online decibel meter that uses your microphone to show a live noise level with min, average and max. It is uncalibrated, so here is how to set it against a real meter.',
    keywords: ['decibel meter online', 'sound meter online', 'online decibel meter', 'online noise meter', 'online sound level meter', 'microphone decibel meter', 'db sound meter', 'decibel sound meter'],
    h1: ['Online decibel meter:', 'live sound level in your browser'],
    lede: 'Start the microphone and watch the level move as sound changes. It shows the current, minimum, average and maximum, and nothing is recorded.',
    answer:
      'This online decibel meter listens through your microphone and shows a live level with min, average and max. A browser cannot read a calibrated sound pressure level, so the number is an estimate. Set the calibration offset once against a real sound level meter, and treat the result as a rough guide. Audio is analysed in the page and never recorded or sent.',
    facts: [
      ['Shows', 'Live level, minimum, average and maximum'],
      ['Accuracy', 'Uncalibrated; set the offset against a real meter'],
      ['Privacy', 'Audio is analysed in your browser, never recorded or sent'],
      ['Cost', 'Free, no sign-up'],
    ],
    sections: [
      {
        h2: 'Why a browser decibel meter is only an estimate',
        paras: [
          'A decibel meter needs a microphone with a known sensitivity. Phone and laptop microphones differ, and a web page cannot see how sensitive yours is. What the page can read is the strength of the signal compared with the loudest signal the microphone can pass, which is a level in dBFS. Adding an offset turns that into a number that looks like a sound level.',
          'That is why the offset is a slider. If you have a real sound level meter, play steady noise, compare the two readings and move the offset until they match. It will then be reasonable for sounds of a similar kind, though a phone microphone still has limits at very loud or very quiet levels.',
        ],
      },
      {
        h2: 'What the numbers mean for hearing',
        paras: [
          'The US National Institute for Occupational Safety and Health recommends keeping noise at work to 85 A-weighted decibels or less over eight hours, and for every 3 decibels above that the safe time is halved [NIOSH, Noise-Induced Hearing Loss, cdc.gov/niosh/noise/about/noise.html]. NIOSH also says noise is likely harmful if you have to raise your voice to be heard by someone an arm’s length away.',
          'This page does not apply A-weighting, which is a filter that matches how the ear responds to different pitches, so its reading is not directly comparable with an 85 dBA limit. Use the arm’s-length voice test as the practical check, and use a proper meter if you need a real exposure figure.',
        ],
      },
    ],
    stepsH2: 'How to use the online decibel meter',
    steps: [
      { t: 'Start the microphone', d: 'Press the button and allow microphone access when your browser asks.' },
      { t: 'Calibrate if you can', d: 'Compare with a real sound level meter and move the offset slider until the readings match.' },
      { t: 'Read the numbers', d: 'Watch the live level, and use min, average and max to see how a space changes over a minute or two.' },
    ],
    limitsH2: 'What this meter cannot do',
    limits: [
      'It is not a certified sound level meter. Do not use it for legal, workplace or safety decisions.',
      'It has no A-weighting, so it will not match a regulation limit expressed in dBA.',
      'Some browsers apply automatic gain or noise suppression to microphones. The page turns those off where the browser allows, but not every device obeys.',
      'A phone microphone is poor at very loud sound, and the reading can flatten out.',
    ],
    faq: [
      ['How do I measure decibels online?', 'Press Start microphone and allow access. The page shows a live level with min, average and max. Because it is uncalibrated, compare it with a real meter and set the offset slider.'],
      ['Is an online decibel meter accurate?', 'Not on its own. A browser cannot read a calibrated sound pressure level, so the figure is an estimate until you set the offset against a real meter, and it is not A-weighted.'],
      ['Does the page record my audio?', 'No. Audio is analysed in your browser to get a level and is never stored or sent anywhere.'],
      ['How loud is too loud?', 'NIOSH recommends 85 dBA or less over eight hours at work, with the safe time halving for every 3 dB above that. A practical sign is needing to raise your voice to be heard at arm’s length.'],
      ['Why is the microphone blocked?', 'Your browser asks for permission on first use. If you refused, allow microphone access for this site in the browser’s site settings and press Start again.'],
    ],
    appLine: 'Need it in your pocket? Measure Kit’s decibel meter runs on the phone with min, average and max, and no browser tab.',
  },
  {
    slug: 'online-compass',
    name: 'Online Compass',
    feature: 'compass-app',
    short: 'A live compass in your phone’s browser, using its built-in sensor.',
    metaTitle: 'Online Compass: Free Digital Compass in Your Browser (Phone Sensor)',
    metaDescription:
      'A free online compass that reads your phone’s built-in sensor to show your heading and a cardinal direction. Works in the browser on iPhone and Android, with nothing to install.',
    keywords: ['online compass', 'compass online', 'online compass direction', 'online compass tool', 'free compass online', 'compass in browser', 'browser compass'],
    h1: ['Online compass:', 'your heading in the browser'],
    lede: 'Open this on your phone, allow motion access, and the dial turns as you do. It shows your heading in degrees and the nearest direction.',
    answer:
      'This online compass reads the magnetic sensor in your phone or tablet through the browser and shows your heading in degrees and the nearest direction. It needs a device with a compass sensor, so it works on most phones and tablets but not on laptops or desktops. On iPhone you must allow motion and orientation access when asked. It shows magnetic north, not true north.',
    facts: [
      ['Shows', 'Heading in degrees, with N, NE, E and so on'],
      ['North', 'Magnetic north, not true north'],
      ['Needs', 'A phone or tablet with a compass sensor; motion access on iPhone'],
      ['Privacy', 'Sensor data stays in the page and is never sent or stored'],
    ],
    sections: [
      {
        h2: 'How a browser compass works',
        paras: [
          'Phones contain a magnetometer, a sensor that measures the strength and direction of the magnetic field around it. A web page can ask the browser for the phone’s orientation, and when the device reports an absolute orientation, the page can turn that into a heading measured clockwise from magnetic north.',
          'Safari on iPhone and iPad keeps this behind a permission prompt, so the page has to ask when you press Start. Chrome on Android reports it directly. Laptops and desktops usually have no magnetometer, which is why the page tells you when no sensor is found.',
        ],
      },
      {
        h2: 'Magnetic north is not true north',
        paras: [
          'A compass needle points to magnetic north, which is not the same place as the geographic North Pole. The angle between the two is called magnetic declination, and it changes from place to place and slowly over time. A phone compass shows magnetic north, so for map work you may need to correct for declination where you are.',
          'Metal, magnets, speakers, car bodies and electronics near the phone all bend the reading. Hold the phone flat, step away from large metal objects, and turn slowly through a figure of eight if the reading looks wrong.',
        ],
      },
    ],
    stepsH2: 'How to use the online compass',
    steps: [
      { t: 'Open this page on your phone', d: 'Use Safari on iPhone or Chrome on Android. Laptops and desktops do not have a compass sensor.' },
      { t: 'Press Start and allow access', d: 'On iPhone, tap Allow when asked for motion and orientation access.' },
      { t: 'Hold the phone flat and turn', d: 'The dial turns and the top number is the direction the top of the phone points.' },
    ],
    limitsH2: 'What this compass cannot do',
    limits: [
      'It shows magnetic north. It does not correct for declination, so it can differ from a map’s true north.',
      'It will not work without a compass sensor, so desktops and many laptops show a message instead.',
      'Anything magnetic nearby, such as a case with a magnet, a car or steel beams, will bend the reading.',
      'It is for reference. Do not rely on it for navigation where your safety depends on it.',
    ],
    faq: [
      ['How do I use an online compass?', 'Open the page on a phone, press Start and allow motion access if asked. Hold the phone flat and turn: the dial and the number show the direction the top of the phone points.'],
      ['Why does the online compass not work on my computer?', 'Laptops and desktops usually have no magnetometer, which is the sensor that makes a compass work. Open the page on a phone or tablet.'],
      ['Is the online compass accurate?', 'It is as good as your phone’s sensor. Keep the phone flat, away from metal and magnets, and turn in a figure of eight if it looks off. It shows magnetic north, not true north.'],
      ['What is the difference between magnetic and true north?', 'Magnetic north is where a compass needle points, and true north is the geographic North Pole. The angle between them is called declination and varies by place.'],
      ['Does the page track me?', 'No. Sensor readings stay in the page, and nothing is recorded or sent anywhere.'],
    ],
    appLine: 'Prefer an app that works without the browser? Measure Kit’s compass runs on the phone itself.',
  },
  {
    slug: 'square-footage-calculator',
    name: 'Square Footage Calculator',
    feature: 'ar-tape-measure-app',
    short: 'Add up room areas in sq ft, sq yd and m², with cut-outs and waste.',
    metaTitle: 'Square Footage Calculator: Room Area in Sq Ft, Sq Yd and m² (Free)',
    metaDescription:
      'A free square footage calculator. Enter length and width in feet, inches, yards, metres or centimetres, add L-shaped sections, subtract cut-outs and see sq ft, sq yd and m².',
    keywords: ['square footage calculator', 'sq ft calculator', 'calculate square footage online', 'square feet calculator', 'room square footage calculator', 'area calculator for rooms', 'floor area calculator'],
    h1: ['Square footage calculator:', 'room area in sq ft, sq yd and m²'],
    lede: 'Type a length and a width, add more sections for an L-shaped room, subtract cut-outs, and get the area in square feet, square yards and square metres.',
    answer:
      'To find square footage, multiply the length by the width in feet. For an L-shaped or odd room, split it into rectangles, work out each one, and add them together, subtracting any cut-outs. This calculator does that in feet, inches, yards, metres or centimetres, and shows the total in square feet, square yards and square metres, with an optional allowance for waste.',
    facts: [
      ['Formula', 'Area = length × width, summed over each rectangle'],
      ['Units in', 'Feet, inches, yards, metres or centimetres'],
      ['Units out', 'Square feet, square yards and square metres'],
      ['Conversion', '1 sq ft = 0.09290304 m² (exact)'],
    ],
    sections: [
      {
        h2: 'How to work out square footage',
        paras: [
          'Measure the length and width of the room in the same unit, multiply them, and the result is the area in that unit squared. If you measure in feet, the answer is in square feet. If your room is measured in inches, divide each side by 12 first, or pick inches in the calculator and it converts for you.',
          'Square yards are square feet divided by 9, because a yard is 3 feet and a square yard is 3 by 3 feet. One square foot is exactly 0.09290304 square metres, so the calculator can give you metric figures for suppliers that quote in square metres.',
        ],
      },
      {
        h2: 'L-shaped rooms, cut-outs and waste',
        paras: [
          'Most rooms are not a single rectangle. Split an L-shape into two rectangles and add them, or measure the whole bounding rectangle and subtract the missing corner. Use the subtract button for things you will not cover, such as a kitchen island, a stair opening or a fitted cupboard.',
          'Flooring, tile and paint are normally bought with a little extra to cover cuts and mistakes. The waste slider adds a percentage to your total. How much to add depends on the material and the layout, so follow the product maker’s advice for your case.',
        ],
      },
    ],
    stepsH2: 'How to use the square footage calculator',
    steps: [
      { t: 'Pick a unit', d: 'Choose feet, inches, yards, metres or centimetres to match how you measured.' },
      { t: 'Enter each section', d: 'Type a length and width. Add a section for each extra rectangle in an L-shaped room.' },
      { t: 'Subtract cut-outs, add waste', d: 'Subtract areas you will not cover, then slide the waste allowance if you are buying materials.' },
    ],
    limitsH2: 'What this calculator cannot do',
    limits: [
      'It works with rectangles. Curved or angled walls need to be split into rectangles or measured another way.',
      'It does not know your material. Check the maker’s coverage and waste advice before you buy.',
      'The answer is only as good as your measurements. Measure twice, and measure at the widest points.',
      'It gives floor area. It does not work out wall area, volume or paint coats.',
    ],
    faq: [
      ['How do I calculate square footage?', 'Multiply the length by the width in feet. For an L-shaped room, split it into rectangles, calculate each, and add them together. Subtract any cut-outs.'],
      ['How do I convert square feet to square metres?', 'Multiply square feet by 0.09290304. The calculator shows both together, so you do not need to convert by hand.'],
      ['How many square feet are in a square yard?', 'There are 9 square feet in a square yard, because a yard is 3 feet and 3 times 3 is 9.'],
      ['How much extra should I add for waste?', 'It depends on the material, the layout and the cuts. Use the waste slider for an allowance and follow the product maker’s advice for your case.'],
      ['Is anything I enter saved or sent?', 'No. The calculation runs in your browser, and nothing is stored or sent anywhere.'],
    ],
    appLine: 'Need the room dimensions first? Measure Kit’s AR tape measure measures distances with your phone’s camera.',
  },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const toolForFeature = (feature: string) => TOOLS.find((t) => t.feature === feature);
