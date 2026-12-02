import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';

export default function App() {
  return <>
    <Navbar />
    <Routes>
      <Route path="/" element={<main className="hero">
        <div className="hero-content">
          <p className="eyebrow">BRING NATURE HOME</p>
          <h1>Paradise Nursery</h1>
          <p>Thoughtful greenery for calmer, happier spaces.</p>
          <a className="primary-button" href="/products">Get Started</a>
        </div>
      </main>} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/cart" element={<CartItem />} />
      <Route path="*" element={<main className="content-page"><h1>Page not found</h1><a href="/">Return home</a></main>} />
    </Routes>
    <footer>© {new Date().getFullYear()} Paradise Nursery · Grow a little joy.</footer>
  </>;
}
