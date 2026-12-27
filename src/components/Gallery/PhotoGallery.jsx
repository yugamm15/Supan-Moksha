import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { useContent } from '../../i18n/LanguageContext';
import useGsap from '../../hooks/useGsap';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../animations/gsapAnimations';
import SectionHeading from '../UI/SectionHeading';
import PhotoFrame from '../UI/PhotoFrame';
import Lightbox from './Lightbox';

/** SECTION 07 — Editorial gallery with category filters and a lightbox. */
export default function PhotoGallery() {
  const { gallery, galleryCategories, lang, t } = useContent();
  // English shows the plain category id, exactly as in weddingData.js
  const categoryName = (id) => (lang === 'en' ? id : galleryCategories.find((c) => c.id === id)?.label || id);
  const ref = useRef(null);
  const gridRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);

  const items = useMemo(() => (filter === 'all' ? gallery : gallery.filter((g) => g.category === filter)), [filter, gallery]);
  const counts = useMemo(
    () => Object.fromEntries(galleryCategories.map((c) => [c.id, c.id === 'all' ? gallery.length : gallery.filter((g) => g.category === c.id).length])),
    [gallery, galleryCategories]
  );

  useGsap(ref, ({ el }) => {
    const q = gsap.utils.selector(el);
    gsap.from(q('.gallery__filters'), { autoAlpha: 0, y: 20, duration: 1, scrollTrigger: { trigger: q('.gallery__filters')[0], start: 'top 88%', once: true } });
    ScrollTrigger.batch(q('.gallery__item'), {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { clipPath: 'inset(18% 10% 18% 10% round 14px)', autoAlpha: 0, y: 40 },
          { clipPath: 'inset(0% 0% 0% 0% round 14px)', autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.1, ease: 'expo.out', clearProps: 'clipPath' }
        ),
    });
  });

  // Re-flow animation when the filter changes
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ScrollTrigger.refresh();
    if (prefersReducedMotion() || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.querySelectorAll('.gallery__item'),
      { autoAlpha: 0, y: 24, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out' }
    );
  }, [filter]);

  return (
    <section id="gallery" ref={ref} className="gallery section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          id="gallery-title"
          eyebrow={t.galleryEyebrow}
          title={t.galleryTitle}
          lead={t.galleryLead}
        />

        <div className="gallery__filters" role="group" aria-label={t.filterPhotos}>
          {galleryCategories
            .filter((c) => counts[c.id] > 0)
            .map((c) => (
              <button
                key={c.id}
                type="button"
                className={`gallery__filter ${filter === c.id ? 'is-active' : ''}`}
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
                <sup>{t.num(counts[c.id])}</sup>
              </button>
            ))}
        </div>

        <ul ref={gridRef} className="gallery__grid">
          {items.map((item, i) => (
            <li key={`${filter}-${i}`} className={`gallery__item gallery__item--${item.shape}`}>
              <button type="button" className="gallery__button" onClick={() => setOpen(i)} aria-label={t.openPhoto(item.alt)}>
                <PhotoFrame src={item.src} alt={item.alt} position={item.position} label={t.categoryPhotoSoon(item.category)} />
                <span className="gallery__overlay" aria-hidden="true">
                  <span className="gallery__tag">{categoryName(item.category)}</span>
                  <Expand size={18} strokeWidth={1.4} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
