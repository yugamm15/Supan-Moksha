import { useRef } from 'react';
import useGsap from '../../hooks/useGsap';
import { gsap, splitWords } from '../../animations/gsapAnimations';
import { OrnamentDivider } from './FloralDecorations';

/** Eyebrow + display title + ornament, with a word-by-word rise on scroll. */
export default function SectionHeading({ eyebrow, title, lead, align = 'center', tone = 'dark', id, as: Title = 'h2' }) {
  const ref = useRef(null);

  useGsap(ref, ({ el }) => {
    const words = splitWords(el.querySelector('.section-heading__title'));
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.from(el.querySelector('.section-heading__eyebrow'), { autoAlpha: 0, y: 12, letterSpacing: '0.6em', duration: 1.1 })
      .from(words, { yPercent: 110, duration: 1.1, stagger: 0.06, ease: 'expo.out' }, 0.1)
      .from(el.querySelectorAll('.ornament-divider .draw'), { scaleX: 0, transformOrigin: (i) => (i ? 'left center' : 'right center'), duration: 1.2, ease: 'expo.inOut' }, 0.3)
      .from(el.querySelector('.section-heading__lead'), { autoAlpha: 0, y: 16, duration: 1 }, 0.5);
  });

  return (
    <header ref={ref} className={`section-heading section-heading--${align} section-heading--${tone}`}>
      {eyebrow && <p className="eyebrow section-heading__eyebrow">{eyebrow}</p>}
      <Title id={id} className="section-heading__title">{title}</Title>
      <OrnamentDivider className="section-heading__ornament" />
      {lead && <p className="section-heading__lead">{lead}</p>}
    </header>
  );
}
