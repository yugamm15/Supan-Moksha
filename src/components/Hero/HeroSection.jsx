import { useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap } from '../../animations/gsapAnimations';
import { scrollToSection } from '../../animations/smoothScroll';
import Monogram from '../UI/Monogram';
import PhotoFrame from '../UI/PhotoFrame';
import AnimatedButton from '../UI/AnimatedButton';
import { FloatingPetals, FloralSprig, Mandala, OrnamentDivider } from '../UI/FloralDecorations';

/** Editorial name: a grand first name with the family names set in spaced small caps beneath. */
function Name({ person }) {
  const rest = person.fullName.replace(person.firstName, '').trim();
  return (
    <span className="hero__name" aria-hidden="true">
      <span className="line">
        <span className="line__inner hero__first">{person.firstName}</span>
      </span>
      {rest && (
        <span className="line">
          <span className="line__inner hero__rest">{rest}</span>
        </span>
      )}
    </span>
  );
}

/** SECTION 02 — Hero. Plays its entrance once the intro has opened (`ready`). */
export default function HeroSection({ ready, photoHandoff = false }) {
  const { couple, hero, weddingDate, t } = useContent();
  const ref = useRef(null);

  useGsap(
    ref,
    ({ el, isMobile }) => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ paused: !ready, defaults: { ease: 'expo.out' } });
      tl.from(q('.hero__mandala'), { autoAlpha: 0, scale: 0.7, rotate: -30, duration: 2.8 }, 0)
        .from(q('.hero__monogram'), { autoAlpha: 0, scale: 0.7, y: 20, duration: 1.6 }, 0.1)
        .from(q('.hero__tagline'), { autoAlpha: 0, y: 14, letterSpacing: '0.6em', duration: 1.6 }, 0.3)
        .from(q('.hero__name .line__inner'), { yPercent: 115, duration: 1.5, stagger: 0.14 }, 0.45)
        .from(q('.hero__amp'), { autoAlpha: 0, scale: 0.4, rotate: -20, duration: 1.4, ease: 'back.out(1.6)' }, 0.75)
        .from(q('.hero__divider .draw'), { scaleX: 0, transformOrigin: (i) => (i ? 'left center' : 'right center'), duration: 1.4, ease: 'expo.inOut' }, 0.9)
        .from(q('.hero__date, .hero__invite, .hero__cta'), { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.12 }, 1.05)
        .from(q('.hero__sprig'), { autoAlpha: 0, y: 40, rotate: (i) => (i ? 8 : -8), duration: 1.8, stagger: 0.15 }, 1)
        .from(q('.hero__scroll'), { autoAlpha: 0, y: -10, duration: 1 }, 1.6);
      // the photo's own reveal — skipped when the intro has just flown the logo into this frame
      if (!photoHandoff) {
        tl.fromTo(q('.hero__photo'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', duration: 2, ease: 'expo.inOut' }, 0.35)
          .from(q('.hero__photo .photo-placeholder__art, .hero__photo img'), { scale: 1.35, duration: 2.6 }, 0.35);
      }
      if (ready) tl.play();

      // Gentle scroll parallax as the hero leaves
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(q('.hero__content'), { yPercent: isMobile ? 4 : 14, autoAlpha: 0.25, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero__visual'), { yPercent: isMobile ? -4 : -10, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero__mandala'), { rotate: 40, ease: 'none', scrollTrigger: st });
      gsap.to(q('.hero__scroll-inner'), { autoAlpha: 0, y: 20, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '+=160', scrub: true } });
    },
    [ready, photoHandoff]
  );

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <FloatingPetals count={12} className="hero__petals" />
      <Mandala className="hero__mandala" />

      <div className="hero__grid container">
        <div className="hero__content">
          <Monogram className="hero__monogram" size={92} eager />
          <p className="hero__tagline eyebrow">{hero.tagline}</p>

          <h1 id="hero-title" className="hero__names" aria-label={`${couple.groom.fullName} ${t.and} ${couple.bride.fullName}`}>
            <Name person={couple.groom} />
            <span className="hero__amp" aria-hidden="true">&amp;</span>
            <Name person={couple.bride} />
          </h1>

          <OrnamentDivider className="hero__divider" />
          <p className="hero__date">
            <time dateTime="2027-01-26">{weddingDate.display}</time>
          </p>
          <p className="hero__invite">{hero.invitation}</p>
          <div className="hero__cta">
            <AnimatedButton
              href="#celebrations"
              variant="burgundy"
              icon={<Sparkles size={16} strokeWidth={1.5} />}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('celebrations', { offset: -20 });
              }}
            >
              {t.viewCelebrations}
            </AnimatedButton>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__arch-glow" aria-hidden="true" />
          <PhotoFrame
            className="hero__photo"
            src={hero.photo}
            alt={hero.photoAlt}
            label={t.couplePhotoSoon}
            eager
            width={720}
            height={960}
          />
          <div className="hero__arch-border" aria-hidden="true" />
          <FloralSprig className="hero__sprig hero__sprig--l" />
          <FloralSprig className="hero__sprig hero__sprig--r" flip />
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll"
        onClick={() => scrollToSection('countdown', { offset: -10 })}
        aria-label={t.scrollToCountdown}
      >
        <span className="hero__scroll-inner">
          <span className="hero__scroll-text">{t.scroll}</span>
          <span className="hero__scroll-line" aria-hidden="true">
            <span />
          </span>
          <ArrowDown size={14} strokeWidth={1.4} aria-hidden="true" />
        </span>
      </button>
    </section>
  );
}
