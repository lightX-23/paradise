import { Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!items.length) return <>
    <Navbar />
    <main className="content-page empty-cart">
    <p className="eyebrow">YOUR SHOPPING BAG</p><h1>Your cart is growing…</h1>
    <p className="muted">You haven't added any plants yet. Find a new leafy friend.</p>
    <Link className="primary-button" to="/products">Explore plants</Link>
    </main>
  </>;

  return <>
    <Navbar />
    <main className="content-page">
    <p className="eyebrow">YOUR SHOPPING BAG</p><h1>Shopping Cart</h1>
    <div className="cart-layout">
      <section className="cart-list">
        {items.map(item => <article className="cart-row" key={item.id}>
          <img src={item.image} alt={item.name} />
          <div className="cart-detail"><h2>{item.name}</h2><p>${item.price.toFixed(2)} each</p>
            <div className="quantity-control">
              <button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
            </div>
          </div>
          <div className="line-total"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button></div>
        </article>)}
      </section>
      <aside className="summary-card"><h2>Order summary</h2><p>Items <strong>{count}</strong></p><p>Subtotal <strong>${total.toFixed(2)}</strong></p><p className="total-line">Total <strong>${total.toFixed(2)}</strong></p><button className="primary-button checkout" onClick={() => window.alert('Thank you! Checkout is a demo for this project.')}>Checkout</button><Link to="/products" className="continue-link">Continue shopping</Link></aside>
    </div>
    </main>
  </>;
}
