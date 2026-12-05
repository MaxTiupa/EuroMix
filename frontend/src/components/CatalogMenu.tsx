import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../hooks';
import { useT } from '../i18n';

/** Rozetka-style mega menu: sections on the left, sub-categories of the hovered section on the right. */
export default function CatalogMenu({ onClose }: { onClose: () => void }) {
  const sections = useAppData((s) => s.sections);
  const [activeId, setActiveId] = useState<number | null>(null);
  const active = sections.find((s) => s.id === activeId);
  const { t, countProducts } = useT();
  const total = sections.reduce((n, s) => n + s.productCount, 0);

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="container catalog-menu-wrap">
        <div className="catalog-menu">
          <ul className="catalog-menu__list">
            <li onMouseEnter={() => setActiveId(null)}>
              <Link to="/catalog" className={`catalog-menu__all ${activeId === null ? 'is-active' : ''}`}>
                <span className="cat-icon">🛍️</span>
                {t('allProducts')}
                <span className="chevron">›</span>
              </Link>
            </li>
            {sections.map((s) => (
              <li key={s.id} onMouseEnter={() => setActiveId(s.id)}>
                <Link to={`/catalog/${s.slug}`} className={s.id === activeId ? 'is-active' : ''}>
                  <span className="cat-icon">{s.icon}</span>
                  {s.name}
                  <span className="chevron">›</span>
                </Link>
              </li>
            ))}
          </ul>
          {active && (
            <div className="catalog-menu__panel">
              <Link to={`/catalog/${active.slug}`} className="catalog-menu__title">
                {active.name} <span className="muted">({countProducts(active.productCount)})</span>
              </Link>
              <div className="catalog-menu__subs">
                {active.subcategories.map((c) => (
                  <Link key={c.id} to={`/catalog/${active.slug}?category=${c.id}`}>
                    {c.name} <span className="muted">{c.productCount}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {!active && (
            <div className="catalog-menu__panel">
              <Link to="/catalog" className="catalog-menu__title">
                {t('allProducts')} <span className="muted">({countProducts(total)})</span>
              </Link>
              <div className="catalog-menu__subs">
                {sections.map((s) => (
                  <Link key={s.id} to={`/catalog/${s.slug}`}>
                    {s.icon} {s.name} <span className="muted">{s.productCount}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
