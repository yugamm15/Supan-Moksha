import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './animations/gsapAnimations';
import { initSmoothScroll, destroySmoothScroll, stopScroll, startScroll } from './animations/smoothScroll';
import InvitationIntro from './components/Intro/InvitationIntro';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Hero/HeroSection';
import Countdown from './components/Countdown/Countdown';
import OurStory from './components/Story/OurStory';
import FamilySection from './components/Family/FamilySection';
import CelebrationTimeline from './components/Events/CelebrationTimeline';
import PhotoGallery from './components/Gallery/PhotoGallery';
import VenueSection from './components/Venue/VenueSection';
import FamilyPortrait from './components/FamilyPortrait/FamilyPortrait';
import { useContent } from './i18n/LanguageContext';
import { returnToPlace } from './i18n/readingPlace';
import FinalInvitation from './components/Closing/FinalInvitation';
import MusicPlayer from './components/Music/MusicPlayer';

export default function App() {
  const { lang, t, mameru, groomFamily } = useContent();

  // Every visit begins with the palace doors opening — guests can still skip it.
  const [showIntro, setShowIntro] = useState(true);
  const [siteReady, setSiteReady] = useState(false);

  // Smooth scrolling lives for the app's lifetime
  useEffect(() => {
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  // Lock the page while the invitation overlay is up
  useEffect(() => {
    const root = document.documentElement;
    if (showIntro) {
      root.classList.add('is-locked');
      stopScroll();
    } else {
      root.classList.remove('is-locked');
      startScroll();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [showIntro]);

  // After a language switch, take the guest back to where they were reading
  const shownLang = useRef(lang);
  useLayoutEffect(() => {
    if (shownLang.current === lang) return undefined;
    shownLang.current = lang;
    return returnToPlace();
  }, [lang]);

  // `handoff`: the intro flew its logo into the hero's arch, so the hero skips its own photo reveal
  const [photoHandoff, setPhotoHandoff] = useState(false);
  const handleOpen = useCallback((opts) => {
    if (opts?.handoff) setPhotoHandoff(true);
    setSiteReady(true);
  }, []);
  const handleDone = useCallback(() => {
    setShowIntro(false);
  }, []);
  const reopen = useCallback(() => setShowIntro(true), []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>

      {showIntro && <InvitationIntro onOpen={handleOpen} onDone={handleDone} />}

      <Navbar visible={siteReady && !showIntro} onReopen={reopen} />

      {/* keyed by language: the scroll animations split and rewrite headings, so each language needs fresh ones */}
      <main key={lang} id="main" aria-hidden={showIntro || undefined}>
        <HeroSection ready={siteReady} photoHandoff={photoHandoff} />
        <Countdown />
        <OurStory />
        <FamilySection />
        <CelebrationTimeline />
        <PhotoGallery />
        <VenueSection />
        <FamilyPortrait id="mameru" data={mameru} tone="blush" />
        <FamilyPortrait id="our-family" data={groomFamily} tone="ivory" />
        <FinalInvitation />
      </main>

      <Footer onReopen={reopen} />
      <MusicPlayer visible={siteReady && !showIntro} />
    </>
  );
}
