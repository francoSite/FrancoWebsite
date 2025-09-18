import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productData } from '../data/products';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isTabsDropdownOpen, setIsTabsDropdownOpen] = useState<boolean>(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState<boolean>(false);
  
  const categories = productData.categories;
  const products = productData.products;
  
  // Filter products based on active tab and search term
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeTab === 'all' || product.category === activeTab;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCategory = categories.find(cat => cat.id === activeTab);
  const productCount = filteredProducts.length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsTabsDropdownOpen(false);
      setIsDesktopDropdownOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="products">
      {/* Header Section */}
      <section className="product-header">
        <div className="container">
          <h1>Our Products</h1>
          <p className="hero-subtitle">
            Comprehensive range of building solutions for every project
          </p>
          <div className="product-stats">
            <div className="stat-item">
              <span className="stat-number">{categories.length}</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{products.length}</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Quality</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search and Filter Controls */}
          <div className="products-controls">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <div className="search-icon">🔍</div>
            </div>
            
            {/* Mobile Tabs Dropdown */}
            <div className="tabs-dropdown-container">
              <button 
                className="tabs-dropdown-trigger"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsTabsDropdownOpen(!isTabsDropdownOpen);
                }}
              >
                {activeTab === 'all' ? 'All Products' : activeCategory?.name}
                <span className={`dropdown-arrow ${isTabsDropdownOpen ? 'open' : ''}`}>▼</span>
              </button>
              
              {isTabsDropdownOpen && (
                <div className="tabs-dropdown">
                  <button
                    className={`dropdown-item ${activeTab === 'all' ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab('all');
                      setIsTabsDropdownOpen(false);
                    }}
                  >
                    All Products
                    <span className="product-count">{products.length}</span>
                  </button>
                  {categories.map((category) => {
                    const count = products.filter(p => p.category === category.id).length;
                    return (
                      <button
                        key={category.id}
                        className={`dropdown-item ${activeTab === category.id ? 'active' : ''}`}
                        onClick={() => {
                          setActiveTab(category.id);
                          setIsTabsDropdownOpen(false);
                        }}
                      >
                        {category.name}
                        <span className="product-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Category Dropdown */}
          <div className="desktop-category-dropdown">
            <button 
              className={`desktop-dropdown-trigger ${isDesktopDropdownOpen ? 'open' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsDesktopDropdownOpen(!isDesktopDropdownOpen);
              }}
            >
              <span>
                {activeTab === 'all' ? 'All Products' : activeCategory?.name}
              </span>
              <span className={`dropdown-arrow ${isDesktopDropdownOpen ? 'open' : ''}`}>▼</span>
            </button>
            
            <div className={`desktop-dropdown ${isDesktopDropdownOpen ? 'open' : ''}`}>
              <button
                className={`desktop-dropdown-item ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('all');
                  setIsDesktopDropdownOpen(false);
                }}
              >
                All Products
                <span className="product-count">{products.length}</span>
              </button>
              {categories.map((category) => {
                const count = products.filter(p => p.category === category.id).length;
                return (
                  <button
                    key={category.id}
                    className={`desktop-dropdown-item ${activeTab === category.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(category.id);
                      setIsDesktopDropdownOpen(false);
                    }}
                  >
                    {category.name}
                    <span className="product-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Tabs - Hidden, replaced by dropdown */}
          <div className="product-tabs-old">
            <button
              className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Products
              <span className="tab-count">{products.length}</span>
            </button>
            {categories.map((category) => {
              const count = products.filter(p => p.category === category.id).length;
              return (
                <button
                  key={category.id}
                  className={`tab-button ${activeTab === category.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(category.id)}
                >
                  {category.name}
                  <span className="tab-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Results Header */}
          <div className="results-header">
            <h2 className="results-title">
              {activeTab === 'all' ? 'All Products' : activeCategory?.name}
            </h2>
            <div className="results-meta">
              <span className="results-count">
                {productCount} product{productCount !== 1 ? 's' : ''} found
              </span>
              {searchTerm && (
                <span className="search-info">
                  for "{searchTerm}"
                </span>
              )}
            </div>
          </div>

          {/* Category Description */}
          {activeCategory && (
            <div className="category-description">
              <p>{activeCategory.description}</p>
            </div>
          )}

          {/* Products Grid */}
          <div className="products-container">
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((product) => {
                  const category = categories.find(cat => cat.id === product.category);
                  return (
                    <div key={product.id} className="product-card-modern">
                      <div className="product-card-header">
                        <div className="product-category-badge">
                          {category?.name}
                        </div>
                      </div>
                      {product.image && (
                        <div className="product-image-container">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="product-image"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      <div className="product-card-content">
                        <h4 className="product-title">{product.name}</h4>
                        <p className="product-description">{product.shortDescription}</p>
                        <div className="product-features">
                          {Object.keys(product.fields).slice(0, 2).map((key) => (
                            <span key={key} className="feature-tag">
                              {key.charAt(0).toUpperCase() + key.slice(1)}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="product-card-footer">
                        <Link to={`/product/${product.id}`} className="btn-view-details">
                          View Details
                          <span className="btn-arrow">→</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <h3>No products found</h3>
                <p>
                  {searchTerm 
                    ? `No products match your search "${searchTerm}"`
                    : 'No products available in this category yet'
                  }
                </p>
                {searchTerm && (
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSearchTerm('')}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
