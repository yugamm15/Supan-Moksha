import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapAnimations';

let lenis = null;
let tick = null;

/** Start Lenis smooth scrolling, synced with GSAP's ticker and ScrollTrigger. */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return null;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, touchMultiplier: 1.2 });
  lenis.on('scroll', ScrollTrigger.update);
  tick = (time) => lenis && lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (import.meta.env.DEV) window.__lenis = lenis; // dev-only handle for debugging
  return lenis;
}

export function destroySmoothScroll() {
  if (tick) gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
  tick = null;
}

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

/** Smooth-scroll to a section id (falls back to native scrolling). */
export function scrollToSection(id, { offset = 0 } = {}) {
  const target = id === 'top' ? 0 : document.getElementById(id);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.6 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}
