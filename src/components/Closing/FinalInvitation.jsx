import { useRef } from 'react';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import Monogram from '../UI/Monogram';
import { FloatingPetals, FloralSprig, Mandala, OrnamentDivider } from '../UI/FloralDecorations';

/** SECTION 09 — The closing invitation, on a deep forest-green night with a halo-drawn monogram. */
export default function FinalInvitation() {
  const { closing, couple, weddingDate, families } = useContent();
  const ref = useRef(null);

  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 60%', once: true } });
    tl.fromTo(q('.closing__halo circle'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: 0.2 })
      .from(q('.closing__monogram'), { autoAlpha: 0, scale: 0.6, rotate: -20, duration: 1.8, ease: 'expo.out' }, 0.4)
      .from(q('.closing__eyebrow'), { autoAlpha: 0, letterSpacing: '0.7em', duration: 1.4 }, 0.8)
      .from(q('.closing__text p'), { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.25 }, 1)
      .from(q('.closing__signoff, .closing__names, .closing__date, .closing__hosts'), { autoAlpha: 0, y: 20, duration: 1.2, stagger: 0.18 }, 1.7)
      .from(q('.closing__sprig'), { autoAlpha: 0, y: 60, duration: 1.8, stagger: 0.2 }, 1);
    gsap.to(q('.closing__mandala'), { rotate: 90, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return (
    <section id="invitation" ref={ref} className="closing section" aria-labelledby="closing-title">
      <FloatingPetals count={10} variant="gold" />
      <Mandala className="closing__mandala" />
      <FloralSprig className="closing__sprig closing__sprig--l" />
      <FloralSprig className="closing__sprig closing__sprig--r" flip />

      <div className="container container--narrow closing__inner">
        <div className="closing__seal">
          <svg className="closing__halo" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="96" />
            <circle cx="100" cy="100" r="88" />
          </svg>
          <Monogram className="closing__monogram" size={120} />
        </div>

        <p className="eyebrow eyebrow--light closing__eyebrow">{closing.eyebrow}</p>
        <div className="closing__text" id="closing-title">
          {closing.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <OrnamentDivider tone="light" />
        <p className="closing__signoff">{closing.signoff}</p>
        <p className="closing__names">
          {couple.groom.firstName} <span>&amp;</span> {couple.bride.firstName}
        </p>
        <p className="closing__date">
          <time dateTime="2027-01-26">{weddingDate.display}</time>
        </p>
        {families.hosts && (
          <div className="closing__hosts">
            <p className="eyebrow eyebrow--light">{families.hosts.label}</p>
            <p className="closing__hosts-names">
              {families.hosts.names.map((n, i) => (
                <span key={n}>
                  {i > 0 && <span className="closing__hosts-amp"> &amp; </span>}
                  {n}
                </span>
              ))}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
