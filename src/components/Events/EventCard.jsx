import { CalendarDays, Clock3, MapPin, Route, UtensilsCrossed } from 'lucide-react';
import PendingValue from '../UI/PendingValue';
import PhotoFrame from '../UI/PhotoFrame';
import { FloralSprig, Mandala } from '../UI/FloralDecorations';
import { EVENT_ART } from './EventIllustrations';

const SPRIG_PALETTE = { mehndi: 'mehndi', engagement: 'blush', haldi: 'marigold', wedding: 'blush' };

/** One celebration — themed via `event.theme`; each theme has its own art, palette and layout accents. */
export default function EventCard({ event, index }) {
  const Art = EVENT_ART[event.art || event.theme];
  const timeText = [event.dayPart, event.time].filter(Boolean).join(' · ');
  return (
    <article className={`event event--${event.theme}${event.tone === 'dark' ? ' event--dark' : ''} ${index % 2 ? 'event--right' : 'event--left'}`} aria-labelledby={`event-${event.id}`}>
      <div className="event__node" aria-hidden="true">
        <span className="event__node-dot" />
      </div>

      <div className="event__card">
        <div className="event__bg" aria-hidden="true">
          {event.theme === 'wedding' && <Mandala className="event__bg-mandala" />}
          <FloralSprig className="event__sprig" palette={SPRIG_PALETTE[event.theme]} flip={index % 2 === 1} />
        </div>

        <div className="event__date" aria-hidden="true">
          <span className="event__day">{event.day}</span>
          <span className="event__month">{event.month}</span>
          <span className="event__index">0{index + 1}</span>
        </div>

        <div className="event__art">{Art && <Art />}</div>

        <div className="event__body">
          <p className="eyebrow event__subtitle">{event.subtitle}</p>
          <h3 id={`event-${event.id}`} className="event__name">
            {event.name}
          </h3>
          <p className="event__desc">{event.description}</p>

          <dl className="event__details">
            <div>
              <dt>
                <CalendarDays size={15} strokeWidth={1.5} aria-hidden="true" /> Date
              </dt>
              <dd>
                <time dateTime={event.isoDate}>{event.date}</time>
              </dd>
            </div>
            <div>
              <dt>
                <Clock3 size={15} strokeWidth={1.5} aria-hidden="true" /> Time
              </dt>
              <dd>
                {event.dayPart && !event.time ? (
                  <>
                    {event.dayPart} <PendingValue value={null} fallback="exact time TBA" />
                  </>
                ) : (
                  <PendingValue value={timeText} fallback="Time to be announced" />
                )}
              </dd>
            </div>
            <div>
              <dt>
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" /> Venue
              </dt>
              <dd>
                <PendingValue value={event.venue?.name} fallback="Venue to be announced" />
                {event.venue?.address && <span className="event__address">{event.venue.address}</span>}
              </dd>
            </div>
            {event.route && (
              <div>
                <dt>
                  <Route size={15} strokeWidth={1.5} aria-hidden="true" /> Route
                </dt>
                <dd className="event__route">
                  From {event.route.from} <span className="event__route-arrow" aria-hidden="true">→</span>
                  <span className="sr-only"> to </span> {event.route.to}
                </dd>
              </div>
            )}
            {event.dressCode && (
              <div>
                <dt>Attire</dt>
                <dd>{event.dressCode}</dd>
              </div>
            )}
          </dl>
          {event.note && (
            <p className="event__note">
              <UtensilsCrossed size={15} strokeWidth={1.5} aria-hidden="true" /> {event.note}
            </p>
          )}
        </div>

        {event.photo && <PhotoFrame className="event__photo" src={event.photo} alt={`${event.name} celebration`} />}
      </div>
    </article>
  );
}
