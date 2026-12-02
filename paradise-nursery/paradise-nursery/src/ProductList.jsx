import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import { products } from './data/products.js';

export default function ProductList() {
  const dispatch = useDispatch();
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(products.map(product => product.category))];
  const visibleProducts = category === 'All' ? products : products.filter(product => product.category === category);

  return <main className="content-page">
    <div className="section-heading"><div><p className="eyebrow">FIND YOUR GREEN</p><h1>Shop our plants</h1><p className="muted">A plant for every corner, and every kind of plant parent.</p></div></div>
    <div className="filters" aria-label="Filter products">
      {categories.map(item => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <div className="product-grid">
      {visibleProducts.map(product => <article className="product-card" key={product.id}>
        <img src={product.image} alt={product.name} />
        <div className="product-info"><span className="tag">{product.category}</span><h2>{product.name}</h2><p>{product.description}</p>
          <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="small-button" onClick={() => dispatch(addItem(product))}>Add to cart</button></div>
        </div>
      </article>)}
    </div>
  </main>;
}
