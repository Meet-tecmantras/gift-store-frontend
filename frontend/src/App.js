import React, { useState } from 'react';
import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import { products } from './data/mockData';
import HomePage from './pages/HomePage';
import GiftsPage from './pages/GiftsPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';

function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false);
  return <header className="topbar"><div className="container nav-inner"><NavLink to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">✦</span><span>little <b>joys</b></span></NavLink><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button><nav className={open ? 'nav-links open' : 'nav-links'}><NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink><NavLink to="/gifts" onClick={() => setOpen(false)}>Shop gifts</NavLink><NavLink to="/orders" onClick={() => setOpen(false)}>My orders</NavLink><NavLink to="/profile" onClick={() => setOpen(false)}>Profile</NavLink></nav><div className="nav-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="cart-button" aria-label="Cart">🛍️ <span>{cartCount}</span></button></div></div></header>;
}
function App() { const [cart, setCart] = useState([]); const addToCart = (product) => setCart((items) => [...items, product]); return <><Navbar cartCount={cart.length} /><main><Routes><Route path="/" element={<HomePage products={products} addToCart={addToCart} />} /><Route path="/gifts" element={<GiftsPage products={products} addToCart={addToCart} />} /><Route path="/orders" element={<OrdersPage />} /><Route path="/profile" element={<ProfilePage />} /></Routes></main><footer><div className="container footer-inner"><div className="brand"><span className="brand-mark">✦</span><span>little <b>joys</b></span></div><p>Thoughtful things for every little moment.</p><span>© 2026 Little Joys</span></div></footer></>; }
export default App;