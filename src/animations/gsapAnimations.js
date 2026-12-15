import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({ ease: 'power3.out', duration: 1 });
// Some decorative targets are optional (e.g. a heading without a lead line, a
// placeholder instead of an <img>), so missing targets are expected, not errors.
gsap.config({ nullTargetWarn: false });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

/** Media query used everywhere for motion-safe choreography. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Soft rise-and-fade for a group of elements, staggered, triggered on scroll. */
export function revealUp(targets, { trigger, start = 'top 82%', y = 36, stagger = 0.12, delay = 0, duration = 1.1 } = {}) {
  return gsap.from(targets, {
    y,
    autoAlpha: 0,
    duration,
    delay,
    stagger,
    ease: 'power3.out',
    scrollTrigger: { trigger: trigger || targets, start, once: true },
  });
}

/** Curtain-style image reveal: the frame unmasks while the image settles from a gentle zoom. */
export function maskReveal(frame, { trigger, start = 'top 80%', from = 'inset(100% 0% 0% 0%)', duration = 1.6 } = {}) {
  const img = frame.querySelector('img, .photo-placeholder__art');
  const tl = gsap.timeline({ scrollTrigger: { trigger: trigger || frame, start, once: true } });
  tl.fromTo(frame, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration, ease: 'expo.inOut' });
  if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: duration + 0.4, ease: 'expo.out' }, 0);
  return tl;
}

/** Gentle parallax drift tied to scroll position (transform only). */
export function parallax(target, { trigger, amount = 60 } = {}) {
  return gsap.fromTo(
    target,
    { y: -amount / 2 },
    { y: amount / 2, ease: 'none', scrollTrigger: { trigger: trigger || target, start: 'top bottom', end: 'bottom top', scrub: true } }
  );
}

/** Split text into word spans for elegant staggered reveals (keeps accessibility via aria-label). */
export function splitWords(el) {
  if (!el || el.dataset.split) return el ? el.querySelectorAll('.word__inner') : [];
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.innerHTML = text
    .split(' ')
    .map((w) => `<span class="word" aria-hidden="true"><span class="word__inner">${w}</span></span>`)
    .join(' ');
  el.dataset.split = 'true';
  return el.querySelectorAll('.word__inner');
}
