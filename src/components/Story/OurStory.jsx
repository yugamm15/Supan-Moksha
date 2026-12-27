import { useRef } from 'react';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap, maskReveal, parallax, splitWords } from '../../animations/gsapAnimations';
import SectionHeading from '../UI/SectionHeading';
import PhotoFrame from '../UI/PhotoFrame';
import { FloralSprig, Paisley } from '../UI/FloralDecorations';

/** SECTION 04 — Our Story: a sticky photo column beside three scroll-revealed chapters. */
export default function OurStory() {
  const { story, t } = useContent();
  const ref = useRef(null);

  useGsap(ref, ({ el, isMobile }) => {
    const q = gsap.utils.selector(el);

    // Intro paragraph — words brighten as they scroll into view
    const words = splitWords(q('.story__intro')[0]);
    gsap.fromTo(
      words,
      { opacity: 0.18 },
      { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: q('.story__intro')[0], start: 'top 80%', end: 'bottom 55%', scrub: true } }
    );

    q('.story__photo').forEach((frame, i) =>
      maskReveal(frame, { from: i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)' })
    );
    if (!isMobile) parallax(q('.story__photo--b')[0], { trigger: q('.story__visual')[0], amount: 90 });

    // Progress thread fills as the chapters are read
    gsap.fromTo(
      q('.story__thread-fill'),
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: q('.story__chapters')[0], start: 'top 70%', end: 'bottom 60%', scrub: true } }
    );

    q('.story__chapter').forEach((ch) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ch, start: 'top 78%', once: true } });
      tl.from(ch.querySelector('.story__numeral'), { autoAlpha: 0, scale: 0.6, duration: 1.2, ease: 'back.out(1.7)' })
        .from(ch.querySelector('h3'), { autoAlpha: 0, x: 30, duration: 1.1, ease: 'expo.out' }, 0.1)
        .from(ch.querySelector('p'), { autoAlpha: 0, y: 20, duration: 1.1 }, 0.25);
    });
  });

  return (
    <section id="story" ref={ref} className="story section" aria-labelledby="story-title">
      <FloralSprig className="story__sprig" />
      <div className="container">
        <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.headline} />
        <p className="story__intro">{story.intro}</p>

        <div className="story__layout">
          <div className="story__visual">
            <div className="story__sticky">
              <PhotoFrame
                className="story__photo story__photo--a"
                src={story.photos[0]?.src}
                alt={story.photos[0]?.alt}
                position={story.photos[0]?.position}
                label={t.comingSoon(story.photos[0]?.caption)}
                width={600}
                height={800}
              />
              <PhotoFrame
                className="story__photo story__photo--b"
                src={story.photos[1]?.src}
                alt={story.photos[1]?.alt}
                position={story.photos[1]?.position}
                label={t.comingSoon(story.photos[1]?.caption)}
                width={480}
                height={600}
              />
              <Paisley className="story__paisley" />
            </div>
          </div>

          <ol className="story__chapters">
            <span className="story__thread" aria-hidden="true">
              <span className="story__thread-fill" />
            </span>
            {story.chapters.map((c) => (
              <li key={c.numeral} className="story__chapter">
                <span className="story__numeral" aria-hidden="true">
                  {c.numeral}
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
