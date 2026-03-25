import React from 'react';
import { Filter } from 'lucide-react';

const SortFilterBar = ({ categories, selectedCategory, setSelectedCategory, sortOption, setSortOption }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <Filter size={18} className="filter-icon" />
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <span className="sort-label">Sort by:</span>
        <select 
          value={sortOption} 
          onChange={(e) => setSortOption(e.target.value)}
          className="filter-select"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="top-rated">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default SortFilterBar;
