import { useEffect, useState } from 'react';

function diff(targetMs) {
  const total = Math.max(0, targetMs - Date.now());
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
    done: total === 0,
  };
}

/**
 * Live countdown to an ISO date-time that includes its UTC offset
 * (e.g. '2027-01-26T00:00:00+05:30' for Asia/Kolkata), so the result is
 * correct in every visitor's timezone. Ticks once per second, aligned to the clock.
 */
export default function useCountdown(iso) {
  const targetMs = new Date(iso).getTime();
  const [state, setState] = useState(() => diff(targetMs));

  useEffect(() => {
    let timer;
    const step = () => {
      const next = diff(targetMs);
      setState(next);
      if (!next.done) timer = setTimeout(step, 1000 - (Date.now() % 1000) + 5);
    };
    step();
    const onVisible = () => document.visibilityState === 'visible' && setState(diff(targetMs));
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [targetMs]);

  return state;
}
