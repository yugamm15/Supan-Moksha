import { guDate, guDigits, guMonth, guWeekday } from './dates';

/** Buttons, labels and headings that belong to the page rather than to weddingData.js. */
const en = {
  pageTitle: 'Supan & Moksha — Wedding Celebration · 26 January 2027',
  num: (n) => String(n),
  and: 'and',
  skipToContent: 'Skip to content',

  // opening
  soundLocked: 'Tap for sound',
  soundOn: 'Sound on',
  soundOff: 'Sound off',
  skipIntro: 'Skip intro',
  loading: 'Opening the invitation…',

  // navigation and footer
  mainNav: 'Main',
  menu: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  invitation: 'Invitation',
  reopen: 'Reopen invitation',
  reopenThe: 'Reopen the invitation',
  backToTop: 'Back to top',

  // hero
  viewCelebrations: 'View the Celebrations',
  scroll: 'Scroll',
  scrollToCountdown: 'Scroll to the countdown',

  // countdown
  countdownEyebrow: 'Counting Every Moment',
  countdownTitle: 'Until We Say “I Do”',
  doneEyebrow: 'The Day Is Here',
  doneTitle: 'Our Forever Has Begun',
  doneText: (groom, bride) =>
    `${groom} & ${bride} are celebrating their wedding. Thank you for every blessing, every smile and every bit of love you have sent our way.`,
  days: 'Days',
  hours: 'Hours',
  minutes: 'Minutes',
  seconds: 'Seconds',
  timeLeft: (d, h, m, s) => `${d} days, ${h} hours, ${m} minutes and ${s} seconds to go`,
  countdownTo: (event) => `to ${event} · `,
  timezone: ' IST',
  saveTheDate: 'Save the Date',
  calendarTitle: (couple) => `Wedding of ${couple}`,

  // family
  relationAfterParents: false,
  family: 'Family',
  familyClosing: 'and request the honour of your gracious presence with family & friends.',
  familyPhotoAlt: (name) => `The ${name}`,
  familyPhotoSoon: 'Family photo coming soon',

  // celebrations
  celebrationsEyebrow: '24 — 26 January 2027',
  celebrationsTitle: 'Wedding Celebrations',
  celebrationsLead: 'Three days, six celebrations — each one a different colour of joy. We would be honoured to have you with us for every moment.',
  date: 'Date',
  time: 'Time',
  venue: 'Venue',
  route: 'Route',
  attire: 'Attire',
  routeFrom: (from) => `From ${from}`,
  routeTo: (to) => to,
  routeLine: (r) => `From ${r.from} to ${r.to}`,

  // gallery
  galleryEyebrow: 'Moments & Memories',
  galleryTitle: 'A Gallery of Love',
  galleryLead: 'Portraits, candid moments and our families — a few of our favourite photographs.',
  filterPhotos: 'Filter photographs',
  openPhoto: (alt) => `Open photo: ${alt}`,
  photoOf: (i, total, alt) => `Photo ${i} of ${total}: ${alt}`,
  closeGallery: 'Close gallery',
  previousPhoto: 'Previous photo',
  nextPhoto: 'Next photo',
  photoSoon: 'Photograph coming soon',
  photoPlaceholder: (alt) => `${alt} — placeholder, photograph to be added`,
  comingSoon: (what) => `${what} — coming soon`,
  categoryPhotoSoon: (category) => `${category} photo coming soon`,
  couplePhotoSoon: 'Couple portrait coming soon',

  // venues
  venuesEyebrow: 'Where We Celebrate',
  venuesTitle: 'Venues & Directions',
  venuesLead: 'All celebrations are in Ahmedabad. Tap a venue for map and directions.',
  venueDays: (list) => `${[...new Set(list.map((e) => e.day))].join(' & ')} January 2027`,
  shortDate: (ev) => `${ev.date.split(',')[0].slice(0, 3)}, ${ev.day} ${ev.month}`,
  googleMaps: 'Google Maps',
  getDirections: 'Get Directions',
  mapPinSoon: 'Exact map pin coming soon',
  mapSoon: 'Map & directions will appear here once the venue is confirmed.',

  // details still awaiting confirmation
  tba: 'To be announced',
  tbaHint: 'Details awaiting confirmation',
  detailsSoon: 'Details to be updated',
  exactTimeTba: 'exact time TBA',
  timeToBeAnnounced: 'Time to be announced',
  timeTba: 'Time TBA',
  venueTba: 'Venue to be announced',
  addressSoon: 'Address will be shared soon',

  // music
  musicRegion: 'Background music',
  playMusic: 'Play music',
  pauseMusic: 'Pause music',
  mute: 'Mute music',
  unmute: 'Unmute music',
  musicError: 'Music unavailable',
  tryAgain: 'Please try again',
  musicHint: 'Tap to play our song',
};

