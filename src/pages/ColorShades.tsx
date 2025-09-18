import React from 'react';

const ColorShades: React.FC = () => {
  // Color data from the provided image
  const colors = [
    // Neutral tones
    { id: '101', name: 'Ivory', color: '#FFF8DC' },
    { id: '102', name: 'Almond', color: '#FFEBCD' },
    { id: '103', name: 'Silk', color: '#FFF8DC' },
    { id: '104', name: 'Beige', color: '#F5F5DC' },
    { id: '105', name: 'Lt. Camel', color: '#C19A6B' },
    { id: '106', name: 'Antique White', color: '#FAEBD7' },
    { id: '107', name: 'Parchment', color: '#C19A6B' },
    { id: '108', name: 'Sand Stone', color: '#D2B48C' },
    { id: '109', name: 'Sterling Silver', color: '#C0C0C0' },
    { id: '110', name: 'Golden Yellow', color: '#FFD700' },
    { id: '111', name: 'Golden Brown', color: '#996515' },
    
    // Pinks and Reds
    { id: '201', name: 'Marble Beige', color: '#B8A89A' },
    { id: '202', name: 'Spectra Pink', color: '#FF69B4' },
    { id: '203', name: 'Dusty Rose', color: '#BC8F8F' },
    { id: '204', name: 'Rust', color: '#B7410E' },
    { id: '205', name: 'Quarry Red', color: '#8B4513' },
    { id: '206', name: 'Burgundy', color: '#800020' },
    { id: '207', name: 'Mayan Red', color: '#CC6666' },
    { id: '208', name: 'Sable / Brown', color: '#87421F' },
    { id: '209', name: 'Mocha', color: '#967117' },
    { id: '210', name: 'Terracotta', color: '#E2725B' },
    { id: '211', name: 'Signal Red', color: '#CE2029' },
    
    // Blues and Greens
    { id: '301', name: 'Sky Blue', color: '#87CEEB' },
    { id: '302', name: 'Alpine Blue', color: '#6495ED' },
    { id: '303', name: 'Sapphire', color: '#0F52BA' },
    { id: '304', name: 'Aquamarine', color: '#7FFFD4' },
    { id: '305', name: 'Dark Green', color: '#006400' },
    
    // Greys and Blacks
    { id: '306', name: 'Silver Shadow', color: '#C0C0C0' },
    { id: '307', name: 'Smoke Grey', color: '#848884' },
    { id: '308', name: 'Slate Grey', color: '#708090' },
    { id: '309', name: 'Platinum', color: '#E5E4E2' },
    { id: '310', name: 'Midnight Black', color: '#191970' },
    { id: '311', name: 'White', color: '#FFFFFF' }
  ];

  return (
    <div className="color-shades">
      {/* Hero Section */}
      <section className="color-shades-hero">
        <div className="container">
          <h1>BEST SHADES FOR TILES</h1>
          <p className="hero-subtitle">Choose Your Perfect Color</p>
          <div className="grid grid-4 features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>BEST SHADES</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>EASY TO USE</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>PREMIUM QUALITY</h3>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>POCKET FRIENDLY</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Color Grid Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Available Color Shades</h2>
          <p className="section-subtitle">
            Professional grade colors for all your tiling projects
          </p>
          
          <div className="color-shade-grid">
            {colors.map((colorItem) => {
              const isLightColor = ['#FFFFFF', '#FFF8DC', '#FFEBCD', '#F5F5DC', '#FAEBD7', '#C0C0C0', '#E5E4E2'].includes(colorItem.color);
              return (
                <div key={colorItem.id} className="color-card">
                  <div 
                    className={`color-sample ${isLightColor ? 'light-color' : 'dark-color'}`}
                    style={{ backgroundColor: colorItem.color }}
                  >
                    {colorItem.id}
                  </div>
                  <div className="color-info">
                    <h3>{colorItem.name}</h3>
                    <span className="color-code">{colorItem.color}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Color Applications</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Interior Applications</h3>
              <p>Perfect for bathroom tiles, kitchen backsplashes, and living room feature walls. Our colors are fade-resistant and maintain their vibrancy over time.</p>
            </div>
            <div className="card">
              <h3>Exterior Applications</h3>
              <p>Weather-resistant formulations suitable for outdoor tiles, facades, and pool areas. UV-stable colors that withstand harsh weather conditions.</p>
            </div>
            <div className="card">
              <h3>Commercial Projects</h3>
              <p>Ideal for hotels, offices, and retail spaces. High-traffic areas require durable colors that maintain professional appearance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section cta-section">
        <div className="container">
          <h2>Need Help Choosing Colors?</h2>
          <p className="cta-description">
            Our color experts can help you select the perfect shades for your project
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary">
              <a href="/contact" className="btn-link" style={{ color: 'white', textDecoration: 'none' }}>
                Contact Our Experts
              </a>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ColorShades;
