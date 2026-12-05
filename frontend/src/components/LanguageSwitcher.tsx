import React, { useEffect, useRef, useState } from 'react';
import { LANGUAGES, useLang, useLangStore, useT } from '../i18n';
import Flag from './Flag';

export default function LanguageSwitcher() {
  const lang = useLang();
  const setLang = useLangStore((s) => s.setLang);
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div className="lang-switch" ref={ref}>
      <button className="header__action" onClick={() => setOpen((v) => !v)} title={t('language')}>
        <span className="header__action-icon">
          <Flag lang={lang} size={26} />
        </span>
        <span className="header__action-label">{lang.toUpperCase()}</span>
      </button>
      {open && (
        <ul className="lang-switch__menu">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                className={l.code === lang ? 'is-active' : ''}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
              >
                <Flag lang={l.code} size={24} />
                {l.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
