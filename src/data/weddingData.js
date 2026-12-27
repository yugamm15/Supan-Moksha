/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEDDING DATA — the single source of truth for every word, date and asset.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Edit this file to update names, families, events, venues, photographs,
 *  the monogram and the music. Components never need to change.
 *
 *  PLACEHOLDER CONVENTION
 *  • Any value set to `null` (or an empty string) is treated as "awaiting
 *    confirmation". The site shows an elegant, clearly-labelled
 *    "To be announced" chip instead of inventing information.
 *  • As soon as you fill in a real value, the chip disappears automatically.
 *
 *  ASSET PATHS
 *  • Paths are relative to the /public folder (e.g. 'images/gallery/couple-1.jpg'
 *    means public/images/gallery/couple-1.jpg).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const couple = {
  short: 'Supan & Moksha',
  groom: {
    firstName: 'Supan',
    fullName: 'Supan BhaveshKumar Shah',
  },
  bride: {
    firstName: 'Moksha',
    fullName: 'Moksha NaishadBhai Shah',
  },
};

/** The wedding moment the countdown counts towards — the Hast Melap muhurat.
 *  The +05:30 offset pins it to Asia/Kolkata (IST), wherever the guest is. */
export const weddingDate = {
  iso: '2027-01-26T12:39:00+05:30',
  display: '26 January 2027',
  displayTime: '12:39 PM',
  displayShort: '26 · 01 · 2027',
  timezone: 'Asia/Kolkata',
  timeConfirmed: true,
};

/** The couple's illustrated logo (Supan on the green "M", Moksha on the pink "स").
 *  Its colours set the whole site palette (see src/styles/variables.css).
 *  Original: public/images/gallery/SupanMoksha.png — these are web-sized copies. */
export const logo = {
  src: 'images/supan-moksha-logo-1054.jpg',
  small: 'images/supan-moksha-logo-640.jpg',
  width: 1054,
  height: 1492,
  alt: 'Illustration of Supan with a laptop on a green letter M and Moksha painting on a pink letter स, surrounded by lotus flowers',
};

export const monogram = {
  // TEMPORARY — replace with the supplied S & M monogram (SVG or transparent PNG).
  src: 'monogram/monogram-placeholder.svg',
  alt: 'Supan and Moksha monogram',
  isPlaceholder: true,
};

export const music = {
  // The official song, played in Spotify's compact player. To change it, use the id from the
  // song's Spotify share link: open.spotify.com/track/<id>
  spotifyId: '6VBhH7CyP56BXjp8VsDFPZ',
  title: 'Kesariya',
  artist: 'Arijit Singh',
  // Opens in a new tab, for guests who only get Spotify's preview (null hides the link)
  fullSongUrl: 'https://www.youtube.com/watch?v=g6fnFALEseI',
  // Used only when spotifyId is null: an audio file under /public that you have permission
  // to publish, e.g. 'music/our-song.mp3'. `volume` applies to this file only.
  src: null,
  volume: 0.2,
};

export const intro = {
  eyebrow: 'A Celebration of Love',
  names: 'Supan & Moksha',
  invited: "You're Invited",
};

export const hero = {
  tagline: 'Two Hearts. One Beautiful Forever.',
  invitation: 'Together with our families, we invite you to celebrate our wedding.',
  // Main couple portrait. Leave null to show an elegant placeholder frame.
  photo: 'images/supan-moksha-logo-1054.jpg', // the couple's illustrated logo
  photoAlt: 'Illustration of Supan and Moksha sitting on their initials, the green M and the pink स',
};

