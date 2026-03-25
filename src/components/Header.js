import React from 'react';
import { ShoppingBag, Store, MapPin } from 'lucide-react';

const Header = ({ cartItemCount, setIsCartOpen, onOpenTracking }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Store className="logo-icon" />
          <h1>Local Harvest</h1>
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <button className="track-order-btn" onClick={onOpenTracking}>
            <MapPin size={16} /> Track Order
          </button>
        </nav>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          <ShoppingBag className="cart-icon" />
          {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
        </button>
      </div>
    </header>
  );
};

export default Header;
