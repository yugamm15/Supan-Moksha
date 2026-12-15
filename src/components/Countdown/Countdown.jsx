import { useRef } from 'react';
import { CalendarHeart, PartyPopper } from 'lucide-react';
import useCountdown from '../../hooks/useCountdown';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import { couple, weddingDate, events } from '../../data/weddingData';
import { downloadIcs } from '../../utils/calendar';
import AnimatedButton from '../UI/AnimatedButton';
import { CornerOrnament, Mandala, OrnamentDivider } from '../UI/FloralDecorations';

const pad = (n) => String(n).padStart(2, '0');

function Unit({ value, label }) {
  const digits = label === 'Days' ? String(value).padStart(2, '0') : pad(value);
  return (
    <div className="countdown__unit">
      <div className="countdown__value" aria-hidden="true">
        {digits.split('').map((d, i) => (
          // key includes the digit → remounts & replays the roll-in animation only when it changes
          <span key={`${i}-${d}`} className="countdown__digit">
            {d}
          </span>
        ))}
      </div>
      <span className="countdown__label">{label}</span>
    </div>
  );
}

/** SECTION 03 — Live countdown to the wedding (Asia/Kolkata). */
export default function Countdown() {
  const { days, hours, minutes, seconds, done } = useCountdown(weddingDate.iso);
  const ref = useRef(null);

  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
    tl.from(q('.countdown__card'), { autoAlpha: 0, y: 60, scale: 0.96, duration: 1.4, ease: 'expo.out' })
      .from(q('.countdown__unit'), { autoAlpha: 0, y: 30, duration: 1, stagger: 0.1 }, 0.3)
      .from(q('.countdown__sep'), { autoAlpha: 0, scale: 0, duration: 0.8, stagger: 0.1 }, 0.6);
    gsap.to(q('.countdown__mandala'), {
      rotate: 60,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  const main = events[events.length - 1];
  const saveTheDate = () =>
    downloadIcs({
      title: `Wedding of ${couple.short}`,
      isoDate: main.isoDate,
      description: [
        `${couple.groom.fullName} & ${couple.bride.fullName}`,
        '',
        ...events.map((e) => `${e.name} — ${e.date}, ${e.time || 'time TBA'} · ${e.venue?.name || 'venue TBA'}`),
      ].join('\n'),
      location: [main.venue?.name, main.venue?.address].filter(Boolean).join(', '),
      filename: 'supan-moksha-wedding.ics',
    });

  return (
    <section id="countdown" ref={ref} className="countdown section" aria-labelledby="countdown-title">
      <Mandala className="countdown__mandala" />
      <div className="container">
        <div className="countdown__card">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <p className="eyebrow eyebrow--light">{done ? 'The Day Is Here' : 'Counting Every Moment'}</p>
          <h2 id="countdown-title" className="countdown__title">
            {done ? 'Our Forever Has Begun' : 'Until We Say “I Do”'}
          </h2>
          <OrnamentDivider tone="light" />

          {done ? (
            <div className="countdown__celebrate" role="status">
              <PartyPopper size={40} strokeWidth={1.1} aria-hidden="true" />
              <p>
                {couple.groom.firstName} &amp; {couple.bride.firstName} are celebrating their wedding. Thank you for
                every blessing, every smile and every bit of love you have sent our way.
              </p>
            </div>
          ) : (
            <>
              <div
                className="countdown__grid"
                role="timer"
                aria-live="off"
                aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds to go`}
              >
                <Unit value={days} label="Days" />
                <span className="countdown__sep" aria-hidden="true">·</span>
                <Unit value={hours} label="Hours" />
                <span className="countdown__sep" aria-hidden="true">·</span>
                <Unit value={minutes} label="Minutes" />
                <span className="countdown__sep" aria-hidden="true">·</span>
                <Unit value={seconds} label="Seconds" />
              </div>
              <p className="countdown__note">
                to {main.name} · <time dateTime={weddingDate.iso}>{weddingDate.display}, {weddingDate.displayTime}</time> IST
              </p>
            </>
          )}

          <AnimatedButton variant="light" onClick={saveTheDate} icon={<CalendarHeart size={17} strokeWidth={1.5} />}>
            Save the Date
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