export const story = {
  eyebrow: 'Our Story',
  headline: 'Some Stories Are Written in the Stars.',
  intro:
    'Somewhere between a beautiful beginning and a thousand little moments, two hearts found their way to each other. What began as a connection became a bond, and that bond became a promise of forever.',
  chapters: [
    {
      numeral: 'I',
      title: 'A Beginning, Blessed by Family',
      text:
        'Ours is a story our families began. A gentle introduction, a shared table, the quiet hope of elders who saw something before we did — and two people who chose to look a little closer.',
    },
    {
      numeral: 'II',
      title: 'A Bond, Built Gently',
      text:
        'Conversation turned into comfort, and comfort into understanding. In laughter and in patience, in ordinary days and unforgettable ones, trust grew softly — the way the truest things always do.',
    },
    {
      numeral: 'III',
      title: 'A Promise, Made for Forever',
      text:
        'Love found us in the in-between, and now we choose it every day. With our families beside us and our hearts full, we are ready to begin our forever — and we would love for you to be there.',
    },
  ],
  // Couple photographs for the story section (null = placeholder frame).
  photos: [
    { src: 'images/gallery/supan-moksha-5-web.jpg', alt: 'Supan and Moksha walking hand in hand under a big tree', caption: 'Couple portrait', position: '50% 80%' },
    { src: 'images/gallery/supan-moksha-4.jpg', alt: 'Supan and Moksha holding hands on the lawn', caption: 'A candid moment', position: '50% 55%' },
  ],
};

export const families = {
  eyebrow: 'With the Blessings of Our Families',
  intro:
    'With joy in our hearts and the blessings of our elders, our families request the pleasure of your company at the wedding celebrations of',
  groom: {
    role: 'The Groom',
    name: 'Supan',
    relation: 'Son of',
    parents: [
      { label: '', name: 'Minalben BhaveshKumar Hasmukhlal Shah' },
    ],
    familyName: 'Hasmukhlal Ravchandbhai Shah Family',
  },
  bride: {
    role: 'The Bride',
    name: 'Moksha',
    relation: 'Daughter of',
    parents: [
      { label: '', name: 'AnitaBen NaishadBhai IndravadanBhai Shah' },
    ],
    familyName: 'IndravadanBhai FulchandBhai Shah Family',
  },
  // Who the invitation is from (shown on the family card and the closing section)
  hosts: {
    label: 'Invitation by',
    names: ['BhaveshKumar Hasmukhlal Shah', 'MinalBen BhaveshKumar Shah'],
  },
};

/**
 * VENUES — referenced by each event's `venueId`.
 * `mapsUrl`: paste the exact Google Maps link when you have it. Until then the
 * buttons search Google Maps for the venue name + address.
 */
export const venues = {
  savvy: {
    name: 'E-903, Savvy Swaraj Pragati',
    address: 'Near Godhrej Garden City, Jagatpur, Ahmedabad',
    mapsUrl: 'https://maps.app.goo.gl/bGchSRq9N135qQ2Q9',
    // The shared link is a dropped pin: directions go to its exact coordinates
    directionsTo: '23.107247,72.549723',
  },
  community: {
    name: 'Dr. Mukul Shah Community Hall',
    address: 'Near Prernatirth Derasar, Satellite, Ahmedabad',
    mapsUrl: 'https://maps.app.goo.gl/s5fcQuwpc1cg9oV19',
    // Exact destination for "Get Directions" (Google's plus code for the pinned hall)
    directionsTo: '2GCC+X6C Jodhpur Community Hall, Prernatirth Derasar Rd, Ahmedabad, Gujarat 380015',
  },
  acropolis: {
    name: '440 Banquet Hall',
    address: '3rd Floor, B-Block, The Acropolis Mall, SG Highway, Thaltej, Ahmedabad',
    mapsUrl: 'https://maps.app.goo.gl/eMaJpP9yRZyySpTSA',
    directionsTo: '440 Banquet Halls SG Highway, 3rd Floor B Block, The Acropolis Mall, Thaltej, Ahmedabad, Gujarat 380054',
  },
};

/**
 * EVENTS — in order.
 * `theme` picks the colour palette: 'mehndi' (green) | 'engagement' (pink) | 'haldi' (turmeric) | 'wedding' (burgundy).
 * `tone`  optional 'dark' gives the card a deep version of its palette (cards alternate light / dark).
 * `art`   picks the illustration: 'ganesh' | 'mameru' | 'ring' | 'haldi' | 'baraat' | 'wedding'.
 * `start` is the exact IST start time (used for calendar files).
 * `note`  is an optional line such as a meal that follows.
 * `route` is optional { from, to } for a procession.
 */
