import { useEffect, useRef, useState } from 'react';
import { Menu, X, MailOpen } from 'lucide-react';
import { navigation, couple, weddingDate } from '../../data/weddingData';
import { scrollToSection, stopScroll, startScroll } from '../../animations/smoothScroll';
import { gsap, prefersReducedMotion } from '../../animations/gsapAnimations';
import Monogram from '../UI/Monogram';

/** Floating navigation with active-section indicator and an elegant full-screen mobile menu. */
export default function Navbar({ visible, onReopen }) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  // Scroll state: glass-lite background after the hero, hide on fast downward scroll
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setHidden(y > 600 && y > last + 4);
        if (y < last - 4) setHidden(false);
        last = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = navigation.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  // Mobile menu: lock scroll, animate links, Esc to close, restore focus
  useEffect(() => {
    if (!menuOpen) return undefined;
    stopScroll();
    document.documentElement.classList.add('is-locked');
    const links = menuRef.current?.querySelectorAll('.mobile-menu__item');
    if (links && !prefersReducedMotion()) {
      gsap.fromTo(links, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.07, duration: 0.9, ease: 'expo.out', delay: 0.15 });
    }
    menuRef.current?.querySelector('a, button')?.focus();
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('is-locked');
      startScroll();
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const go = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    // allow the menu to release the scroll lock first
    requestAnimationFrame(() => scrollToSection(id, { offset: id === 'home' ? 0 : -20 }));
  };

  return (
    <>
      <header
        className={`navbar ${visible ? 'is-visible' : ''} ${scrolled ? 'is-scrolled' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''}`}
      >
        <nav className="navbar__inner" aria-label="Main">
          <a href="#home" className="navbar__brand" onClick={(e) => go(e, 'home')} aria-label={`${couple.short} — back to top`}>
            <Monogram size={36} decorative eager />
            <span className="navbar__brand-text">
              {couple.groom.firstName} <em>&amp;</em> {couple.bride.firstName}
            </span>
          </a>

          <ul className="navbar__links">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar__link ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(e) => go(e, item.id)}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <button type="button" className="navbar__reopen" onClick={onReopen}>
            <MailOpen size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>Invitation</span>
          </button>

          <button
            ref={toggleRef}
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.4} /> : <Menu size={22} strokeWidth={1.4} />}
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu__inner">
          <ul className="mobile-menu__list">
            {navigation.map((item, i) => (
              <li key={item.id} className="mobile-menu__row">
                <a
                  href={`#${item.id}`}
                  className={`mobile-menu__item ${active === item.id ? 'is-active' : ''}`}
                  onClick={(e) => go(e, item.id)}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mobile-menu__reopen"
            onClick={() => {
              setMenuOpen(false);
              onReopen();
            }}
          >
            <MailOpen size={16} strokeWidth={1.5} aria-hidden="true" /> Reopen the invitation
          </button>
          <p className="mobile-menu__date">{weddingDate.display}</p>
        </div>
      </div>
    </>
  );
}
