import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../hooks';
import { useT } from '../i18n';

export default function Footer() {
  const { store, sections } = useAppData();
  const { t } = useT();
  const hours = store?.workHours[0];
  const sameEveryDay = store?.workHours.every((h) => h.open && h.from === hours?.from && h.till === hours?.till);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3>{store?.name || 'EuroMix'}</h3>
          <p>{t('storeTagline')}.</p>
          {store && (
            <p>
              {sameEveryDay ? `${t('everyDay')}: ${hours?.from} – ${hours?.till}` : <Link to="/contacts">{t('workHours')}</Link>}
            </p>
          )}
        </div>
        <div>
          <h3>{t('catalog')}</h3>
          <ul className="footer__links">
            {sections.map((s) => (
              <li key={s.id}>
                <Link to={`/catalog/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t('contacts')}</h3>
          {store && (
            <>
              <p>
                <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
              </p>
              <p>{store.address}</p>
            </>
          )}
          <p>
            <Link to="/contacts">{t('howToFind')} →</Link>
          </p>
        </div>
        <div>
          <h3>{t('socials')}</h3>
          <div className="socials">
            {store?.socials.facebook && (
              <a href={store.socials.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            )}
            {store?.socials.instagram && (
              <a href={store.socials.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="footer__bottom">© {new Date().getFullYear()} EuroMix Bazar. {t('rights')}</div>
    </footer>
  );
}
