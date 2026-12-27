import { ScrollTrigger } from '../animations/gsapAnimations';
import { startScroll, stopScroll } from '../animations/smoothScroll';

/**
 * Keeps the guest's place when the language changes. Sections have different heights in each
 * language, so the place is "this far through this section", not a pixel position.
 */
let place = null;
let waiting = false; // a switch is under way and the page is parked at the top

const sections = () => [...document.querySelectorAll('#main > section')];
const readingLine = () => window.innerHeight * 0.4;

/** Call just before switching: notes the place, then parks the page at the top. */
export function leavePlace() {
  if (!waiting) {
    const all = sections();
    const index = all.findIndex((s) => s.getBoundingClientRect().bottom > readingLine());
    const box = all[index]?.getBoundingClientRect();
    place = box && window.scrollY > 4 ? { index, progress: (readingLine() - box.top) / box.height } : null;
  }
  waiting = true;
  // The scroll animations are rebuilt for the new language, and ScrollTrigger crashes if that
  // happens part-way down the page. It also remembers the old position by itself.
  window.scrollTo({ top: 0, behavior: 'instant' });
  ScrollTrigger.clearScrollMemory();
}

function goToPlace() {
  const section = place && sections()[place.index];
  if (!section) return;
  const locked = document.documentElement.classList.contains('is-locked');
  stopScroll(); // drop any smooth-scroll still in flight, it would pull the page back
  const box = section.getBoundingClientRect();
  window.scrollTo({ top: window.scrollY + box.top + box.height * place.progress - readingLine(), behavior: 'instant' });
  if (!locked) startScroll();
}

/** Call once the new language has rendered. Returns a cleanup function. */
export function returnToPlace() {
  let current = true;
  // Wait for the frame before the guest sees anything, when every animation exists again
  // (StrictMode builds them twice in development, so any earlier would be too early).
  const raf = requestAnimationFrame(() => {
    ScrollTrigger.refresh(); // can itself shift the page, so it always comes before goToPlace
    goToPlace();
    waiting = false;
    // once more when the Gujarati font has arrived and the text has its final height
    const y = window.scrollY;
    document.fonts?.ready.then(() => {
      if (!current) return;
      const moved = Math.abs(window.scrollY - y) > 4; // already scrolling: leave them be
      ScrollTrigger.refresh();
      if (!moved) goToPlace();
    });
  });
  return () => {
    current = false;
    cancelAnimationFrame(raf);
  };
}
