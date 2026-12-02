
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from './CartSlice.jsx';
import { products } from './data/products.js';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items || []);
  const [category, setCategory] = useState('All');

  const categories = [...new Set(products.map(p => p.category))];

  const cartQuantity = cartItems.reduce(
    (total, item) => total + (item.quantity || 1), 0
  );

  const addedToCart = product =>
    cartItems.some(item => item.id === product.id);

  const visibleCategories = category === 'All'
    ? categories
    : [category];

  return (
    <>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/cart">
          🛒 Cart ({cartQuantity})
        </Link>
      </nav>

      <main className="content-page">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR GREEN</p>
            <h1>Shop our plants</h1>
            <p className="muted">
              A plant for every corner, and every kind of plant parent.
            </p>
          </div>
        </div>

        <div className="filters" aria-label="Filter products">
          <button
            className={category === 'All' ? 'filter active' : 'filter'}
            onClick={() => setCategory('All')}
          >
            All
          </button>

          {categories.map(item => (
            <button
              key={item}
              className={category === item ? 'filter active' : 'filter'}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {visibleCategories.map(cat => (
          <section key={cat} className="category-section">
            <h2>{cat}</h2>

            <div className="product-grid">
              {products
                .filter(product => product.category === cat)
                .map(product => {
                  const isAdded = addedToCart(product);

                  return (
                    <article className="product-card" key={product.id}>
                      <img src={product.image} alt={product.name} />

                      <div className="product-info">
                        <span className="tag">{product.category}</span>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>

                        <div className="product-bottom">
                          <strong>
                            ${Number(product.price).toFixed(2)}
                          </strong>

                          <button
                            className="small-button"
                            disabled={isAdded}
                            onClick={() => dispatch(addItem(product))}
                          >
                            {isAdded ? 'Added to Cart' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
