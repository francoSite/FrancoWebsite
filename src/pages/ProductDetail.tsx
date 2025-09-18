import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { productData } from '../data/products';

const ProductDetail: React.FC = () => {
  const { productId } = useParams();
  const product = productData.products.find(p => p.id === productId);
  const category = product ? productData.categories.find(cat => cat.id === product.category) : null;

  if (!product) {
    return (
      <div className="section">
        <div className="container">
          <div className="card">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link to="/products" className="btn btn-primary">
              Browse All Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleContactUs = () => {
    // Navigate to contact page
    window.location.href = '/contact';
  };

  return (
    <div className="product-detail">
      {/* Header Section */}
      <section className="product-detail-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/products">All Products</Link> / {product.name}
          </div>
          <h1>{product.name}</h1>
          <p className="hero-subtitle">{product.shortDescription}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="product-detail-content">
            {/* Main Product Information */}
            <div className="product-info">
              {product.image && (
                <div className="product-detail-image-container">
                  <img 
                    src={`${process.env.PUBLIC_URL}/${product.image}`} 
                    alt={product.name}
                    className="product-detail-image"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              )}
              
              <div className="field-group">
                <h3>Product Description</h3>
                <p>{product.description}</p>
              </div>

              {/* Dynamic Fields */}
              {Object.entries(product.fields).map(([key, value]) => (
                <div key={key} className="field-group">
                  <h3>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</h3>
                  <p>{value}</p>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="product-sidebar">
              <div className="contact-card">
                <h3>Need More Information?</h3>
                <p>Contact our experts for detailed product specifications and application guidance.</p>
                <button onClick={handleContactUs} className="btn btn-primary">
                  Contact Us
                </button>
              </div>

              <div className="related-info">
                <h3>Product Category</h3>
                <p>{category?.name}</p>
                
                <h3>Quality Assurance</h3>
                <ul>
                  <li>✓ ISO Certified Manufacturing</li>
                  <li>✓ ISI Standards Compliance</li>
                  <li>✓ Quality Tested Products</li>
                  <li>✓ Environmental Friendly</li>
                </ul>

                <div className="category-link">
                  <Link to="/products" className="btn btn-outline">
                    View All Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Guidelines */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Franco Products?</h2>
          <div className="grid grid-4">
            <div className="card feature-card">
              <div className="feature-icon">🏭</div>
              <h3>ISO Certified</h3>
              <p>Manufactured in ISO certified facilities ensuring consistent quality standards.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🔬</div>
              <h3>Quality Tested</h3>
              <p>Every batch undergoes rigorous testing to meet industry standards and specifications.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🏢</div>
              <h3>Government Approved</h3>
              <p>Approved by CPWD, PWD and other government departments for official projects.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Expert Support</h3>
              <p>Professional guidance and technical support for optimal product application.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