export const events = [
  {
    id: 'ganesh-sthapana',
    theme: 'haldi',
    art: 'ganesh',
    name: 'Ganesh Sthapana',
    subtitle: 'An Auspicious Beginning',
    date: 'Sunday, 24 January 2027',
    isoDate: '2027-01-24',
    start: '2027-01-24T09:00:00+05:30',
    day: '24',
    month: 'Jan',
    dayPart: 'Morning',
    time: '9:00 AM',
    description: 'We begin by inviting Lord Ganesha into our home and our hearts, seeking his blessings for every celebration that follows.',
    note: null,
    dressCode: null,
    photo: null,
    venueId: 'savvy',
  },
  {
    id: 'mameru',
    theme: 'mehndi',
    tone: 'dark',
    art: 'mameru',
    name: 'Mameru',
    subtitle: 'Blessings from the Mosal',
    date: 'Monday, 25 January 2027',
    isoDate: '2027-01-25',
    start: '2027-01-25T10:00:00+05:30',
    day: '25',
    month: 'Jan',
    dayPart: 'Morning',
    time: '10:00 AM',
    description: 'The maternal family arrives with love, gifts and blessings — a cherished tradition that honours the bond of the mosal.',
    note: 'Followed by lunch at 12:00 PM',
    dressCode: null,
    photo: null,
    venueId: 'community',
  },
  {
    id: 'ring-ceremony',
    theme: 'engagement',
    art: 'ring',
    name: 'Ring Ceremony',
    subtitle: 'The Promise of Rings',
    date: 'Monday, 25 January 2027',
    isoDate: '2027-01-25',
    start: '2027-01-25T14:30:00+05:30',
    day: '25',
    month: 'Jan',
    dayPart: 'Afternoon',
    time: '2:30 PM',
    description: 'Two families come together as one, and a promise is sealed with rings and heartfelt blessings.',
    note: null,
    dressCode: null,
    photo: null,
    venueId: 'community',
  },
  {
    id: 'haldi-rasam',
    theme: 'haldi',
    tone: 'dark',
    art: 'haldi',
    name: 'Haldi Rasam',
    subtitle: 'Golden Blessings',
    date: 'Monday, 25 January 2027',
    isoDate: '2027-01-25',
    start: '2027-01-25T17:00:00+05:30',
    day: '25',
    month: 'Jan',
    dayPart: 'Evening',
    time: '5:00 PM',
    description: 'A joyful ritual of turmeric and marigold, filled with laughter, love and the warmth of family.',
    note: 'Followed by dinner · Chovihar also arranged',
    dressCode: null,
    photo: null,
    venueId: 'community',
  },
  {
    id: 'jan-prasthan',
    theme: 'mehndi',
    art: 'baraat',
    name: 'Jaan Prasthan',
    subtitle: 'The Baraat Sets Out',
    date: 'Tuesday, 26 January 2027',
    isoDate: '2027-01-26',
    start: '2027-01-26T10:15:00+05:30',
    day: '26',
    month: 'Jan',
    dayPart: 'Morning',
    time: '10:15 AM',
    description: 'With music, dance and the blessings of elders, the groom’s procession sets out for the wedding.',
    route: { from: 'E-903, Savvy Swaraj Pragati', to: 'The Acropolis Mall, Thaltej, Ahmedabad' },
    note: null,
    dressCode: null,
    photo: null,
    venueId: 'savvy',
  },
  {
    id: 'hast-melap',
    theme: 'wedding',
    art: 'wedding',
    name: 'Hast Melap',
    subtitle: 'The Sacred Union',
    date: 'Tuesday, 26 January 2027',
    isoDate: '2027-01-26',
    start: '2027-01-26T12:39:00+05:30',
    day: '26',
    month: 'Jan',
    dayPart: 'Afternoon',
    time: '12:39 PM',
    description: 'At the auspicious muhurat, our hands are joined beneath the mandap and we begin our forever together.',
    note: null,
    dressCode: null,
    photo: null,
    venueId: 'acropolis',
  },
].map((ev) => ({ ...ev, venue: venues[ev.venueId] }));

