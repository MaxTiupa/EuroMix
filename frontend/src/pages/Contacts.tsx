import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAppData } from '../hooks';
import { useT } from '../i18n';

const WEEK_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Contacts() {
  const store = useAppData((s) => s.store);
  const { t, day, paymentMethod } = useT();
  if (!store) return <div className="container loading">{t('loading')}</div>;

  const hours = [...store.workHours].sort((a, b) => WEEK_ORDER.indexOf(a.day) - WEEK_ORDER.indexOf(b.day));
  const c = store.coordinates;

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: t('contacts') }]} />
      <h1 className="page-title">{t('contacts')}</h1>

      <div className="contacts">
        <div className="contacts__card">
          <h3>{store.name}</h3>
          <p className="muted">{t('storeTagline')}</p>
          <dl>
            <dt>{t('address')}</dt>
            <dd>{store.address}</dd>
            <dt>{t('phone')}</dt>
            <dd>
              <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
            </dd>
            {store.email && (
              <>
                <dt>{t('email')}</dt>
                <dd>
                  <a href={`mailto:${store.email}`}>{store.email}</a>
                </dd>
              </>
            )}
            <dt>{t('payment')}</dt>
            <dd>{store.paymentMethods.map(paymentMethod).join(', ')}</dd>
            <dt>{t('socials')}</dt>
            <dd className="socials">
              {store.socials.facebook && (
                <a href={store.socials.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              )}
              {store.socials.instagram && (
                <a href={store.socials.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
            </dd>
          </dl>

          <h3>{t('workHours')}</h3>
          <table className="specs">
            <tbody>
              {hours.map((h) => (
                <tr key={h.day}>
                  <td>{day(h.day)}</td>
                  <td>{h.open ? `${h.from} – ${h.till}` : t('dayOff')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {c && (
          <iframe
            className="contacts__map"
            title={t('map')}
            loading="lazy"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${c.lng - 0.01}%2C${c.lat - 0.005}%2C${c.lng + 0.01}%2C${c.lat + 0.005}&layer=mapnik&marker=${c.lat}%2C${c.lng}`}
          />
        )}
      </div>
    </div>
  );
}
