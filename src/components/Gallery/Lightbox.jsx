import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../animations/gsapAnimations';
import { stopScroll, startScroll } from '../../animations/smoothScroll';
import { useContent } from '../../i18n/LanguageContext';
import PhotoFrame from '../UI/PhotoFrame';

/** Accessible lightbox: Esc closes, ← → navigate, swipe on touch, focus is trapped and restored. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const { t } = useContent();
  const ref = useRef(null);
  const stageRef = useRef(null);
  const dir = useRef(0);
  const touch = useRef(null);
  const item = items[index];

  // functional updates so rapid key presses never read a stale index
  const prev = () => {
    dir.current = -1;
    onIndex((i) => (i - 1 + items.length) % items.length);
  };
  const next = () => {
    dir.current = 1;
    onIndex((i) => (i + 1) % items.length);
  };

  // open / close lifecycle
  useEffect(() => {
    const opener = document.activeElement;
    stopScroll();
    document.documentElement.classList.add('is-locked');
    if (!prefersReducedMotion()) gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'power2.out' });
    ref.current.querySelector('.lightbox__close')?.focus();
    return () => {
      document.documentElement.classList.remove('is-locked');
      startScroll();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  // keyboard + focus trap
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab') {
        const f = ref.current.querySelectorAll('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // slide transition on index change
  useEffect(() => {
    if (prefersReducedMotion() || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { autoAlpha: 0, x: dir.current * 60, scale: 0.97 },
      { autoAlpha: 1, x: 0, scale: 1, duration: 0.7, ease: 'expo.out' }
    );
  }, [index]);

  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current === null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
    touch.current = null;
  };

  return (
    <div
      ref={ref}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t.photoOf(index + 1, items.length, item.alt)}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button type="button" className="lightbox__close" onClick={onClose} aria-label={t.closeGallery}>
        <X size={22} strokeWidth={1.4} />
      </button>
      <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label={t.previousPhoto}>
        <ChevronLeft size={26} strokeWidth={1.3} />
      </button>

      <figure ref={stageRef} className="lightbox__stage">
        <PhotoFrame className="lightbox__photo" src={item.src} alt={item.alt} label={t.photoSoon} eager />
        <figcaption className="lightbox__caption">
          <span>{item.alt}</span>
          <span className="lightbox__count">
            {t.num(`${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`)}
          </span>
        </figcaption>
      </figure>

      <button type="button" className="lightbox__nav lightbox__nav--next" onClick={next} aria-label={t.nextPhoto}>
        <ChevronRight size={26} strokeWidth={1.3} />
      </button>
    </div>
  );
}
