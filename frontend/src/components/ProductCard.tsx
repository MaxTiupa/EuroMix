import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../api';
import { useCart } from '../hooks';
import { useT } from '../i18n';
import Icon from './Icon';

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const inCart = useCart((s) => s.items.some((i) => i.product.id === product.id));
  const { t, price } = useT();

  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card__image">
        {product.image ? (
          <img src={product.thumbnail || product.image} alt={product.name} loading="lazy" />
        ) : (
          <span className="card__noimage">
            <Icon name="bag" size={56} stroke={1} />
          </span>
        )}
      </Link>
      <Link to={`/product/${product.id}`} className="card__title" title={product.name}>
        {product.name}
      </Link>
      <div className="card__bottom">
        <div className="card__price">{price(product.price)}</div>
        <button
          className={`cart-btn ${inCart ? 'is-in-cart' : ''}`}
          onClick={() => add(product)}
          title={inCart ? t('addMore') : t('buy')}
          aria-label={t('addToCart')}
        >
          <Icon name={inCart ? 'check' : 'bag'} size={20} />
        </button>
      </div>
      <div className="card__status">{product.available ? t('inStock') : t('outOfStock')}</div>
    </div>
  );
}
