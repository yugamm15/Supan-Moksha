import { useRef, useState } from 'react';
import { useContent } from '../../i18n/LanguageContext';

const LANGUAGES = [
  { id: 'gu', label: 'ગુજરાતી' },
  { id: 'en', label: 'English' },
];

/** ગુજરાતી | English. Each language is always written in its own script. */
export default function LanguageSwitch({ className = '', onBeforeChange }) {
  const { lang, setLang } = useContent();
  const busy = useRef(false);
  const [pending, setPending] = useState(null);

  // Rebuilding the page can take a slow phone a second or two. Show the tap at once, let that
  // paint, then switch; and ignore repeat taps, which would switch straight back again.
  const choose = (id) => {
    if (id === lang || busy.current || onBeforeChange?.() === false) return;
    busy.current = true;
    setPending(id);
    requestAnimationFrame(() =>
      setTimeout(() => {
        if (onBeforeChange?.() !== false) setLang(id);
        setPending(null);
        requestAnimationFrame(() => setTimeout(() => (busy.current = false), 400));
      }, 30)
    );
  };
  return (
    <div className={`lang-switch ${className}`} role="group" aria-busy={pending !== null} aria-label="ભાષા / Language">
      {LANGUAGES.map((l) => (
        <button key={l.id} type="button" lang={l.id} className={`lang-switch__option ${pending === l.id ? 'is-pending' : ''}`} aria-pressed={lang === l.id} onClick={() => choose(l.id)}>
          {l.label}
        </button>
      ))}
    </div>
  );
}
