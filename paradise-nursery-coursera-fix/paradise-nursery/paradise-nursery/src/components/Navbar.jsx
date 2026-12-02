import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link className="brand" to="/">🌿 Paradise Nursery</Link>
      <nav aria-label="Main navigation">
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/products">Plants</NavLink></li>
          <li>
            <NavLink to="/cart" className="cart-link" aria-label={`Shopping cart, ${cartQuantity} items`}>
              🛒 Cart <span className="cart-count">{cartQuantity}</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
