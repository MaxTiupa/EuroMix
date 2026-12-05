import React from 'react';
import { Link } from 'react-router-dom';
import { api, Section } from '../api';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { useAppData, useFetch } from '../hooks';
import { useT } from '../i18n';

/** One horizontal "shelf" of products from a section, like Rozetka's home page blocks. */
function SectionShelf({ section }: { section: Section }) {
  const { t, lang } = useT();
  const { data } = useFetch(() => api.products({ lang, section: section.slug, take: 5 }), [section.slug, lang]);
  if (!data?.items.length) return null;
  return (
    <section className="shelf">
      <div className="shelf__head">
        <h2>
          {section.icon} {section.name}
        </h2>
        <Link to={`/catalog/${section.slug}`}>{t('viewAll')} ({section.productCount}) →</Link>
      </div>
      <div className="grid grid--5">
        {data.items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { sections, store } = useAppData();
  const { t } = useT();
  const shelves = [...sections].sort((a, b) => b.productCount - a.productCount).slice(0, 5);

  return (
    <div className="container home">
      <Sidebar />
      <div className="home__main">
        <div className="banner" style={store?.images.banner ? { backgroundImage: `url(${store.images.banner})` } : undefined}>
          <div className="banner__content">
            <h1>{store?.name || 'EuroMix Bazar'}</h1>
            <p>{t('storeTagline')}</p>
            <Link to="/catalog" className="btn btn--primary">
              {t('shopNow')}
            </Link>
          </div>
        </div>

        <section className="tiles">
          {sections.map((s) => (
            <Link key={s.id} to={`/catalog/${s.slug}`} className="tile">
              <div className="tile__img">{s.image ? <img src={s.image} alt="" loading="lazy" /> : s.icon}</div>
              <span>{s.name}</span>
            </Link>
          ))}
        </section>

        {shelves.map((s) => (
          <SectionShelf key={s.id} section={s} />
        ))}
      </div>
    </div>
  );
}
