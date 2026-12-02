import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import { products } from './data/products.js';

const categoryOrder = [
  'Air Purifying',
  'Aromatic Fragrant',
  'Insect Repellent'
];

export default function ProductList() {
  const dispatch = useDispatch();
  const [addedProducts, setAddedProducts] = useState([]);

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedProducts((current) => (
      current.includes(product.id) ? current : [...current, product.id]
    ));
  };

  return (
    <main className="content-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FIND YOUR GREEN</p>
          <h1>Shop our plants</h1>
          <p className="muted">Explore our collection and find the right plant for your space.</p>
        </div>
      </div>

      {categoryOrder.map((category) => {
        const categoryProducts = products.filter((product) => product.category === category);

        return (
          <section className="product-category" key={category}>
            <div className="category-heading">
              <h2>{category}</h2>
              <span>{categoryProducts.length} plants</span>
            </div>
            <div className="product-grid">
              {categoryProducts.map((product) => {
                const isAdded = addedProducts.includes(product.id);

                return (
                  <article className="product-card" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <div className="product-info">
                      <span className="tag">{product.category}</span>
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="product-bottom">
                        <strong>${product.price.toFixed(2)}</strong>
                        <button
                          className="small-button"
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          disabled={isAdded}
                          aria-label={isAdded ? `${product.name} added to cart` : `Add ${product.name} to cart`}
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
        );
      })}
    </main>
  );
}
