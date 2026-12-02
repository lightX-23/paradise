import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const count = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  return <header className="navbar">
    <Link className="brand" to="/">🌿 Paradise Nursery</Link>
    <nav>
      <NavLink to="/products">Shop Plants</NavLink>
      <NavLink to="/about">About Us</NavLink>
      <NavLink to="/cart" className="cart-link">Cart <span>{count}</span></NavLink>
    </nav>
  </header>;
}
