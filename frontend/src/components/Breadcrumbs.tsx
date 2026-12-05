import React from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../i18n';
import Icon from './Icon';

export interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useT();
  return (
    <nav className="breadcrumbs">
      <Link to="/" title={t('home')} className="breadcrumbs__home">
        <Icon name="home" size={16} />
      </Link>
      {items.map((c, i) => (
        <React.Fragment key={i}>
          <span className="breadcrumbs__sep">›</span>
          {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
