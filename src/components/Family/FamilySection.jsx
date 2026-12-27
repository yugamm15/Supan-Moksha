import { useRef } from 'react';
import { asset } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import Monogram from '../UI/Monogram';
import PendingValue from '../UI/PendingValue';
import { CornerOrnament, OrnamentDivider, Paisley } from '../UI/FloralDecorations';

function Side({ person, align }) {
  const { t } = useContent();
  const relation = <p className="family__relation">{person.relation}</p>;
  return (
    <div className={`family__side family__side--${align}`}>
      <p className="eyebrow family__role">{person.role}</p>
      <h3 className="family__name">{person.name}</h3>
      {!t.relationAfterParents && relation}
      <ul className="family__parents">
        {person.parents.map((p) => (
          <li key={p.label}>
            <span className="family__parent-label">{p.label}</span>
            <PendingValue className="family__parent-name" value={p.name} fallback={t.detailsSoon} />
          </li>
        ))}
      </ul>
      {t.relationAfterParents && relation}
      <div className="family__house">
        <span className="family__parent-label">{t.family}</span>
        <PendingValue className="family__house-name" value={person.familyName} fallback={t.detailsSoon} />
      </div>
    </div>
  );
}

/** SECTION 05 — Traditional family invitation card. */
export default function FamilySection() {
  const { families, t } = useContent();
  const ref = useRef(null);

  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline({ scrollTrigger: { trigger: q('.family__card')[0], start: 'top 75%', once: true } });
    tl.fromTo(q('.family__card'), { clipPath: 'inset(8% 8% 8% 8% round 18px)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', autoAlpha: 1, duration: 1.6, ease: 'expo.out' })
      .from(q('.family__card .corner-ornament'), { autoAlpha: 0, scale: 0.5, duration: 1.2, stagger: 0.08, ease: 'expo.out' }, 0.3)
      .from(q('.family__monogram'), { autoAlpha: 0, rotate: -90, scale: 0.6, duration: 1.4, ease: 'expo.out' }, 0.3)
      .from(q('.family__eyebrow, .family__intro'), { autoAlpha: 0, y: 16, duration: 1, stagger: 0.12 }, 0.5)
      .from(q('.family__side--left > *'), { autoAlpha: 0, x: -24, duration: 1, stagger: 0.07 }, 0.8)
      .from(q('.family__side--right > *'), { autoAlpha: 0, x: 24, duration: 1, stagger: 0.07 }, 0.8)
      .from(q('.family__amp'), { autoAlpha: 0, scale: 0.3, duration: 1.2, ease: 'back.out(2)' }, 1)
      .from(q('.family__closing, .family__hosts'), { autoAlpha: 0, y: 16, duration: 1, stagger: 0.15 }, 1.3)
      .from(q('.family__corner'), { autoAlpha: 0, y: 36, duration: 1.4, stagger: 0.15, ease: 'expo.out' }, 0.4);
  });

  return (
    <section id="family" ref={ref} className="family section" aria-labelledby="family-title">
      <div className="family__corners" aria-hidden="true">
        <svg className="family__corner family__corner--left" viewBox="0 470 605 610" preserveAspectRatio="xMinYMax meet">
          <image href={asset('images/1.png')} x="0" y="0" width="1920" height="1080" />
        </svg>
        <svg className="family__corner family__corner--right" viewBox="1280 470 640 610" preserveAspectRatio="xMaxYMax meet">
          <image href={asset('images/1.png')} x="0" y="0" width="1920" height="1080" />
        </svg>
      </div>
      <div className="container container--narrow">
        <article className="family__card">
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />

          <Monogram className="family__monogram" size={72} />
          <p className="eyebrow family__eyebrow" id="family-title">
            {families.eyebrow}
          </p>
          <p className="family__intro">{families.intro}</p>
          <OrnamentDivider />

          <div className="family__columns">
            <Side person={families.groom} align="left" />
            <div className="family__amp" aria-hidden="true">
              <Paisley className="family__paisley" />
              <span>&amp;</span>
              <Paisley className="family__paisley family__paisley--flip" />
            </div>
            <Side person={families.bride} align="right" />
          </div>

          <OrnamentDivider />
          <p className="family__closing">{t.familyClosing}</p>
          {families.hosts && (
            <div className="family__hosts">
              <span className="family__parent-label">{families.hosts.label}</span>
              <p className="family__hosts-names">
                {families.hosts.names.map((n, i) => (
                  <span key={n}>
                    {i > 0 && <span className="family__hosts-amp"> &amp; </span>}
                    {n}
                  </span>
                ))}
              </p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
