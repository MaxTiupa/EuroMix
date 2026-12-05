import React, { FormEvent, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { cartTotals, useAppData, useCart } from '../hooks';
import { useT } from '../i18n';
import CatalogMenu from './CatalogMenu';
import Icon from './Icon';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const store = useAppData((s) => s.store);
  const items = useCart((s) => s.items);
  const setCartOpen = useCart((s) => s.setOpen);
  const { count } = cartTotals(items);
  const { t } = useT();
  const hours = store?.workHours[0];

  // Close the catalog whenever the route changes.
  useEffect(() => {
    setCatalogOpen(false);
  }, [location.pathname, location.search]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="header">
      {store && (
        <div className="topbar">
          <div className="container topbar__inner">
            <span>
              <Icon name="pin" size={14} /> {store.address}
            </span>
            {hours && (
              <span>
                <Icon name="clock" size={14} /> {t('everyDay')} {hours.from} – {hours.till}
              </span>
            )}
            <a href={`tel:${store.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" size={14} /> {store.phone}
            </a>
          </div>
        </div>
      )}
      <div className="container header__inner">
        <Link to="/" className="logo">
          {store?.images.logo && <img src={store.images.logo} alt="" className="logo__img" />}
          <span className="logo__text">
            Euro<b>Mix</b>
          </span>
        </Link>

        <button className={`catalog-btn ${catalogOpen ? 'is-active' : ''}`} onClick={() => setCatalogOpen((v) => !v)}>
          <Icon name={catalogOpen ? 'close' : 'menu'} size={20} />
          <span className="catalog-btn__label">{t('catalog')}</span>
        </button>

        <form className="search" onSubmit={onSearch}>
          <span className="search__icon">
            <Icon name="search" size={18} />
          </span>
          <input
            className="search__input"
            placeholder={t('searchPlaceholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="search__btn" type="submit">
            {t('find')}
          </button>
        </form>

        <nav className="header__actions">
          <LanguageSwitcher />
          <Link to="/contacts" className="header__action header__action--contacts" title={t('contacts')}>
            <span className="header__action-icon">
              <Icon name="pin" size={22} />
            </span>
            <span className="header__action-label">{t('contacts')}</span>
          </Link>
          <button className="header__action" onClick={() => setCartOpen(true)} title={t('cart')}>
            <span className="header__action-icon">
              <Icon name="bag" size={22} />
            </span>
            {count > 0 && <span className="badge">{count}</span>}
            <span className="header__action-label">{t('cart')}</span>
          </button>
        </nav>
      </div>

      {catalogOpen && <CatalogMenu onClose={() => setCatalogOpen(false)} />}
    </header>
  );
}
