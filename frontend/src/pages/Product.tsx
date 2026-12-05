import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { useAppData, useCart, useFetch } from '../hooks';
import { useT } from '../i18n';
import Icon from '../components/Icon';
import NotFound from './NotFound';

const TABS = ['tabAbout', 'tabSpecs', 'tabDelivery'] as const;

export default function Product() {
  const { id = '' } = useParams();
  const { t, lang, price, paymentMethod } = useT();
  const { data: product, loading, error } = useFetch(() => api.product(id, lang), [id, lang]);
  const store = useAppData((s) => s.store);
  const add = useCart((s) => s.add);
  const inCart = useCart((s) => s.items.some((i) => i.product.id === Number(id)));
  const sections = useAppData((s) => s.sections);
  const [tab, setTab] = useState<(typeof TABS)[number]>('tabAbout');

  if (error) return <NotFound />;
  if (!product) return <div className="container loading">{loading ? t('loading') : ''}</div>;

  const section = sections.find((s) => s.id === product.sectionId);

  return (
    <div className="container">
      <Breadcrumbs
        items={[
          { label: t('catalog'), to: '/catalog' },
          ...(section ? [{ label: section.name, to: `/catalog/${section.slug}` }] : []),
          ...(section && product.category
            ? [{ label: product.category.name, to: `/catalog/${section.slug}?category=${product.category.id}` }]
            : []),
        ]}
      />
      <h1 className="product__title">{product.name}</h1>

      <div className="tabs">
        {TABS.map((key) => (
          <button key={key} className={key === tab ? 'tab is-active' : 'tab'} onClick={() => setTab(key)}>
            {t(key)}
          </button>
        ))}
      </div>

      <div className="product">
        <div className="product__gallery">
          {product.image ? <img src={product.image} alt={product.name} /> : <span className="card__noimage">
              <Icon name="bag" size={96} stroke={1} />
            </span>}
        </div>

        <div className="product__info">
          <div className="buy-box">
            <div className={product.available ? 'status status--ok' : 'status'}>
              {product.available ? t('inStock') : t('outOfStock')}
            </div>
            <div className="buy-box__row">
              <div className="buy-box__price">{price(product.price)}</div>
              <button className={`btn btn--primary btn--buy ${inCart ? 'is-in-cart' : ''}`} onClick={() => add(product)}>
                <Icon name={inCart ? 'check' : 'bag'} size={20} /> {inCart ? t('inCart') : t('buy')}
              </button>
            </div>
          </div>

          {tab === 'tabAbout' && (
            <div className="info-block">
              <h3>{t('description')}</h3>
              <p>{product.description || t('noDescription')}</p>
            </div>
          )}

          {tab === 'tabSpecs' && (
            <table className="specs">
              <tbody>
                <tr>
                  <td>{t('name')}</td>
                  <td>{product.name}</td>
                </tr>
                {section && (
                  <tr>
                    <td>{t('section')}</td>
                    <td>
                      <Link to={`/catalog/${section.slug}`}>{section.name}</Link>
                    </td>
                  </tr>
                )}
                {product.category && (
                  <tr>
                    <td>{t('category')}</td>
                    <td>{product.category.name}</td>
                  </tr>
                )}
                {product.weight && (
                  <tr>
                    <td>{t('weight')}</td>
                    <td>{product.weight}</td>
                  </tr>
                )}
                <tr>
                  <td>{t('sku')}</td>
                  <td>{product.id}</td>
                </tr>
              </tbody>
            </table>
          )}

          {(tab === 'tabDelivery' || tab === 'tabAbout') && store && (
            <div className="info-block">
              <h3>{t('deliveryTitle')}</h3>
              <p>
                <Icon name="pin" size={18} /> {t('pickup')}: {store.address}</p>
              <p>
                <Icon name="phone" size={18} /> {t('orderPhone')}: <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
              </p>
              <p>
                <Icon name="clock" size={18} /> {t('everyDay')} {store.workHours[0]?.from} – {store.workHours[0]?.till}</p>
              <p>
                <Icon name="card" size={18} /> {t('payment')}: {store.paymentMethods.map(paymentMethod).join(', ')}
              </p>
            </div>
          )}
        </div>
      </div>

      {product.related.length > 0 && (
        <section className="shelf">
          <div className="shelf__head">
            <h2>{t('related')}</h2>
          </div>
          <div className="grid grid--5">
            {product.related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
