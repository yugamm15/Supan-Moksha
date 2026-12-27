import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { content } from './content';
import { leavePlace } from './readingPlace';

const KEY = 'invitation-language';
const LanguageContext = createContext(null);

/** ?lang=gu in the link wins, then the guest's last choice, then English. */
function initialLanguage() {
  const fromLink = new URLSearchParams(window.location.search).get('lang');
  if (content[fromLink]) return fromLink;
  try {
    const saved = localStorage.getItem(KEY);
    if (content[saved]) return saved;
  } catch {
    // storage is blocked (private browsing): fall through to English
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);

  // `lang` on <html> selects the Gujarati typography, so it must be set before anything is measured
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.title = content[lang].t.pageTitle;
  }, [lang]);

  const setLang = useCallback((next) => {
    leavePlace();
    document.documentElement.lang = next;
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // not remembered, but the switch still works
    }
    // keep the address in step, so a refreshed or shared link opens in the language being read
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    window.history.replaceState(window.history.state, '', url);
  }, []);

  const value = useMemo(() => ({ ...content[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Everything from weddingData.js in the guest's language, plus `t` (labels), `lang` and `setLang`. */
export const useContent = () => useContext(LanguageContext);
