import { useRef } from 'react';
import { events } from '../../data/weddingData';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import SectionHeading from '../UI/SectionHeading';
import EventCard from './EventCard';

/** SECTION 06 — The celebrations on a gold thread that fills as you scroll. */
export default function CelebrationTimeline() {
  const ref = useRef(null);

  useGsap(ref, ({ el, isMobile }) => {
    const q = gsap.utils.selector(el);

    gsap.fromTo(
      q('.timeline__fill'),
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: q('.timeline__track')[0], start: 'top 65%', end: 'bottom 65%', scrub: 0.6 } }
    );

    q('.event').forEach((ev) => {
      const right = ev.classList.contains('event--right');
      const card = ev.querySelector('.event__card');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ev,
          start: 'top 72%',
          once: true,
          onEnter: () => ev.classList.add('is-lit'),
        },
      });
      // fromTo with explicit end values: the card has a CSS transform transition (hover lift), so
      // reading its "current" position could catch a half-finished value and freeze it there.
      tl.fromTo(
        card,
        { autoAlpha: 0, x: isMobile ? 0 : right ? 80 : -80, y: isMobile ? 50 : 20 },
        { autoAlpha: 1, x: 0, y: 0, duration: 1.4, ease: 'expo.out', clearProps: 'transform' }
      )
        .from(ev.querySelector('.event__node'), { scale: 0, duration: 0.8, ease: 'back.out(2.5)' }, 0)
        .from(ev.querySelector('.event__day'), { yPercent: 60, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, 0.2)
        .from(ev.querySelector('.event__art svg'), { autoAlpha: 0, scale: 0.7, rotate: right ? 12 : -12, duration: 1.6, ease: 'expo.out' }, 0.25)
        .fromTo(
          ev.querySelectorAll('.event__art .draw'),
          { strokeDasharray: '700 700', strokeDashoffset: 700 },
          { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' },
          0.25
        )
        .from(ev.querySelectorAll('.event__body > *, .event__details > div'), { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.35);

      // decorative art drifts gently against the scroll
      gsap.to(ev.querySelector('.event__art'), {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: ev, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });

  return (
    <section id="celebrations" ref={ref} className="celebrations section" aria-labelledby="celebrations-title">
      <div className="container">
        <SectionHeading
          id="celebrations-title"
          eyebrow="24 — 26 January 2027"
          title="Wedding Celebrations"
          lead="Three days, six celebrations — each one a different colour of joy. We would be honoured to have you with us for every moment."
        />

        <div className="timeline">
          <div className="timeline__track" aria-hidden="true">
            <span className="timeline__fill" />
          </div>
          {events.map((ev, i) => (
            <EventCard key={ev.id} event={ev} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
