import React from 'react';

export default function SearchBar({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange,
  categories 
}) {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="search-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z" />
        </svg>
        <input
          type="text"
          id="search-input"
          placeholder="Search projects by title, description or category..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button 
            type="button" 
            onClick={() => onSearchChange('')} 
            className="search-clear-btn"
            aria-label="Clear search"
          >
            &times;
          </button>
        )}
      </div>

      <div className="category-filter-wrapper">
        <span className="category-label">Filter by:</span>
        <div className="category-pills">
          <button
            type="button"
            className={`category-pill ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => onCategoryChange('All')}
            id="cat-all-btn"
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
              id={`cat-${category.toLowerCase().replace(/\s+/g, '-')}-btn`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
