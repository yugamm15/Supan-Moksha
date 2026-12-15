import { useRef } from 'react';
import { MapPin, Navigation, CalendarDays, Clock3, Map as MapIcon, Info, Route, UtensilsCrossed } from 'lucide-react';
import { events, isPending } from '../../data/weddingData';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import SectionHeading from '../UI/SectionHeading';
import PendingValue from '../UI/PendingValue';
import AnimatedButton from '../UI/AnimatedButton';

/** Builds Google Maps links from the venue data (explicit mapsUrl wins). */
function mapLinks(venue) {
  const query = [venue.name, venue.address].filter(Boolean).join(', ');
  if (!query && !venue.mapsUrl) return null;
  const enc = encodeURIComponent(query);
  return {
    view: venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${enc}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.directionsTo || query)}`,
  };
}

function VenueCard({ venue, list }) {
  const links = !isPending(venue.address) || venue.mapsUrl ? mapLinks(venue) : null;
  const theme = list[list.length - 1].theme;

  return (
    <article className={`venue-card venue-card--${theme}`} aria-labelledby={`venue-${list[0].venueId}`}>
      {!venue.mapsUrl && (
        <span className="venue-card__ribbon">
          <Info size={12} strokeWidth={1.8} aria-hidden="true" /> Exact map pin coming soon
        </span>
      )}
      <div className="venue-card__map" aria-hidden="true">
        <svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice">
          <path d="M0 100 C60 80 90 120 150 96 C210 72 240 110 300 88" />
          <path d="M0 40 C70 60 120 20 180 44 C230 64 260 30 300 46" />
          <path d="M90 0 C96 50 84 90 100 140" />
          <path d="M220 0 C210 40 236 90 214 140" />
        </svg>
        <span className="venue-card__pin">
          <MapPin size={22} strokeWidth={1.4} />
        </span>
      </div>
      <div className="venue-card__body">
        <p className="eyebrow venue-card__event">{[...new Set(list.map((e) => e.day))].join(' & ')} January 2027</p>
        <h3 id={`venue-${list[0].venueId}`} className="venue-card__name">
          <PendingValue value={venue.name} fallback="Venue to be announced" />
        </h3>
        <address className="venue-card__address">
          <PendingValue value={venue.address} fallback="Address will be shared soon" />
        </address>
        <ul className="venue-card__schedule">
          {list.map((ev) => (
            <li key={ev.id}>
              <span className="venue-card__when">
                <CalendarDays size={14} strokeWidth={1.5} aria-hidden="true" />
                <time dateTime={ev.start || ev.isoDate}>
                  {ev.date.split(',')[0].slice(0, 3)}, {ev.day} {ev.month}
                </time>
                <Clock3 size={14} strokeWidth={1.5} aria-hidden="true" />
                <PendingValue value={ev.time} fallback="Time TBA" />
              </span>
              <span className="venue-card__what">{ev.name}</span>
              {ev.route && (
                <span className="venue-card__extra">
                  <Route size={13} strokeWidth={1.5} aria-hidden="true" /> From {ev.route.from} to {ev.route.to}
                </span>
              )}
              {ev.note && (
                <span className="venue-card__extra">
                  <UtensilsCrossed size={13} strokeWidth={1.5} aria-hidden="true" /> {ev.note}
                </span>
              )}
            </li>
          ))}
        </ul>
        <div className="venue-card__actions">
          {links ? (
            <>
              <AnimatedButton href={links.view} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm" icon={<MapIcon size={15} strokeWidth={1.5} />}>
                Google Maps
              </AnimatedButton>
              <AnimatedButton href={links.directions} target="_blank" rel="noopener noreferrer" variant="burgundy" size="sm" icon={<Navigation size={15} strokeWidth={1.5} />}>
                Get Directions
              </AnimatedButton>
            </>
          ) : (
            <p className="venue-card__soon">
              <Navigation size={14} strokeWidth={1.5} aria-hidden="true" /> Map &amp; directions will appear here once the venue is confirmed.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

/** Groups the events by the venue they are held at, keeping their order. */
function byVenue(list) {
  const groups = new Map();
  list.forEach((ev) => {
    const key = ev.venueId || ev.id;
    if (!groups.has(key)) groups.set(key, { venue: ev.venue, list: [] });
    groups.get(key).list.push(ev);
  });
  return [...groups.values()];
}

/** SECTION 08 — Venue & location, one card per venue listing what happens there. */
export default function VenueSection() {
  const ref = useRef(null);
  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    gsap.fromTo(
      q('.venue-card'),
      { autoAlpha: 0, y: 60, rotateX: 8, transformOrigin: '50% 100%' },
      {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        duration: 1.3,
        stagger: 0.12,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: q('.venue__grid')[0], start: 'top 80%', once: true },
      }
    );
    gsap.from(q('.venue-card__pin'), {
      y: -30,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'bounce.out',
      delay: 0.5,
      scrollTrigger: { trigger: q('.venue__grid')[0], start: 'top 80%', once: true },
    });
  });

  return (
    <section id="venue" ref={ref} className="venue section" aria-labelledby="venue-title">
      <div className="container">
        <SectionHeading
          id="venue-title"
          eyebrow="Where We Celebrate"
          title="Venues & Directions"
          lead="All celebrations are in Ahmedabad. Tap a venue for map and directions."
        />
        <div className="venue__grid">
          {byVenue(events).map(({ venue, list }) => (
            <VenueCard key={list[0].id} venue={venue} list={list} />
          ))}
        </div>
      </div>
    </section>
  );
}
