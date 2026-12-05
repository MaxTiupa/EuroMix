import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:3000/products?take=12');
        const data = await response.json();
        setProducts(data.items || []);
      } catch (error) {
        console.error('Помилка при завантаженні товарів:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="loading">Завантаження...</div>;
  }

  return (
    <div className="home">
      <section className="hero">
        <h2>Ласкаво просимо до EuroMix!</h2>
        <p>Найкраща вибір товарів за найкращими цінами</p>
      </section>

      <section className="products">
        <h2>Популярні товари</h2>
        <div className="products-grid">
          {products.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="product-card">
              {product.image && <img src={product.image} alt={product.name} />}
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
