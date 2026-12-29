import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FastForward, Volume2, VolumeX } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../animations/gsapAnimations';
import { createGoldParticles } from '../../animations/goldParticles';
import { createIntroSound } from '../../utils/introSound';
import { asset } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';
import { content } from '../../i18n/content';
import LanguageSwitch from '../UI/LanguageSwitch';
import { OrnamentDivider, Mandala } from '../UI/FloralDecorations';
import { PalaceDefs, DoorLeaf, PalaceGateway, Diya, DOOR_IMG } from './PalaceDoors';

/**
 * One entry per visible letter. Gujarati vowel signs and joined consonants (મો, ક્ષા) stay
 * together, because splitting them would break the letter shapes.
 */
const letters = (text) => text.match(/(?:\p{L}\u0ACD)*\p{L}\p{M}*|[^]/gu) || [];

/** Resolve once the door artwork, the logo and the fonts are ready (or after `maxWait` ms). */
function waitForAssets(urls, maxWait) {
  const images = urls.map((src) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    return (img.decode ? img.decode() : new Promise((r) => (img.onload = r))).catch(() => {});
  });
  const fonts = document.fonts?.ready?.catch(() => {}) ?? Promise.resolve();
  return Promise.race([Promise.all([...images, fonts]), new Promise((r) => setTimeout(r, maxWait))]);
}

/**
 * SECTION 01 — Royal palace-door intro (opens by itself).
 *
 *  1. Night: the gateway rises out of the dark, diyas ignite, the toran swings in.
 *  2. Unlatch: a brass clunk, the doors shudder, light leaks through the seam.
 *  3. Open: both doors swing inward in 3D, golden light and dust pour out.
 *  4. Fly-through: the camera rushes through the doorway into the light.
 *  5. Reveal: the couple's logo opens inside an arch, the names write in on ivory.
 *  6. Handoff: the logo flies into the hero's arch frame as the site appears.
 *
 * Extras: synthesised door creak + shehnai (only once the visitor has tapped —
 * browsers block sound before that), gold particle canvas, mouse / phone-tilt parallax.
 */
