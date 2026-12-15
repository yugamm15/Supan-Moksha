import { useLayoutEffect } from 'react';
import { gsap, MOTION_OK } from '../animations/gsapAnimations';

/**
 * Runs GSAP choreography scoped to a ref, only when motion is allowed,
 * and reverts everything (tweens + ScrollTriggers) on unmount.
 */
export default function useGsap(scopeRef, setup, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const mm = gsap.matchMedia(scopeRef.current);
    // Only reduced-motion toggles a rebuild. Screen size is read once: rebuilding every
    // section's ScrollTriggers at once when a phone rotates across a breakpoint made
    // ScrollTrigger crash mid-refresh. Positions still recalculate on resize.
    mm.add({ motion: MOTION_OK }, (ctx) => {
      if (!ctx.conditions.motion) return undefined; // reduced motion: content stays static & visible
      const isMobile = window.matchMedia('(max-width: 640px)').matches;
      return setup({ el: scopeRef.current, isMobile });
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
