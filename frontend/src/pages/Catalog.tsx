import React, { FormEvent, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import Breadcrumbs, { Crumb } from '../components/Breadcrumbs';
import Pagination from '../components/Pagination';
import ProductCard from '../components/ProductCard';
import { useAppData, useFetch } from '../hooks';
import { useT } from '../i18n';
import NotFound from './NotFound';

const PAGE_SIZE = 24;

/**
 * /catalog          — all products from every section
 * /catalog/:slug    — one section (sub-category chips + filter)
 * /search?q=        — search results
 * Filters on the left, grid on the right.
 */
export default function Catalog() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const { sections } = useAppData();
  const { t, lang, countProducts } = useT();

  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || '';
  const minPrice = params.get('min') || '';
  const maxPrice = params.get('max') || '';
  const page = Math.max(parseInt(params.get('page') || '1') || 1, 1);
  const isSearch = !slug && q !== '';

  const section = slug ? sections.find((s) => s.slug === slug) : undefined;

  const { data, loading, error } = useFetch(
    () =>
      api.products({
        lang,
        section: slug,
        search: q,
        category,
        sort,
        minPrice,
        maxPrice,
        skip: (page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
    [lang, slug, q, category, sort, minPrice, maxPrice, page],
  );

  const [priceFrom, setPriceFrom] = useState(minPrice);
  const [priceTo, setPriceTo] = useState(maxPrice);
  useEffect(() => {
    setPriceFrom(minPrice);
    setPriceTo(maxPrice);
  }, [minPrice, maxPrice]);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!('page' in changes)) next.delete('page');
    setParams(next);
    window.scrollTo({ top: 0 });
  };

  const applyPrice = (e: FormEvent) => {
    e.preventDefault();
    update({ min: priceFrom, max: priceTo });
  };

  if (slug && sections.length && !section) return <NotFound />;

  const activeSub = section?.subcategories.find((c) => String(c.id) === category);
  const title = activeSub ? activeSub.name : section ? section.name : isSearch ? t('searchResults', { q }) : t('allProducts');
  const pages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;
  const totalAll = sections.reduce((n, s) => n + s.productCount, 0);

  const crumbs: Crumb[] = [{ label: t('catalog'), to: section || isSearch ? '/catalog' : undefined }];
  if (section) crumbs.push({ label: section.name, to: activeSub ? `/catalog/${section.slug}` : undefined });
  if (activeSub) crumbs.push({ label: activeSub.name });
  if (isSearch) crumbs.push({ label: t('search') });

  return (
    <div className="container">
      <Breadcrumbs items={crumbs} />
      <h1 className="page-title">
        {title}
        {data && <span className="page-title__count">{countProducts(data.total)}</span>}
      </h1>

      {/* Sub-categories of the section, or every section on the "all products" page */}
      {section && section.subcategories.length > 1 && (
        <div className="chips">
          <button className={!category ? 'chip is-active' : 'chip'} onClick={() => update({ category: '' })}>
            {t('all')}
          </button>
          {section.subcategories.map((c) => (
            <button
              key={c.id}
              className={String(c.id) === category ? 'chip is-active' : 'chip'}
              onClick={() => update({ category: String(c.id) })}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
      {!section && !isSearch && (
        <div className="chips">
          {sections.map((s) => (
            <Link key={s.id} className="chip" to={`/catalog/${s.slug}`}>
              {s.icon} {s.name}
            </Link>
          ))}
        </div>
      )}

      <div className="catalog">
        <aside className="filters">
          {section && section.subcategories.length > 0 && (
            <div className="filter filter--list">
              <h4>{t('category')}</h4>
              <label className="filter__option">
                <input type="radio" checked={!category} onChange={() => update({ category: '' })} />
                {t('all')} <span className="muted">{section.productCount}</span>
              </label>
              {section.subcategories.map((c) => (
                <label key={c.id} className="filter__option">
                  <input
                    type="radio"
                    checked={String(c.id) === category}
                    onChange={() => update({ category: String(c.id) })}
                  />
                  {c.name} <span className="muted">{c.productCount}</span>
                </label>
              ))}
            </div>
          )}

          {/* Every section is always reachable from the filter column */}
          <div className="filter filter--list">
            <h4>{t('sections')}</h4>
            <Link className={`filter__link ${!slug && !isSearch ? 'is-active' : ''}`} to="/catalog">
              🛍️ {t('allProducts')} <span className="muted">{totalAll}</span>
            </Link>
            {sections.map((s) => (
              <Link key={s.id} className={`filter__link ${s.slug === slug ? 'is-active' : ''}`} to={`/catalog/${s.slug}`}>
                {s.icon} {s.name} <span className="muted">{s.productCount}</span>
              </Link>
            ))}
          </div>

          <form className="filter" onSubmit={applyPrice}>
            <h4>{t('price')}, kr</h4>
            <div className="price-filter">
              <input
                type="number"
                min={0}
                placeholder={data ? String(Math.floor(data.priceRange.min)) : t('from')}
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
              />
              <span>—</span>
              <input
                type="number"
                min={0}
                placeholder={data ? String(Math.ceil(data.priceRange.max)) : t('to')}
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
              />
              <button className="btn btn--small" type="submit">
                OK
              </button>
            </div>
            {(minPrice || maxPrice) && (
              <button type="button" className="link-btn" onClick={() => update({ min: '', max: '' })}>
                {t('resetPrice')}
              </button>
            )}
          </form>
        </aside>

        <div className="catalog__main">
          <div className="toolbar">
            <select value={sort} onChange={(e) => update({ sort: e.target.value })}>
              <option value="">{t('sortDefault')}</option>
              <option value="price_asc">{t('sortPriceAsc')}</option>
              <option value="price_desc">{t('sortPriceDesc')}</option>
              <option value="name">{t('sortName')}</option>
            </select>
          </div>

          {error && <div className="message message--error">{error}</div>}
          {loading && !data && <div className="loading">{t('loading')}</div>}
          {data && data.items.length === 0 && (
            <div className="message">
              <h3>{t('nothingFound')}</h3>
            </div>
          )}
          {data && (
            <div className={`grid grid--4 ${loading ? 'is-loading' : ''}`}>
              {data.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          <Pagination page={page} pages={pages} onChange={(p) => update({ page: String(p) })} />
        </div>
      </div>
    </div>
  );
}
