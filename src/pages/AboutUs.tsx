import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="about-us">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Franco</h1>
          <p className="hero-subtitle">
            Building Excellence Since Years - Your Trusted Construction Partner
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <h2 className="section-title">Our Story</h2>
            <p>
              Franco is one of the quality brands of TILE ADHESIVES, GROUTS, SEALER, 
              WATERPROOFING, WALL PUTTY for interior & exterior and other building 
              products to building solution. Quality assurance is an integral part of our 
              manufacturing philosophy. The quality attributes are consistently ensured 
              through rigorous application of advance technologies.
            </p>
            
            <h3>Our Mission</h3>
            <p>
              Our aim is to provide top quality products at competitive price to the customers. 
              We design our products keeping in mind to protect natural resources and making 
              eco friendly products. Our plants have ISO & ISI certifications.
            </p>

            <h3>Industry Leadership</h3>
            <p>
              We are also vendor for big multinational and national companies. We have a good 
              network of dealers & distributors. We also cater projects. We have a team of 
              professionals who can guide contractors for application of our products.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Franco</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Quality Manufacturing</h3>
              <p>
                Advanced manufacturing facilities with state-of-the-art technology 
                ensuring consistent product quality and performance standards.
              </p>
            </div>
            <div className="card">
              <h3>Expert Team</h3>
              <p>
                Professional team of experts providing technical guidance and 
                application support for contractors and end users.
              </p>
            </div>
            <div className="card">
              <h3>Eco-Friendly Approach</h3>
              <p>
                Committed to environmental protection through eco-friendly product 
                design and sustainable manufacturing practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Certifications & Approvals</h2>
          <p className="section-subtitle">
            Our products are approved and certified by leading industry bodies
          </p>
          
          <div className="grid grid-2 certifications-grid">
            <div className="card">
              <h3>Industry Certifications</h3>
              <div className="certification-item">
                <div className="certification-icon">ISO</div>
                <div>
                  <strong>ISO Certification</strong>
                  <p>Quality management system certification ensuring consistent product quality</p>
                </div>
              </div>
              <div className="certification-item">
                <div className="certification-icon">ISI</div>
                <div>
                  <strong>ISI Standards</strong>
                  <p>Indian Standards Institute certification for product quality and safety</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3>Government Approvals</h3>
              <div className="certification-item">
                <div className="certification-icon">✓</div>
                <div>
                  <strong>CPWD Approved</strong>
                  <p>Central Public Works Department approved for government projects</p>
                </div>
              </div>
              <div className="certification-item">
                <div className="certification-icon">✓</div>
                <div>
                  <strong>PWD Approved</strong>
                  <p>Public Works Department approved for public infrastructure projects</p>
                </div>
              </div>
              <div className="certification-item">
                <div className="certification-icon">✓</div>
                <div>
                  <strong>Government Departments</strong>
                  <p>Approved vendor for various government departments and agencies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network & Distribution */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Our Network</h2>
          <div className="grid grid-3">
            <div className="card feature-card">
              <div className="feature-icon">🏪</div>
              <h3>Dealer Network</h3>
              <p>Extensive network of authorized dealers across the country ensuring easy product availability.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Distribution Centers</h3>
              <p>Strategic distribution centers for efficient supply chain and timely product delivery.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🏗️</div>
              <h3>Project Solutions</h3>
              <p>Dedicated project division catering to large-scale construction and infrastructure projects.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
