import * as en from '../data/weddingData';
import * as gu from '../data/gujarati';
import { guDate, guDigits, guMonth, guTime, guWeekday } from './dates';
import { uiText } from './uiText';

const alt = (src, fallback) => gu.photoAlts[src] || fallback;
const byIndex = (list, words = []) => list.map((item, i) => ({ ...item, ...words[i] }));
const labelled = (list, labels) => list.map((item) => ({ ...item, label: labels[item.id] || item.label }));

function side(person, words) {
  return { ...person, ...words, parents: byIndex(person.parents, words.parents) };
}

/** English data with the Gujarati wording laid over it; anything untranslated stays in English. */
function buildGujarati() {
  const { weddingDate, story, hero, families } = en;
  const events = en.events.map((ev) => {
    const words = gu.events[ev.id] || {};
    return {
      ...ev,
      ...words,
      note: ev.note && (words.note || ev.note),
      route: ev.route && { ...ev.route, ...words.route },
      date: `${guWeekday(ev.isoDate)}, ${guDate(ev.isoDate)}`,
      day: guDigits(ev.day),
      month: guMonth(ev.isoDate),
      // the time already says સવારે / બપોરે / સાંજે; an unconfirmed time stays "to be announced"
      time: ev.time && ev.start ? guTime(ev.start) : ev.time,
      dayPart: null,
      venue: ev.venue && { ...ev.venue, ...gu.venues[ev.venueId] },
    };
  });

  return {
    ...en,
    couple: gu.couple,
    monogram: { ...en.monogram, alt: gu.monogramAlt },
    logo: { ...en.logo, alt: alt(en.logo.src, en.logo.alt) },
    intro: { ...en.intro, ...gu.intro },
    hero: { ...hero, ...gu.hero, photoAlt: alt(hero.photo, hero.photoAlt) },
    weddingDate: {
      ...weddingDate,
      display: guDate(weddingDate.iso),
      displayTime: guTime(weddingDate.iso),
      displayShort: guDigits(weddingDate.displayShort),
    },
    story: {
      ...story,
      ...gu.story,
      chapters: byIndex(story.chapters, gu.story.chapters),
      photos: story.photos.map((p) => ({ ...p, alt: alt(p.src, p.alt) })),
    },
    families: {
      ...families,
      ...gu.families,
      groom: side(families.groom, gu.families.groom),
      bride: side(families.bride, gu.families.bride),
      hosts: families.hosts && { ...families.hosts, ...gu.families.hosts },
    },
    events,
    gallery: en.gallery.map((g) => ({ ...g, alt: alt(g.src, g.alt) })),
    galleryCategories: labelled(en.galleryCategories, gu.galleryCategories),
    closing: { ...en.closing, ...gu.closing },
    footer: { ...en.footer, ...gu.footer },
    mameru: { ...en.mameru, ...gu.mameru },
    groomFamily: { ...en.groomFamily, ...gu.groomFamily },
    navigation: labelled(en.navigation, gu.navigation),
  };
}

export const content = {
  en: { ...en, lang: 'en', t: uiText.en },
  gu: { ...buildGujarati(), lang: 'gu', t: uiText.gu },
};
