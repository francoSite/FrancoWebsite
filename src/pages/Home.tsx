import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>FRANCO</h1>
          <p className="hero-subtitle">
            Quality Building Solutions for Every Project
          </p>
          <p className="hero-description">
            Premium Tile Adhesives, Grouts, Sealers, Waterproofing & Wall Putty
            for Interior & Exterior Applications
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary btn-large">
              Explore Products
            </Link>
            <Link to="/about" className="btn btn-outline-white btn-large">
              About Franco
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Franco?</h2>
          <div className="grid grid-4 features-grid">
            <div className="card feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Premium Quality</h3>
              <p>High-grade materials ensuring durability and long-lasting performance for all your projects.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">✅</div>
              <h3>Easy to Use</h3>
              <p>User-friendly formulations designed for both professional contractors and DIY enthusiasts.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">💰</div>
              <h3>Pocket Friendly</h3>
              <p>Competitive pricing without compromising on quality, providing excellent value for money.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🌿</div>
              <h3>Eco Friendly</h3>
              <p>Environmentally conscious products designed to protect natural resources.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Product Range</h2>
          <p className="section-subtitle">
            Comprehensive solutions for all your construction and renovation needs
          </p>
          <div className="grid grid-3">
            <div className="card product-category-card">
              <h3>Tile Adhesives</h3>
              <p>
                Premium polymer modified adhesives for all types of tiles and surfaces.
              </p>
              <Link to="/products" className="btn btn-secondary">
                View Products
              </Link>
            </div>
            <div className="card product-category-card">
              <h3>Grouts & Fillers</h3>
              <p>
                High-quality grouts and joint fillers for perfect tile finishing.
              </p>
              <Link to="/products" className="btn btn-secondary">
                View Products
              </Link>
            </div>
            <div className="card product-category-card">
              <h3>Cleaners & Tools</h3>
              <p>
                Professional cleaning solutions and installation tools.
              </p>
              <Link to="/products" className="btn btn-secondary">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p className="cta-description">
            Get in touch with our experts for product recommendations and technical support
          </p>
          <div className="cta-buttons">
            <Link to="/products" className="btn btn-primary">
              Browse All Products
            </Link>
            <Link to="/color-shades" className="btn btn-outline-white">
              View Color Shades
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
