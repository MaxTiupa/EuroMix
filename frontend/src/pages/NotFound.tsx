import React from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../i18n';

export default function NotFound() {
  const { t } = useT();
  return (
    <div className="container message">
      <h1>404</h1>
      <h3>{t('notFound')}</h3>
      <Link to="/" className="btn btn--primary">
        {t('toHome')}
      </Link>
    </div>
  );
}