const gu = {
  pageTitle: 'સુપન & મોક્ષા — લગ્નોત્સવ · ૨૬ જાન્યુઆરી ૨૦૨૭',
  num: guDigits,
  and: 'અને',
  skipToContent: 'મુખ્ય વિગત પર જાઓ',

  soundLocked: 'અવાજ માટે ટચ કરો',
  soundOn: 'અવાજ ચાલુ',
  soundOff: 'અવાજ બંધ',
  skipIntro: 'આગળ વધો',
  loading: 'આમંત્રણ ખૂલી રહ્યું છે…',

  mainNav: 'મુખ્ય મેનુ',
  menu: 'મેનુ',
  openMenu: 'મેનુ ખોલો',
  closeMenu: 'મેનુ બંધ કરો',
  invitation: 'આમંત્રણ',
  reopen: 'આમંત્રણ ફરી ખોલો',
  reopenThe: 'આમંત્રણ ફરી ખોલો',
  backToTop: 'ઉપર જાઓ',

  viewCelebrations: 'શુભ પ્રસંગો જુઓ',
  scroll: 'નીચે જુઓ',
  scrollToCountdown: 'લગ્નને કેટલો સમય બાકી છે તે જુઓ',

  countdownEyebrow: 'દરેક પળની આતુરતા',
  countdownTitle: 'શુભ ઘડીની પ્રતીક્ષા',
  doneEyebrow: 'શુભ દિવસ આવી ગયો',
  doneTitle: 'અમારા નવજીવનની શરૂઆત',
  doneText: (groom, bride) => `${groom} અને ${bride} લગ્નગ્રંથિથી જોડાઈ રહ્યાં છે. આપે વરસાવેલા પ્રેમ, આશીર્વાદ અને શુભેચ્છાઓ બદલ હૃદયપૂર્વક આભાર.`,
  days: 'દિવસ',
  hours: 'કલાક',
  minutes: 'મિનિટ',
  seconds: 'સેકન્ડ',
  timeLeft: (d, h, m, s) => guDigits(`${d} દિવસ, ${h} કલાક, ${m} મિનિટ અને ${s} સેકન્ડ બાકી`),
  countdownTo: (event) => `${event} · `,
  timezone: ' (ભારતીય સમય)',
  saveTheDate: 'તારીખ સાચવી લો',
  calendarTitle: (couple) => `${couple} — શુભ લગ્ન`,

  relationAfterParents: true,
  family: 'પરિવાર',
  familyClosing: 'આ શુભ પ્રસંગે સહપરિવાર પધારી નવદંપતીને આશીર્વાદ આપવા વિનંતી.',
  familyPhotoAlt: (name) => name,
  familyPhotoSoon: 'પરિવારનો ફોટો ટૂંક સમયમાં',

  celebrationsEyebrow: '૨૪ — ૨૬ જાન્યુઆરી ૨૦૨૭',
  celebrationsTitle: 'શુભ પ્રસંગો',
  celebrationsLead: 'ત્રણ દિવસ, છ પ્રસંગ — દરેકમાં આનંદનો એક અનોખો રંગ. દરેક પ્રસંગે આપની હાજરી અમારું સૌભાગ્ય હશે.',
  date: 'તારીખ',
  time: 'સમય',
  venue: 'સ્થળ',
  route: 'રૂટ',
  attire: 'પહેરવેશ',
  routeFrom: (from) => `${from}થી`,
  routeTo: (to) => to,
  routeLine: (r) => `${r.from}થી ${r.to}`,

  galleryEyebrow: 'યાદગાર પળો',
  galleryTitle: 'પ્રેમની તસવીરો',
  galleryLead: 'અમારી અને અમારા પરિવારની કેટલીક મનગમતી તસવીરો.',
  filterPhotos: 'ફોટા પસંદ કરો',
  openPhoto: (alt) => `ફોટો ખોલો: ${alt}`,
  photoOf: (i, total, alt) => `${guDigits(total)}માંથી ફોટો ${guDigits(i)}: ${alt}`,
  closeGallery: 'ગેલેરી બંધ કરો',
  previousPhoto: 'પાછળનો ફોટો',
  nextPhoto: 'આગળનો ફોટો',
  photoSoon: 'ફોટો ટૂંક સમયમાં',
  photoPlaceholder: (alt) => `${alt} — ફોટો ટૂંક સમયમાં`,
  comingSoon: () => 'ફોટો ટૂંક સમયમાં',
  categoryPhotoSoon: () => 'ફોટો ટૂંક સમયમાં',
  couplePhotoSoon: 'ફોટો ટૂંક સમયમાં',

  venuesEyebrow: 'પ્રસંગનું સ્થળ',
  venuesTitle: 'સ્થળ અને માર્ગદર્શન',
  venuesLead: 'બધા પ્રસંગો અમદાવાદમાં છે. નકશો કે રસ્તો જોવા માટે નીચેનાં બટન દબાવો.',
  venueDays: (list) => {
    const days = [...new Set(list.map((e) => e.day))].join(' અને ');
    return `${days} ${guDate(list[0].isoDate).split(' ').slice(1).join(' ')}`;
  },
  shortDate: (ev) => `${guWeekday(ev.isoDate)}, ${ev.day} ${guMonth(ev.isoDate)}`,
  googleMaps: 'ગૂગલ મૅપ',
  getDirections: 'રસ્તો જુઓ',
  mapPinSoon: 'ચોક્કસ લોકેશન ટૂંક સમયમાં',
  mapSoon: 'સ્થળ નક્કી થયા પછી નકશો અને રસ્તો અહીં દેખાશે.',

  tba: 'ટૂંક સમયમાં જણાવીશું',
  tbaHint: 'વિગત નક્કી થવાની બાકી છે',
  detailsSoon: 'વિગત ટૂંક સમયમાં',
  exactTimeTba: 'ચોક્કસ સમય ટૂંક સમયમાં',
  timeToBeAnnounced: 'સમય ટૂંક સમયમાં જણાવીશું',
  timeTba: 'સમય ટૂંક સમયમાં',
  venueTba: 'સ્થળ ટૂંક સમયમાં જણાવીશું',
  addressSoon: 'સરનામું ટૂંક સમયમાં જણાવીશું',

  musicRegion: 'સંગીત',
  playMusic: 'સંગીત વગાડો',
  pauseMusic: 'સંગીત રોકો',
  mute: 'અવાજ બંધ કરો',
  unmute: 'અવાજ ચાલુ કરો',
  musicError: 'સંગીત ઉપલબ્ધ નથી',
  tryAgain: 'ફરી પ્રયત્ન કરો',
  musicHint: 'અમારું ગીત સાંભળો',
};

export const uiText = { en, gu };
