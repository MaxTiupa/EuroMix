import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cartTotals, useAppData, useCart } from '../hooks';
import { useT } from '../i18n';
import Icon from './Icon';

export default function CartModal() {
  const { items, open, setOpen, setQty, remove, clear } = useCart();
  const store = useAppData((s) => s.store);
  const { count, sum } = cartTotals(items);
  const { t, price, countProducts } = useT();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="modal" onClick={() => setOpen(false)}>
      <div className="modal__dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{t('cart')}</h2>
          <button className="modal__close" onClick={() => setOpen(false)} aria-label={t('close')}>
            <Icon name="close" size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty__icon">
              <Icon name="bag" size={72} stroke={1} />
            </div>
            <h3>{t('cartEmpty')}</h3>
            <p>{t('cartEmptyHint')}</p>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="cart-item">
                  <Link to={`/product/${product.id}`} onClick={() => setOpen(false)} className="cart-item__img">
                    {product.thumbnail && <img src={product.thumbnail} alt="" />}
                  </Link>
                  <Link to={`/product/${product.id}`} onClick={() => setOpen(false)} className="cart-item__name">
                    {product.name}
                  </Link>
                  <button className="cart-item__remove" onClick={() => remove(product.id)} title={t('remove')}>
                    <Icon name="trash" size={18} />
                  </button>
                  <div className="qty">
                    <button onClick={() => setQty(product.id, qty - 1)}>−</button>
                    <input
                      value={qty}
                      onChange={(e) => setQty(product.id, Math.max(1, parseInt(e.target.value) || 1))}
                    />
                    <button onClick={() => setQty(product.id, qty + 1)}>+</button>
                  </div>
                  <div className="cart-item__sum">{price(product.price * qty)}</div>
                </li>
              ))}
            </ul>
            <div className="modal__footer">
              <button className="link-btn" onClick={clear}>
                {t('clearCart')}
              </button>
              <div className="cart-total">
                <span>
                  {countProducts(count)} · {t('total')}: <b>{price(sum)}</b>
                </span>
                {store?.phone ? (
                  <a className="btn btn--primary" href={`tel:${store.phone.replace(/\s/g, '')}`}>
                    {t('orderByPhone')}
                  </a>
                ) : null}
              </div>
            </div>
            {store && <p className="cart-note">{t('cartNote', { phone: store.phone, address: store.address })}</p>}
          </>
        )}
      </div>
    </div>
  );
}
