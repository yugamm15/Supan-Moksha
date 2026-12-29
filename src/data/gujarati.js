/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ગુજરાતી — every Gujarati word on the site, in one place for proofreading.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  • `weddingData.js` stays the source of truth. This file only holds the Gujarati
 *    wording; anything missing here is shown in English.
 *  • Dates, weekdays, times and numerals are NOT written here: they are generated
 *    from the dates in weddingData.js, so the two languages can never disagree.
 *  • If you reword something in weddingData.js, update its Gujarati here too.
 *  • Events and venues are matched by their id, photographs by their file path.
 */

/* ── Names ── please check every spelling with the family ─────────────────── */
export const couple = {
  short: 'સુપન & મોક્ષા',
  groom: { firstName: 'સુપન', fullName: 'સુપન ભાવેશકુમાર શાહ' },
  bride: { firstName: 'મોક્ષા', fullName: 'મોક્ષા નૈષધભાઈ શાહ' },
};

export const families = {
  eyebrow: 'વડીલોના શુભ આશીર્વાદ સાથે',
  intro: 'પરમ કૃપાળુ પરમાત્માની અસીમ કૃપાથી અમારા પરિવારના આંગણે શુભ લગ્નપ્રસંગ આવ્યો છે. આ મંગલ અવસરે આપને ભાવભર્યું આમંત્રણ પાઠવીએ છીએ.',
  groom: {
    role: 'વરરાજા',
    name: 'સુપન',
    relation: 'સુપુત્ર',
    // Gujarati order: "…શાહના" above, "સુપુત્ર" / "સુપુત્રી" below
    parents: [{ label: '', name: 'મીનલબેન ભાવેશકુમાર હસમુખલાલ શાહના' }],
    familyName: 'હસમુખલાલ રવચંદભાઈ શાહ પરિવાર',
  },
  bride: {
    role: 'કન્યા',
    name: 'મોક્ષા',
    relation: 'સુપુત્રી',
    parents: [{ label: '', name: 'અનિતાબેન નૈષધભાઈ ઇન્દ્રવદનભાઈ શાહના' }],
    familyName: 'ઇન્દ્રવદનભાઈ ફૂલચંદભાઈ શાહ પરિવાર',
  },
  hosts: {
    label: 'નિમંત્રક',
    names: ['ભાવેશકુમાર હસમુખલાલ શાહ', 'મીનલબેન ભાવેશકુમાર શાહ'],
  },
};

export const mameru = {
  eyebrow: 'મામેરું',
  familyName: 'ચંદ્રકાંત મોહનલાલ મહેતા પરિવાર',
  lead: 'મામેરાના મંગલ પ્રસંગે આશીર્વાદ વરસાવનાર મોસાળ પરિવારનો હૃદયપૂર્વક આભાર.',
};

export const groomFamily = {
  eyebrow: 'અમારો પરિવાર',
  familyName: 'હસમુખલાલ રવચંદભાઈ શાહ પરિવાર',
};

/* ── Opening, hero and story ──────────────────────────────────────────────── */
export const intro = {
  eyebrow: 'પ્રેમનો ઉત્સવ',
  names: 'સુપન & મોક્ષા',
  invited: 'આપને ભાવભર્યું આમંત્રણ',
};

export const hero = {
  tagline: 'બે હૈયાં, એક સુંદર સફર',
  invitation: 'અમે અને અમારો પરિવાર, અમારા લગ્નોત્સવમાં પધારવા આપને સ્નેહભર્યું આમંત્રણ પાઠવીએ છીએ.',
};

