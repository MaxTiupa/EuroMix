import React from 'react';
import { DICTS, LANGUAGES, useLangStore } from '../i18n';
import Flag from './Flag';

/** Shown on the first visit until the visitor picks a language. */
export default function LanguageModal() {
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  if (lang) return null;

  return (
    <div className="modal lang-modal">
      <div className="modal__dialog lang-modal__dialog" role="dialog" aria-modal="true">
        <div className="lang-modal__logo">
          Euro<b>Mix</b>
        </div>
        {/* Title in every language — the visitor hasn't chosen yet */}
        <div className="lang-modal__titles">
          {LANGUAGES.map((l) => (
            <span key={l.code}>{DICTS[l.code].chooseLanguage}</span>
          ))}
        </div>
        <div className="lang-modal__options">
          {LANGUAGES.map((l) => (
            <button key={l.code} className="lang-option" onClick={() => setLang(l.code)}>
              <Flag lang={l.code} size={72} />
              <span>{l.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
