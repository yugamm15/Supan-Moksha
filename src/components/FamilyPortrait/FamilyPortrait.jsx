import { useRef } from 'react';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import SectionHeading from '../UI/SectionHeading';
import PhotoFrame from '../UI/PhotoFrame';
import { CornerOrnament } from '../UI/FloralDecorations';

/**
 * A single framed family photograph with the family's name above it.
 * Used for the Mameru family and the Hasmukhlal Ravchandbhai Shah family.
 */
export default function FamilyPortrait({ id, data, tone = 'ivory' }) {
  const { t } = useContent();
  const ref = useRef(null);
  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    gsap.from(q('.family-portrait__frame'), {
      autoAlpha: 0,
      y: 50,
      scale: 0.96,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: q('.family-portrait__frame')[0], start: 'top 85%', once: true },
    });
    gsap.from(q('.family-portrait__frame .corner-ornament'), {
      autoAlpha: 0,
      duration: 1.2,
      stagger: 0.08,
      delay: 0.4,
      scrollTrigger: { trigger: q('.family-portrait__frame')[0], start: 'top 85%', once: true },
    });
  });

  return (
    <section id={id} ref={ref} className={`family-portrait family-portrait--${tone} section`} aria-labelledby={`${id}-title`}>
      <div className="container container--narrow">
        <SectionHeading id={`${id}-title`} eyebrow={data.eyebrow} title={data.familyName} lead={data.lead || undefined} />
        <figure className="family-portrait__frame">
          <PhotoFrame
            className="family-portrait__photo"
            src={data.photo}
            alt={t.familyPhotoAlt(data.familyName)}
            position={data.position || undefined}
            ratio={data.ratio || undefined}
            label={t.familyPhotoSoon}
          />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />
        </figure>
      </div>
    </section>
  );
}
