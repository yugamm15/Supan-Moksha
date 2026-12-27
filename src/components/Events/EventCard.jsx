import { CalendarDays, Clock3, MapPin, Route, UtensilsCrossed } from 'lucide-react';
import { useContent } from '../../i18n/LanguageContext';
import PendingValue from '../UI/PendingValue';
import PhotoFrame from '../UI/PhotoFrame';
import { FloralSprig, Mandala } from '../UI/FloralDecorations';
import { EVENT_ART } from './EventIllustrations';

const SPRIG_PALETTE = { mehndi: 'mehndi', engagement: 'blush', haldi: 'marigold', wedding: 'blush' };

/** One celebration — themed via `event.theme`; each theme has its own art, palette and layout accents. */
export default function EventCard({ event, index }) {
  const { t, lang } = useContent();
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
          <span className="event__index">{t.num(`0${index + 1}`)}</span>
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
                <CalendarDays size={15} strokeWidth={1.5} aria-hidden="true" /> {t.date}
              </dt>
              <dd>
                <time dateTime={event.isoDate}>{event.date}</time>
              </dd>
            </div>
            <div>
              <dt>
                <Clock3 size={15} strokeWidth={1.5} aria-hidden="true" /> {t.time}
              </dt>
              <dd>
                {event.dayPart && !event.time ? (
                  <>
                    {event.dayPart} <PendingValue value={null} fallback={t.exactTimeTba} />
                  </>
                ) : (
                  <PendingValue value={timeText} fallback={t.timeToBeAnnounced} />
                )}
              </dd>
            </div>
            <div>
              <dt>
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" /> {t.venue}
              </dt>
              <dd>
                <PendingValue value={event.venue?.name} fallback={t.venueTba} />
                {event.venue?.address && <span className="event__address">{event.venue.address}</span>}
              </dd>
            </div>
            {event.route && (
              <div>
                <dt>
                  <Route size={15} strokeWidth={1.5} aria-hidden="true" /> {t.route}
                </dt>
                <dd className="event__route">
                  {t.routeFrom(event.route.from)} <span className="event__route-arrow" aria-hidden="true">→</span>
                  {lang === 'en' && <span className="sr-only"> to </span>} {t.routeTo(event.route.to)}
                </dd>
              </div>
            )}
            {event.dressCode && (
              <div>
                <dt>{t.attire}</dt>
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
