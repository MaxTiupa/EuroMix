import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Про нас</h3>
          <p>EuroMix - найбільший магазин якісних товарів</p>
        </div>
        <div className="footer-section">
          <h3>Контакти</h3>
          <p>Email: info@euromix.ua</p>
          <p>Телефон: +380 (44) 123-45-67</p>
        </div>
        <div className="footer-section">
          <h3>Соціальні мережі</h3>
          <p>Facebook | Instagram | YouTube</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 EuroMix. Всі права захищені.</p>
      </div>
    </footer>
  );
}
