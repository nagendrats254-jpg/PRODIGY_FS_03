import React from 'react';
import { Plus, Star } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <button 
          className="add-to-cart-quick" 
          onClick={() => onAddToCart(product)}
          aria-label={"Add " + product.name + " to cart"}
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <div className="product-rating">
          <Star size={16} fill="currentColor" stroke="none" className="star-icon" />
          <span className="rating-score">{product.rating}</span>
          <span className="review-count">({product.reviews} reviews)</span>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">₹{product.price.toFixed(2)}</span>
          <button className="btn-secondary" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
