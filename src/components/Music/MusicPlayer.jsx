import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, Music2 } from 'lucide-react';
import { music, asset } from '../../data/weddingData';

/**
 * Persistent, elegant music player.
 * Never autoplays: playback only ever starts from the visitor's own click.
 * The audio file isn't even downloaded until they press play (preload="none").
 */
export default function MusicPlayer({ visible }) {
  const audio = useRef(null);
  const fade = useRef(0);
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

  const rampTo = (target, done) => {
    const a = audio.current;
    cancelAnimationFrame(fade.current);
    const start = a.volume;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 900);
      a.volume = start + (target - start) * p;
      if (p < 1) fade.current = requestAnimationFrame(step);
      else done?.();
    };
    fade.current = requestAnimationFrame(step);
  };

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
      a.volume = 0;
      await a.play();
      setPlaying(true);
      setError(false);
      rampTo(music.volume ?? 0.6);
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
    <div className={`player ${visible ? 'is-visible' : ''} ${playing ? 'is-playing' : ''}`} role="region" aria-label="Background music">
      <audio ref={audio} src={asset(music.src)} loop preload="none" onError={() => setError(true)} onEnded={() => setPlaying(false)} />

      <button type="button" className="player__main" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Pause music' : 'Play music'}>
        <span className="player__disc" aria-hidden="true">
          <Music2 size={14} strokeWidth={1.6} />
        </span>
        <span className="player__icon" aria-hidden="true">
          {playing ? <Pause size={16} strokeWidth={1.6} /> : <Play size={16} strokeWidth={1.6} />}
        </span>
      </button>

      <div className="player__info">
        <span className="player__title">{error ? 'Music unavailable' : music.title}</span>
        <span className="player__artist">{error ? 'Please try again' : music.artist}</span>
      </div>

      <span className={`player__bars ${playing && !muted ? 'is-active' : ''}`} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <button type="button" className="player__mute" onClick={toggleMute} aria-pressed={muted} aria-label={muted ? 'Unmute music' : 'Mute music'} disabled={!playing}>
        {muted ? <VolumeX size={16} strokeWidth={1.6} /> : <Volume2 size={16} strokeWidth={1.6} />}
      </button>

      {hint && visible && !playing && (
        <span className="player__hint" aria-hidden="true">
          Tap to play our song
        </span>
      )}
    </div>
  );
}
