import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import Header from './components/Header';
import LanguageModal from './components/LanguageModal';
import { useAppData, useCart } from './hooks';
import { useLang, useLangStore } from './i18n';
import Catalog from './pages/Catalog';
import Contacts from './pages/Contacts';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Product from './pages/Product';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { load, error } = useAppData();
  const lang = useLang();
  const chosen = useLangStore((s) => s.lang);
  const relocalizeCart = useCart((s) => s.relocalize);
  useEffect(() => {
    load(lang);
    document.documentElement.lang = lang;
  }, [load, lang]);
  // Cart keeps product snapshots — refresh their names when the language changes.
  useEffect(() => {
    if (chosen) relocalizeCart(chosen);
  }, [chosen, relocalizeCart]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main className="main">
        {error && <div className="container message message--error">{error}</div>}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:slug" element={<Catalog />} />
          <Route path="/search" element={<Catalog />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartModal />
      <LanguageModal />
    </BrowserRouter>
  );
}
