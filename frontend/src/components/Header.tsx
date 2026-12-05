import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>EuroMix</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Головна</Link>
          <Link to="/category/1">Категорії</Link>
          <Link to="/">Контакти</Link>
        </nav>
        <div className="cart-icon">🛒</div>
      </div>
    </header>
  );
}