export default function InvitationIntro({ onOpen, onDone }) {
  const { intro, weddingDate, logo, lang, t } = useContent();
  const root = useRef(null);
  const canvasRef = useRef(null);
  const sound = useRef(null);
  const tlRef = useRef(null);
  const exiting = useRef(false);
  const [audio, setAudio] = useState('locked'); // locked | on | off | none
  const [loading, setLoading] = useState(true);

  // ── sound: create once, unlock on the visitor's first tap / key ─────────
  useEffect(() => {
    const s = createIntroSound();
    sound.current = s;
    if (!s.supported) setAudio('none');
    else if (s.state === 'running') setAudio('on');
    const unlock = async () => {
      if (sound.current?.state === 'running') return;
      if (await sound.current?.unlock()) setAudio((a) => (a === 'locked' ? 'on' : a));
    };
    const el = root.current;
    el.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      el.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      s.close();
    };
  }, []);

  // ── the main timeline ──────────────────────────────────────────────────
  useLayoutEffect(() => {
    const el = root.current;
    const q = gsap.utils.selector(el);
    const reduced = prefersReducedMotion();
    const dust = reduced ? null : createGoldParticles(canvasRef.current);
    const sfx = (name) => sound.current?.[name]?.();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(q('.palace__night, .palace__dust'), { autoAlpha: 0 });
        gsap.set(q('.palace__flash'), { autoAlpha: 1 });
        const tl = gsap.timeline({ paused: true });
        tl.from(q('.palace__reveal > *'), { autoAlpha: 0, duration: 0.8, stagger: 0.1 })
          .add(() => onOpen?.(), '+=1.6')
          .to(el, { autoAlpha: 0, duration: 0.6, onComplete: onDone });
        tlRef.current = tl;
        return;
      }

      gsap.set(q('.door--left'), { transformOrigin: '0% 50%', transformPerspective: 1500 });
      gsap.set(q('.door--right'), { transformOrigin: '100% 50%', transformPerspective: 1500 });
      gsap.set(q('.palace__reveal'), { autoAlpha: 0 });
      gsap.set(q('.palace__shine, .palace__logo-shine'), { xPercent: -130, visibility: 'visible' });
      gsap.set(q('.palace__names .char'), { autoAlpha: 0, yPercent: 70, rotateX: -75, filter: 'blur(12px)' });

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' }, delay: 0.25 });
      tlRef.current = tl;

      // 1 · night → gateway rises
      tl.from(q('.palace__backdrop'), { autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, 0)
        .from(q('.palace__mandala'), { autoAlpha: 0, rotate: -50, scale: 0.85, duration: 3 }, 0)
        .from(q('.palace__scene'), { autoAlpha: 0, scale: 0.96, duration: 1.8 }, 0.15)
        .from(q('.palace__caption > *'), { autoAlpha: 0, y: 12, letterSpacing: '0.9em', duration: 1.8, stagger: 0.15 }, 0.5)
        .from(q('.diya__flame, .diya__glow'), { scale: 0, autoAlpha: 0, duration: 0.9, ease: 'back.out(3)', stagger: 0.12 }, 1.0)
        .from(q('.palace__controls > *'), { autoAlpha: 0, y: 10, duration: 1, stagger: 0.1 }, 1.4)

        // 2 · unlatch
        .add(() => sfx('unlatch'), 2.6)
        .to(q('.door--left'), { x: -3, duration: 0.06, repeat: 5, yoyo: true, ease: 'none' }, 2.62)
        .to(q('.door--right'), { x: 3, duration: 0.06, repeat: 5, yoyo: true, ease: 'none' }, 2.62)
        .to(q('.palace__seam'), { autoAlpha: 1, scaleY: 1, duration: 0.7, ease: 'power2.out' }, 2.7)

        // 3 · doors swing inward
        .add(() => sfx('creak'), 3.1)
        .add(() => {
          const r = q('.palace__doorway')[0].getBoundingClientRect();
          dust?.burst(r.left + r.width / 2, r.top + r.height * 0.55, r.height * 0.8);
        }, 3.35)
        .to(q('.door--left'), { rotationY: -106, duration: 2.5, ease: 'power2.inOut' }, 3.1)
        .to(q('.door--right'), { rotationY: 106, duration: 2.5, ease: 'power2.inOut' }, 3.1)
        .to(q('.door__shade'), { opacity: 0.7, duration: 2.5, ease: 'power2.in' }, 3.1)
        .to(q('.palace__seam'), { autoAlpha: 0, scaleX: 30, duration: 1.2, ease: 'power2.in' }, 3.1)
        .fromTo(q('.palace__rays'), { autoAlpha: 0, rotate: -12 }, { autoAlpha: 1, rotate: 18, duration: 4, ease: 'none' }, 3.2)
        .to(q('.palace__flood'), { autoAlpha: 1, duration: 2.2, ease: 'power2.inOut' }, 3.3)
        .add(() => sfx('shehnai'), 3.9)

        // 4 · camera pushes in, then flies through the doorway
        .to(q('.palace__scene'), { scale: 1.18, duration: 2.2, ease: 'power1.in' }, 3.3)
        .add(() => dust?.setMode('warp'), 5.2)
        .to(q('.palace__scene'), { scale: 7, duration: 1.4, ease: 'expo.in' }, 5.5)
        .to(q('.palace__caption, .palace__controls .palace__chip'), { autoAlpha: 0, duration: 0.5 }, 5.5)
        .to(q('.palace__flash'), { autoAlpha: 1, duration: 0.6, ease: 'power2.in' }, 6.35)

        // 5 · the couple's logo opens like a second pair of doors, names write in
        .set(el, { backgroundColor: 'transparent' }, 7)
        .set(q('.palace__night'), { autoAlpha: 0 }, 7)
        .add(() => dust?.setMode('reveal'), 7)
        .set(q('.palace__reveal'), { autoAlpha: 1 }, 7)
        .from(q('.palace__eyebrow'), { autoAlpha: 0, letterSpacing: '1em', duration: 1.6 }, 7.05)
        .fromTo(
          q('.palace__logo'),
          { clipPath: 'inset(0% 50% 0% 50% round 999px 999px 14px 14px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 14px 14px)', duration: 1.7, ease: 'expo.inOut' },
          7.1
        )
        .fromTo(q('.palace__logo img'), { scale: 1.35, filter: 'brightness(1.7) saturate(0.4)' }, { scale: 1.04, filter: 'brightness(1) saturate(1)', duration: 2.6 }, 7.1)
        .from(q('.palace__logo-ring'), { autoAlpha: 0, scale: 0.92, duration: 1.6 }, 7.7)
        .fromTo(q('.palace__logo-shine'), { xPercent: -130 }, { xPercent: 130, duration: 1.4, ease: 'power2.inOut' }, 8.5)
        .fromTo(q('.palace__shine'), { xPercent: -130 }, { xPercent: 130, duration: 1.6, ease: 'power2.inOut' }, 8.9)
        .from(q('.palace__reveal .ornament-divider'), { scaleX: 0, autoAlpha: 0, duration: 1.2 }, 8.6)
        .from(q('.palace__date, .palace__invited'), { autoAlpha: 0, y: 14, duration: 1.1, stagger: 0.15 }, 8.9)

        // 6 · the logo flies into the hero's arch as the site appears
        .add(() => exit(), 11);

      // the names are written in both languages (one is hidden), so switching never restarts the doors
      q('.palace__names-text').forEach((name) =>
        tl.to(name.querySelectorAll('.char'), { autoAlpha: 1, yPercent: 0, rotateX: 0, filter: 'blur(0px)', duration: 1.3, stagger: 0.05 }, 7.9)
      );

      function exit() {
        if (exiting.current) return;
        exiting.current = true;
        sound.current?.fadeOut(2.4);

        const frame = q('.palace__logo')[0];
        const heroPhoto = document.querySelector('#home .hero__photo');
        const to = heroPhoto?.getBoundingClientRect();
        const handoff = !!to && to.width > 0 && to.bottom > 0 && to.top < window.innerHeight;
        onOpen?.({ handoff });

        if (!handoff) {
          gsap
            .timeline({ onComplete: onDone })
            .to(q('.palace__reveal > *'), { y: -24, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: 'power2.in' })
            .to(el, { autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, '-=0.4');
          return;
        }

        const from = frame.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        gsap.set(heroPhoto, { autoAlpha: 0 });
        gsap
          .timeline({
            onComplete: () => {
              gsap.set(heroPhoto, { autoAlpha: 1 });
              // the logo has landed: dissolve it into the couple's photo
              gsap.to(el, { autoAlpha: 0, duration: 0.9, ease: 'power1.inOut', onComplete: onDone });
            },
          })
          .to(q('.palace__reveal > :not(.palace__logo-wrap)'), { y: -20, autoAlpha: 0, duration: 0.6, stagger: 0.04, ease: 'power2.in' }, 0)
          .to(q('.palace__logo-ring'), { autoAlpha: 0, duration: 0.5 }, 0)
          .to(q('.palace__logo-wrap'), { x: dx, y: dy, scale: to.width / from.width, duration: 1.5, ease: 'expo.inOut' }, 0.2)
          .to(q('.palace__logo img'), { scale: 1, duration: 1.5, ease: 'expo.inOut' }, 0.2)
          .to(q('.palace__flash, .palace__dust, .palace__controls'), { autoAlpha: 0, duration: 1.1, ease: 'power2.inOut' }, 0.45);
      }
    }, el);

    // Hold the doors closed until their artwork has arrived — on a slow phone
    // connection the animation would otherwise play over empty frames.
    let cancelled = false;
    waitForAssets([asset(DOOR_IMG), asset(logo.src)], 6000).then(() => {
      if (cancelled) return;
      setLoading(false);
      if (!exiting.current) tlRef.current?.play();
    });

    // ── parallax: mouse + phone tilt ─────────────────────────────────────
    let cleanupTilt = () => {};
    if (!reduced) {
      const tilt = q('.palace__tilt')[0];
      const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' });
      const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' });
      const layers = q('[data-depth]').map((n) => ({
        x: gsap.quickTo(n, 'x', { duration: 1, ease: 'power3.out' }),
        y: gsap.quickTo(n, 'y', { duration: 1, ease: 'power3.out' }),
        d: Number(n.dataset.depth),
      }));
      const apply = (nx, ny) => {
        ry(nx * 9);
        rx(-ny * 6);
        layers.forEach((l) => {
          l.x(nx * 14 * l.d);
          l.y(ny * 10 * l.d);
        });
      };
      const onMove = (e) => apply(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
      const onTilt = (e) => {
        if (e.gamma == null) return;
        apply(Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5, Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * 0.5);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('deviceorientation', onTilt);
      cleanupTilt = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('deviceorientation', onTilt);
      };
    }

    return () => {
      cancelled = true;
      cleanupTilt();
      dust?.destroy();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc = skip; move focus into the dialog
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && skip();
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => root.current?.querySelector('.palace__skip')?.focus({ preventScroll: true }), 800);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function skip() {
    if (exiting.current) return;
    exiting.current = true;
    tlRef.current?.pause();
    onOpen?.();
    sound.current?.fadeOut(0.6);
    gsap.to(root.current, { autoAlpha: 0, duration: prefersReducedMotion() ? 0.2 : 0.7, ease: 'power2.inOut', onComplete: onDone });
  }

  async function toggleSound(e) {
    e.stopPropagation();
    const s = sound.current;
    if (!s?.supported) return;
    if (audio === 'locked') {
      if (await s.unlock()) setAudio('on');
      return;
    }
    const next = audio === 'on' ? 'off' : 'on';
    s.setMuted(next === 'off');
    setAudio(next);
  }

  const soundLabel = audio === 'locked' ? t.soundLocked : audio === 'on' ? t.soundOn : t.soundOff;

  return (
    <div ref={root} className="palace" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <PalaceDefs />

      {/* everything that belongs to the night-time gateway */}
      <div className="palace__night">
        <div className="palace__backdrop" />
        <Mandala className="palace__mandala" />
        <div className="palace__flood" />

        <div className="palace__caption">
          <p className="palace__caption-names">{intro.names}</p>
          <p className="palace__caption-eyebrow">{intro.eyebrow}</p>
        </div>

        <div className="palace__tilt">
          <div className="palace__scene">
            <div className="palace__doorway">
              <div className="palace__light">
                <span className="palace__rays" />
                <span className="palace__core" />
              </div>
              <span className="palace__seam" />
              <DoorLeaf side="left" />
              <DoorLeaf side="right" />
            </div>
            <div className="palace__layer">
              <PalaceGateway />
            </div>
            <div className="palace__layer palace__layer--diyas">
              <Diya side="left" />
              <Diya side="right" />
            </div>
          </div>
        </div>
      </div>

      <div className={`palace__loader${loading ? '' : ' is-done'}`} aria-hidden={!loading}>
        <span className="palace__loader-ring" />
        <span className="palace__loader-text" role="status">{t.loading}</span>
      </div>

      <div className="palace__flash" />
      <canvas ref={canvasRef} className="palace__dust" aria-hidden="true" />

      {/* the reveal on ivory */}
      <div className="palace__reveal">
        <p className="palace__eyebrow eyebrow">{intro.eyebrow}</p>
        <div className="palace__logo-wrap">
          <span className="palace__logo-ring" aria-hidden="true" />
          <div className="palace__logo">
            <img src={asset(logo.src)} alt={logo.alt} width={logo.width} height={logo.height} decoding="async" fetchPriority="high" />
            <span className="palace__logo-shine" aria-hidden="true" />
          </div>
        </div>
        <h1 id="intro-title" className="palace__names" aria-label={intro.names}>
          {Object.values(content).map((c) => (
            <span key={c.lang} lang={c.lang} className="palace__names-text" hidden={c.lang !== lang} aria-hidden="true">
              {letters(c.intro.names).map((ch, i, all) => (
                <span key={i} className={ch === '&' ? 'char char--amp' : all.indexOf('&') < i ? 'char char--bride' : 'char'}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
          ))}
          <span className="palace__shine" aria-hidden="true" />
        </h1>
        <OrnamentDivider width={200} />
        <p className="palace__date">{weddingDate.displayShort}</p>
        <p className="palace__invited">{intro.invited}</p>
      </div>

      <div className="palace__controls">
        <LanguageSwitch className="palace__lang" onBeforeChange={() => !exiting.current} />
        {audio !== 'none' ? (
          <button type="button" className={`palace__chip palace__chip--${audio}`} onClick={toggleSound} aria-pressed={audio === 'on'}>
            {audio === 'on' ? <Volume2 size={14} strokeWidth={1.6} aria-hidden="true" /> : <VolumeX size={14} strokeWidth={1.6} aria-hidden="true" />}
            {soundLabel}
          </button>
        ) : null}
        <button type="button" className="palace__skip" onClick={skip}>
          <FastForward size={14} strokeWidth={1.5} aria-hidden="true" /> {t.skipIntro}
        </button>
      </div>
    </div>
  );
}
