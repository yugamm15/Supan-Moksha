import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, Music2, X, ExternalLink } from 'lucide-react';
import { asset } from '../../data/weddingData';
import { useContent } from '../../i18n/LanguageContext';

/** Plays the song through Spotify when `music.spotifyId` is set, otherwise the audio file. */
export default function MusicPlayer({ visible }) {
  const { music } = useContent();
  return music.spotifyId ? <SpotifyPlayer visible={visible} /> : <AudioPlayer visible={visible} />;
}

/** Load Spotify's official embed API once, on demand. */
let spotifyApi = null;
function loadSpotifyApi() {
  spotifyApi ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    script.onerror = () => {
      spotifyApi = null; // let the next tap try again
      script.remove();
      reject(new Error('Spotify could not be loaded'));
    };
    document.body.appendChild(script);
  });
  return spotifyApi;
}

/**
 * The pill opens Spotify's compact player just above it; closing it stops the song.
 * Nothing is requested from Spotify until the visitor taps.
 */
function SpotifyPlayer({ visible }) {
  const { music, t } = useContent();
  const panel = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    if (!visible) {
      setOpen(false); // e.g. the invitation intro was reopened
      return undefined;
    }
    const timer = setTimeout(() => setHint(false), 9000);
    return () => clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    let controller = null;
    const host = panel.current;
    // Spotify swaps this element for its iframe, so it is kept out of React's hands
    const slot = document.createElement('div');
    host.appendChild(slot);

    loadSpotifyApi()
      .then((api) => {
        if (cancelled) return;
        api.createController(slot, { uri: `spotify:track:${music.spotifyId}`, width: '100%', height: 80 }, (c) => {
          if (cancelled) {
            c.destroy();
            return;
          }
          controller = c;
          c.addListener('ready', () => !cancelled && c.play());
          c.addListener('playback_update', (e) => !cancelled && setPlaying(!e.data.isPaused && !e.data.isBuffering));
        });
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
        setOpen(false);
      });

    return () => {
      cancelled = true;
      controller?.destroy();
      host.replaceChildren();
      setPlaying(false);
    };
  }, [open, music.spotifyId]);

  const toggle = () => {
    setHint(false);
    setError(false);
    setOpen(!open);
  };

  return (
    <div className={`player ${visible ? 'is-visible' : ''} ${playing ? 'is-playing' : ''}`} role="region" aria-label={t.musicRegion}>
      {open && (
        <div className="player__panel">
          <div className="player__embed" ref={panel} />
          {music.fullSongUrl && (
            <a className="player__full" href={music.fullSongUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              {t.fullSong} <ExternalLink size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      <button type="button" className="player__main" onClick={toggle} aria-expanded={open} aria-label={open ? t.stopMusic : `${t.playMusic}: ${music.title}`}>
        <span className="player__disc" aria-hidden="true">
          <Music2 size={14} strokeWidth={1.6} />
        </span>
        <span className="player__icon" aria-hidden="true">
          {open ? <X size={16} strokeWidth={1.6} /> : <Play size={16} strokeWidth={1.6} />}
        </span>
      </button>

      <div className="player__info">
        <span className="player__title">{error ? t.musicError : music.title}</span>
        <span className="player__artist">{error ? t.tryAgain : music.artist}</span>
      </div>

      <span className={`player__bars ${playing ? 'is-active' : ''}`} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      {hint && visible && !open && (
        <span className="player__hint" aria-hidden="true">
          {t.musicHint}
        </span>
      )}
    </div>
  );
}

/**
 * Persistent, elegant music player.
 * Never autoplays: playback only ever starts from the visitor's own click.
 * The audio file isn't even downloaded until they press play (preload="none").
 */
function AudioPlayer({ visible }) {
  const { music, t } = useContent();
  const audio = useRef(null);
  const fade = useRef(0);
  const mixer = useRef(null); // { ctx, gain } once the visitor has pressed play
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    if (!visible) return undefined;
    const t = setTimeout(() => setHint(false), 9000);
    return () => clearTimeout(t);
  }, [visible]);

  useEffect(() => () => cancelAnimationFrame(fade.current), []);

  // iPhones and iPads ignore <audio>.volume, so loudness is set on a Web Audio gain
  // node instead. Must first be called from a tap, or the browser keeps it silent.
  const openMixer = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!mixer.current && AC) {
      const ctx = new AC();
      const gain = ctx.createGain();
      gain.gain.value = 0;
      ctx.createMediaElementSource(audio.current).connect(gain).connect(ctx.destination);
      audio.current.volume = 1;
      mixer.current = { ctx, gain };
    }
    return mixer.current?.ctx.resume();
  };
  const getLevel = () => (mixer.current ? mixer.current.gain.gain.value : audio.current.volume);
  const setLevel = (v) => {
    if (mixer.current) mixer.current.gain.gain.value = v;
    else audio.current.volume = v;
  };

  const rampTo = (target, done) => {
    cancelAnimationFrame(fade.current);
    const start = getLevel();
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 900);
      setLevel(start + (target - start) * p);
      if (p < 1) fade.current = requestAnimationFrame(step);
      else done?.();
    };
    fade.current = requestAnimationFrame(step);
  };

  // Editing `volume` in weddingData.js is heard straight away, even mid-song
  const level = Math.min(1, Math.max(0, music.volume ?? 0.6));
  useEffect(() => {
    if (playing) rampTo(level);
  }, [level]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phones suspend the mixer when the guest switches apps; wake it on return
  useEffect(() => {
    const wake = () => {
      if (!document.hidden && playing) mixer.current?.ctx.resume().catch(() => {});
    };
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, [playing]);

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    setHint(false);
    if (playing) {
      rampTo(0, () => a.pause());
      setPlaying(false);
      return;
    }
    try {
      // Safari can take seconds to confirm the mixer is awake, so don't hold the player up for it
      openMixer()?.catch(() => {});
      setLevel(0);
      await a.play();
      setPlaying(true);
      setError(false);
      rampTo(level);
    } catch {
      setError(true);
    }
  };

  const toggleMute = () => {
    if (!audio.current) return;
    audio.current.muted = !muted;
    setMuted(!muted);
  };

  if (!music.src) return null;

  return (
    <div className={`player ${visible ? 'is-visible' : ''} ${playing ? 'is-playing' : ''}`} role="region" aria-label={t.musicRegion}>
      <audio ref={audio} src={asset(music.src)} loop preload="none" onError={() => setError(true)} onEnded={() => setPlaying(false)} />

      <button type="button" className="player__main" onClick={toggle} aria-pressed={playing} aria-label={playing ? t.pauseMusic : t.playMusic}>
        <span className="player__disc" aria-hidden="true">
          <Music2 size={14} strokeWidth={1.6} />
        </span>
        <span className="player__icon" aria-hidden="true">
          {playing ? <Pause size={16} strokeWidth={1.6} /> : <Play size={16} strokeWidth={1.6} />}
        </span>
      </button>

      <div className="player__info">
        <span className="player__title">{error ? t.musicError : music.title}</span>
        <span className="player__artist">{error ? t.tryAgain : music.artist}</span>
      </div>

      <span className={`player__bars ${playing && !muted ? 'is-active' : ''}`} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <button type="button" className="player__mute" onClick={toggleMute} aria-pressed={muted} aria-label={muted ? t.unmute : t.mute} disabled={!playing}>
        {muted ? <VolumeX size={16} strokeWidth={1.6} /> : <Volume2 size={16} strokeWidth={1.6} />}
      </button>

      {hint && visible && !playing && (
        <span className="player__hint" aria-hidden="true">
          {t.musicHint}
        </span>
      )}
    </div>
  );
}
