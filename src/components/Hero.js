import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background" style={{ backgroundImage: `url('/images/hero_store_1774406108849.png')` }}>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <span className="hero-badge">Fresh & Local</span>
        <h2>Artisan Goods, Delivered to Your Door.</h2>
        <p>Discover the finest local produce, freshly baked bread, and carefully curated artisanal products from your neighborhood.</p>
        <a href="#products" className="btn-primary">Shop Now</a>
      </div>
    </section>
  );
};

export default Hero;