export const story = {
  eyebrow: 'અમારી વાત',
  headline: 'કેટલાક સંબંધો ઉપરથી જ લખાઈને આવે છે.',
  intro:
    'એક સુંદર શરૂઆત અને હજારો નાની-નાની ક્ષણોની વચ્ચે, બે હૈયાં એકબીજા સુધી પહોંચ્યાં. ઓળખાણ લાગણી બની, અને એ લાગણી જીવનભરના સાથનું વચન બની ગઈ.',
  chapters: [
    {
      numeral: '૧',
      title: 'પરિવારના આશીર્વાદથી શરૂઆત',
      text: 'અમારી વાતની શરૂઆત અમારા પરિવારોએ કરી. એક સહજ ઓળખાણ, સાથે વિતાવેલી થોડી પળો, અને વડીલોના મનમાં રહેલી એક શાંત આશા — એમણે અમારામાં કંઈક એવું જોયું હતું, જે અમને પછી સમજાયું. અને અમે એકબીજાને થોડું વધુ નજીકથી ઓળખવાનું નક્કી કર્યું.',
    },
    {
      numeral: '૨',
      title: 'ધીમે ધીમે બંધાયેલો સંબંધ',
      text: 'વાતોમાંથી આત્મીયતા આવી, અને આત્મીયતામાંથી સમજણ. હાસ્યમાં અને ધીરજમાં, સામાન્ય દિવસોમાં અને યાદગાર પળોમાં, વિશ્વાસ હળવે હળવે વધતો ગયો — સાચા સંબંધો આમ જ તો બંધાય છે.',
    },
    {
      numeral: '૩',
      title: 'જીવનભરના સાથનું વચન',
      text: 'પ્રેમ અમને અજાણતાં જ મળી ગયો, અને હવે અમે રોજેરોજ એકબીજાનો સાથ પસંદ કરીએ છીએ. પરિવારના સાથથી અને આનંદભર્યા હૈયે અમે નવજીવનની શરૂઆત કરવા તૈયાર છીએ — અને આ પળે આપ અમારી સાથે હો એવી અમારી હૃદયપૂર્વકની ઇચ્છા છે.',
    },
  ],
};

/* ── Celebrations and venues ──────────────────────────────────────────────── */
export const venues = {
  savvy: {
    name: 'ઈ-૯૦૩, સેવી સ્વરાજ પ્રગતિ',
    address: 'ગોદરેજ ગાર્ડન સિટી પાસે, જગતપુર, અમદાવાદ',
  },
  community: {
    name: 'ડૉ. મુકુલ શાહ કોમ્યુનિટી હૉલ',
    address: 'પ્રેરણાતીર્થ દેરાસર પાસે, સેટેલાઇટ, અમદાવાદ',
  },
  acropolis: {
    name: '૪૪૦ બેન્ક્વેટ હૉલ',
    address: 'ત્રીજો માળ, બી-બ્લોક, ધ એક્રોપોલિસ મોલ, એસ.જી. હાઇવે, થલતેજ, અમદાવાદ',
  },
};

export const events = {
  'ganesh-sthapana': {
    name: 'ગણેશ સ્થાપના',
    subtitle: 'મંગલ શરૂઆત',
    description: 'વિઘ્નહર્તા શ્રી ગણેશજીને અમારા ઘર અને હૈયામાં પધરાવી, આવનારા દરેક શુભ પ્રસંગ માટે તેમના આશીર્વાદ માગીએ છીએ.',
  },
  mameru: {
    name: 'મામેરું',
    subtitle: 'મોસાળના આશીર્વાદ',
    description: 'મોસાળ પક્ષ પ્રેમ, ભેટ અને આશીર્વાદ લઈને પધારે છે — મોસાળના વહાલભર્યા સંબંધને ઊજવતી આપણી સુંદર પરંપરા.',
    note: 'ત્યારબાદ બપોરે ૧૨:૦૦ વાગ્યે ભોજન',
  },
  'ring-ceremony': {
    name: 'રિંગ સેરેમની',
    subtitle: 'વીંટીનું વચન',
    description: 'બે પરિવાર એક બને છે, અને વીંટીની આપ-લે તથા વડીલોના આશીર્વાદ સાથે જીવનભરના સાથનું વચન અપાય છે.',
  },
  'haldi-rasam': {
    name: 'હલ્દી રસમ',
    subtitle: 'પીઠીના સોનેરી આશીર્વાદ',
    description: 'હળદર અને ગલગોટાના રંગોથી સજેલી આનંદભરી રસમ, જેમાં છે હાસ્ય, પ્રેમ અને પરિવારની હૂંફ.',
    note: 'ત્યારબાદ સાંજનું ભોજન · ચોવિહારની વ્યવસ્થા પણ રાખેલ છે',
  },
  'jan-prasthan': {
    name: 'જાન પ્રસ્થાન',
    subtitle: 'વાજતે-ગાજતે જાન',
    description: 'સંગીત, નૃત્ય અને વડીલોના આશીર્વાદ સાથે વરરાજાની જાન લગ્નસ્થળ તરફ પ્રસ્થાન કરે છે.',
    route: { from: 'ઈ-૯૦૩, સેવી સ્વરાજ પ્રગતિ', to: 'ધ એક્રોપોલિસ મોલ, થલતેજ, અમદાવાદ' },
  },
  'hast-melap': {
    name: 'હસ્તમેળાપ',
    subtitle: 'પવિત્ર મિલન',
    description: 'શુભ મુહૂર્તે લગ્નમંડપમાં અમારો હસ્તમેળાપ થશે, અને અમે સાથે મળીને નવજીવનની શરૂઆત કરીશું.',
  },
};