/**
 * GALLERY — add as many photographs as you like.
 * category: 'couple' | 'bride' | 'groom' | 'family' | 'celebration'
 * shape:    'tall' | 'wide' | 'square'  (controls the editorial grid layout)
 * position: optional focal point for cropping the tile, e.g. '50% 30%' keeps faces in view
 * src: null shows an elegant placeholder tile until the photo is supplied.
 */
export const gallery = [
  { src: 'images/supan-moksha-logo-1054.jpg', alt: 'Supan and Moksha — our illustrated logo', category: 'couple', shape: 'tall' },
  { src: 'images/gallery/supan-moksha-1.jpg', alt: 'Supan holding Moksha close, both smiling', category: 'couple', shape: 'tall', position: '50% 38%' },
  { src: 'images/gallery/bride-moksha-2.jpg', alt: 'Moksha smiling in a pink lehenga choli', category: 'bride', shape: 'tall', position: '50% 65%' },
  { src: 'images/gallery/supan-moksha-4.jpg', alt: 'Supan and Moksha holding hands on the lawn', category: 'couple', shape: 'tall', position: '50% 55%' },
  { src: 'images/gallery/groom-supan.jpg', alt: 'Supan in a printed kurta, adjusting his watch', category: 'groom', shape: 'tall', position: '55% 72%' },
  { src: 'images/gallery/supan-moksha-2.jpg', alt: 'Moksha resting her head on Supan', category: 'couple', shape: 'tall', position: '50% 62%' },
  { src: 'images/gallery/bride-family.jpg', alt: 'Moksha with her family', category: 'family', shape: 'tall', position: '50% 58%' },
  { src: 'images/gallery/supan-moksha-3.jpg', alt: 'Supan and Moksha sitting together under a tree', category: 'couple', shape: 'tall', position: '50% 62%' },
  { src: 'images/gallery/groom-family.jpg', alt: 'Supan with his family', category: 'family', shape: 'wide', position: '50% 55%' },
];

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'couple', label: 'Couple' },
  { id: 'bride', label: 'Bride' },
  { id: 'groom', label: 'Groom' },
  { id: 'family', label: 'Family' },
];

export const closing = {
  eyebrow: 'Our Heartfelt Invitation',
  paragraphs: [
    'With the blessings of our families and the love of everyone around us, we begin a beautiful new chapter.',
    'Your presence will make our celebration even more special.',
    'We look forward to celebrating this beautiful beginning with you.',
  ],
  signoff: 'With Love,',
};

export const footer = {
  message: 'Thank you for being part of our story.',
  credit: 'Crafted with love for Supan & Moksha',
};

/**
 * FAMILY PORTRAIT SECTIONS — shown after "Venues & Directions".
 * `photo`: path under /public, e.g. 'images/family/mameru-family.jpg'. While null,
 * a clearly-labelled "photo coming soon" frame is shown instead.
 * `position`: optional focal point for cropping, e.g. '50% 40%'.
 */
export const mameru = {
  eyebrow: 'Mameru',
  familyName: 'Chandrakant Mohanlal Mehta Family',
  lead: 'With love and gratitude to the family who bless us with the Mameru.',
  photo: 'images/gallery/mameru-family.jpg',
  position: '50% 50%',
  ratio: '3 / 2', // the photo's own shape, so no one at the edges is cropped out
};

export const groomFamily = {
  eyebrow: 'Our Family',
  familyName: 'Hasmukhlal Ravchandbhai Shah Family',
  lead: null,
  photo: 'images/gallery/hr-shah-family.jpg',
  position: '50% 50%',
  ratio: '16 / 9', // the photo's own shape, so no one at the edges is cropped out
};

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
];

/** Resolve a /public asset path, respecting Vite's `base` setting. */
export const asset = (path) => (path ? `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}` : null);

/** Is this value still awaiting confirmation? */
export const isPending = (value) => value === null || value === undefined || value === '';
