import { forwardRef, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapAnimations';

/**
 * Premium button with a gentle magnetic pull on fine pointers.
 * Renders an <a> when `href` is given, otherwise a <button>.
 * variant: 'gold' | 'burgundy' | 'ghost' | 'light'
 */
const AnimatedButton = forwardRef(function AnimatedButton(
  { as, href, variant = 'gold', size = 'md', magnetic = true, icon, iconRight, children, className = '', ...rest },
  forwardedRef
) {
  const localRef = useRef(null);
  const ref = forwardedRef || localRef;

  useEffect(() => {
    const el = ref.current;
    if (!el || !magnetic || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const label = el.querySelector('.btn__label');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
    const lx = label ? gsap.quickTo(label, 'x', { duration: 0.6, ease: 'power3.out' }) : null;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * 0.22);
      yTo(dy * 0.3);
      lx?.(dx * 0.08);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      lx?.(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set([el, label].filter(Boolean), { clearProps: 'transform' });
    };
  }, [magnetic, ref]);

  const Tag = as || (href ? 'a' : 'button');
  const extra = Tag === 'button' && !rest.type ? { type: 'button' } : {};
  return (
    <Tag ref={ref} href={href} className={`btn btn--${variant} btn--${size} ${className}`} {...extra} {...rest}>
      <span className="btn__shine" aria-hidden="true" />
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span className="btn__label">{children}</span>
      {iconRight && <span className="btn__icon btn__icon--right" aria-hidden="true">{iconRight}</span>}
    </Tag>
  );
});

export default AnimatedButton;