/* ── Gallery ──────────────────────────────────────────────────────────────── */
export const galleryCategories = {
  all: 'બધા',
  couple: 'વર-કન્યા',
  bride: 'કન્યા',
  groom: 'વરરાજા',
  family: 'પરિવાર',
  celebration: 'ઉત્સવ',
};

/** Photo descriptions (captions in the gallery, and for screen readers). */
export const photoAlts = {
  'images/supan-moksha-logo-1054.jpg': 'સુપન અને મોક્ષા — અમારો ચિત્રિત લોગો',
  'images/gallery/supan-moksha-1.jpg': 'હસતાં ચહેરે સુપન અને મોક્ષા',
  'images/gallery/supan-moksha-2.jpg': 'સુપનના ખભે માથું ટેકવેલી મોક્ષા',
  'images/gallery/supan-moksha-4.jpg': 'હાથમાં હાથ લઈને ઊભેલાં સુપન અને મોક્ષા',
  'images/gallery/couple-courtyard.jpg': 'આરસના આંગણામાં સાથે ઊભેલાં સુપન અને મોક્ષા',
  'images/gallery/couple-lake.jpg': 'તળાવ અને ટેકરીઓની સામે હસતી મોક્ષા અને તેને જોતો સુપન',
  'images/gallery/couple-teal.jpg': 'સાથે ખડખડાટ હસતાં સુપન અને મોક્ષા',
  'images/gallery/couple-celebration.jpg': 'ફૂલોની સેરો નીચે હાથમાં હાથ લઈને ઊભેલાં સુપન અને મોક્ષા',
  'images/gallery/bride-moksha-2.jpg': 'ગુલાબી ચણિયાચોળીમાં હસતી મોક્ષા',
  'images/gallery/groom-supan.jpg': 'પ્રિન્ટેડ કુર્તામાં સુપન',
  'images/gallery/bride-family.jpg': 'મોક્ષા પોતાના પરિવાર સાથે',
  'images/gallery/groom-family.jpg': 'સુપન પોતાના પરિવાર સાથે',
};

/* ── Closing, footer and menu ─────────────────────────────────────────────── */
export const closing = {
  eyebrow: 'ભાવભર્યું આમંત્રણ',
  paragraphs: [
    'પરિવારના આશીર્વાદ અને આપ સૌના પ્રેમ સાથે, અમે જીવનના એક સુંદર નવા અધ્યાયની શરૂઆત કરીએ છીએ.',
    'આપની ઉપસ્થિતિ અમારા આ પ્રસંગને વધુ યાદગાર બનાવશે.',
    'આ મંગલ શરૂઆતની ઉજવણી આપની સાથે કરવા અમે આતુર છીએ.',
  ],
  signoff: 'સ્નેહ સહ,',
};

export const footer = {
  message: 'અમારી ખુશીમાં સહભાગી થવા બદલ આભાર.',
  credit: 'સુપન અને મોક્ષા માટે પ્રેમથી બનાવેલ',
};

export const navigation = {
  home: 'મુખ્ય',
  story: 'અમારી વાત',
  celebrations: 'પ્રસંગો',
  gallery: 'ગેલેરી',
  venue: 'સ્થળ',
};

export const monogramAlt = 'સુપન અને મોક્ષાનો મોનોગ્રામ';
