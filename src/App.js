import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import SortFilterBar from './components/SortFilterBar';
import OrderTracking from './components/OrderTracking';
import CustomerSupport from './components/CustomerSupport';
import { products } from './data/products';
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("featured");

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Filtering & Sorting Logic
  const categories = ["All", ...new Set(products.map(p => p.category))];
  
  let displayedProducts = [...products];
  if (selectedCategory !== "All") {
    displayedProducts = displayedProducts.filter(p => p.category === selectedCategory);
  }

  if (sortOption === "price-low") {
    displayedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high") {
    displayedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "top-rated") {
    displayedProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="app-container">
      <Header 
        cartItemCount={cartItemCount} 
        setIsCartOpen={setIsCartOpen} 
        onOpenTracking={() => setIsTrackingOpen(true)} 
      />
      <main>
        <Hero />
        <section id="products" className="products-section">
          <div className="section-header">
            <h2>Fresh Arrivals</h2>
            <p>Hand-picked from our local producers</p>
          </div>
          
          <SortFilterBar 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />

          <div className="product-grid">
            {displayedProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </section>
      </main>
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
      
      <OrderTracking isOpen={isTrackingOpen} onClose={() => setIsTrackingOpen(false)} />
      <CustomerSupport />

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Local Harvest. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
