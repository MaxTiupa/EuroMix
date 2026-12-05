import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../hooks';
import { useT } from '../i18n';

/** Left catalog column on the home page (like Rozetka's main page). */
export default function Sidebar() {
  const { sections, store } = useAppData();
  const { t } = useT();

  return (
    <aside className="sidebar">
      <ul className="sidebar__list">
        <li>
          <Link to="/catalog">
            <span className="cat-icon">🛍️</span>
            {t('allProducts')}
            <span className="chevron">›</span>
          </Link>
        </li>
        {sections.map((s) => (
          <li key={s.id}>
            <Link to={`/catalog/${s.slug}`}>
              <span className="cat-icon">{s.icon}</span>
              {s.name}
              <span className="chevron">›</span>
            </Link>
          </li>
        ))}
      </ul>
      {store && (
        <div className="sidebar__info">
          <h4>📍 {t('ourStore')}</h4>
          <p>{store.address}</p>
          <p>
            <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
          </p>
          <p className="muted">
            {t('everyDay')} {store.workHours[0]?.from} – {store.workHours[0]?.till}
          </p>
        </div>
      )}
    </aside>
  );
}
