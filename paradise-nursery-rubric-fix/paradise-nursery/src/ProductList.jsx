import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import { plantsArray } from './data/products.js';

const categories = [...new Set(plantsArray.map((plant) => plant.category))];

export default function ProductList() {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((previous) => ({ ...previous, [plant.name]: true }));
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

      {categories.map((category) => {
        const categoryPlants = plantsArray.filter((plant) => plant.category === category);
        return (
          <section className="product-category" key={category}>
            <div className="category-heading">
              <h2>{category}</h2>
              <span>{categoryPlants.length} plants</span>
            </div>
            <div className="product-grid">
              {categoryPlants.map((plant) => (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="product-info">
                    <span className="tag">{plant.category}</span>
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="product-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button className="small-button" type="button"
                        onClick={() => handleAddToCart(plant)}
                        disabled={Boolean(addedToCart[plant.name])}>
                        {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
