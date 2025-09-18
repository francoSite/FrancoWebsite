import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface Product {
  product_name: string;
  product_thumbnail: string;
  short_description: string;
  product_slug: string;
  product_id: string;
  y_y_plus: string;
  product_images: Array<{ product_image_id: string; image: string }>;
}

interface RecommendationResponse {
  status: boolean;
  arr_products: Product[];
}

const AdhesiveRecommender: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [roomTypeId, setRoomTypeId] = useState<string>('');
  const [tileTypeId, setTileTypeId] = useState<string>('');
  const [tileSizeId, setTileSizeId] = useState<string>('');
  const [applicationAreaId, setApplicationAreaId] = useState<string>('');
  const [substrateId, setSubstrateId] = useState<string>('');
  const [availableTileTypes, setAvailableTileTypes] = useState<string[]>([]);
  const [availableSubstrates, setAvailableSubstrates] = useState<string[]>([]);
  const [showTileSize, setShowTileSize] = useState(true);
  const [showAppArea, setShowAppArea] = useState(true);
  const [showSubstrateArea, setShowSubstrateArea] = useState(true);
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  const roomTypes = [
    { id: '1', name: 'Interior Areas' },
    { id: '2', name: 'Exterior Areas' },
    { id: '3', name: 'Swimming Pool' },
    { id: '4', name: 'Vibration Areas' }
  ];

  const tileTypes = [
    { id: '1', name: 'Ceramic Tile' },
    { id: '2', name: 'Vitrified Tiles' },
    { id: '3', name: 'Natural Stones' },
    { id: '4', name: 'Glass Mosaic Tiles' },
    { id: '5', name: 'Composite Stone' }
  ];

  const tileSizes = [
    { id: '1', name: '< 2ft X 2ft' },
    { id: '2', name: '> 2ft X 2ft' }
  ];

  const applicationAreas = [
    { id: '1', name: 'Floor' },
    { id: '2', name: 'Wall' }
  ];

  const substrates = [
    { id: '1', name: 'Cementitious' },
    { id: '2', name: 'Existing Tile/Stone' },
    { id: '3', name: 'Bison board/Cement Board' },
    { id: '4', name: 'Plywood and wood surfaces' },
    { id: '5', name: 'Metal/Glass/Existing Epoxy Flooring' }
  ];

  // Get available tile types based on room type
  const getAvailableTileTypes = (roomType: string): string[] => {
    switch (roomType) {
      case '1': return ['1', '2', '3', '4', '5'];
      case '2': return ['1', '2', '3', '4', '5'];
      case '3': return ['4'];
      case '4': return ['1', '2', '3', '5'];
      default: return [];
    }
  };

  // Get configuration based on room and tile type
  const getConfiguration = (roomType: string, tileType: string) => {
    const configs: Record<string, any> = {
      '1-1': { size_id: '3', area_id: '1', substrate_id: '1' },
      '1-2': { size_id: '1', area_id: '1', substrate_id: '1' },
      '1-3': { size_id: '1', area_id: '1', substrate_id: '1' },
      '1-4': { size_id: '3', area_id: '3', substrate_id: '1' },
      '1-5': { size_id: '3', area_id: '3', substrate_id: '6' },
      '2-1': { size_id: '3', area_id: '1', substrate_id: '1' },
      '2-2': { size_id: '1', area_id: '1', substrate_id: '1' },
      '2-3': { size_id: '1', area_id: '1', substrate_id: '1' },
      '2-4': { size_id: '3', area_id: '3', substrate_id: '1' },
      '2-5': { size_id: '3', area_id: '3', substrate_id: '6' },
      '3-4': { size_id: '3', area_id: '3', substrate_id: '1' },
      '4-1': { size_id: '3', area_id: '3', substrate_id: '1' },
      '4-2': { size_id: '3', area_id: '3', substrate_id: '1' },
      '4-3': { size_id: '3', area_id: '3', substrate_id: '1' },
      '4-5': { size_id: '3', area_id: '3', substrate_id: '6' }
    };

    return configs[`${roomType}-${tileType}`] || { size_id: '1', area_id: '1', substrate_id: '1' };
  };

  // Get available substrates based on room and tile type
  const getAvailableSubstrates = (roomType: string, tileType: string): string[] => {
    if (roomType === '3' && tileType === '4') return ['1'];
    return ['1', '2', '3', '4', '5'];
  };

  // Get product recommendations
  const getRecommendations = (
    roomType: string,
    tileType: string,
    tileSize: string,
    appArea: string,
    substrate: string
  ): RecommendationResponse => {
    
    // Define all products
    const products = {
      franco_silver_star: {
        product_name: 'Franco Silver Star',
        product_thumbnail: 'assets/adhesive_coverage/T1.png',
        short_description: 'Polymer modified adhesive for small to medium format tiles for floor & interior areas. For exterior use, fortify with Franco 93 crete admixture.',
        product_slug: 'franco-silver-star',
        product_id: 'franco-silver-star',
        y_y_plus: '1',
        product_images: [{ product_image_id: 'franco-silver-star', image: 'assets/adhesive_coverage/T1.png' }]
      },
      franco_gold_star: {
        product_name: 'Franco Gold Star',
        product_thumbnail: 'assets/adhesive_coverage/T2.png',
        short_description: 'Cement-polymer adhesive for small & medium tiles. Ideal for interior wall and exterior floor tile installation.',
        product_slug: 'franco-gold-star',
        product_id: 'franco-gold-star',
        y_y_plus: '1',
        product_images: [{ product_image_id: 'franco-gold-star', image: 'assets/adhesive_coverage/T2.png' }]
      },
      franco_diamond_star: {
        product_name: 'Franco Diamond Star',
        product_thumbnail: 'assets/adhesive_coverage/T3.png',
        short_description: 'High adhesion exterior adhesive suitable for vitrified, glass mosaic, porcelain and all natural stones. For exterior & interior walls.',
        product_slug: 'franco-diamond-star',
        product_id: 'franco-diamond-star',
        y_y_plus: '1',
        product_images: [{ product_image_id: 'franco-diamond-star', image: 'assets/adhesive_coverage/T3.png' }]
      },
      franco_platinum_star: {
        product_name: 'Franco Platinum Super Platinum/ Stone Adhesive',
        product_thumbnail: 'assets/adhesive_coverage/T4.png',
        short_description: 'Premium wall & floor thin set adhesive for large format tile, vitrified tiles, marble & stone. Use with Franco 93 or 3333 admixture.',
        product_slug: 'franco-platinum-star',
        product_id: 'franco-platinum-star',
        y_y_plus: '2',
        product_images: [{ product_image_id: 'franco-platinum-star', image: 'assets/adhesive_coverage/T4.png' }]
      },
      franco_pu_adhesive: {
        product_name: 'Franco All Rounder PU Adhesive',
        product_thumbnail: 'assets/adhesive_coverage/PU.png',
        short_description: 'Two-component PU adhesive for ceramic, vitrified, glass mosaic, and natural stone. Highly elastic and suitable for any substrate.',
        product_slug: 'franco-pu-allrounder',
        product_id: 'franco-pu-allrounder',
        y_y_plus: '1',
        product_images: [{ product_image_id: 'franco-pu-allrounder', image: 'assets/adhesive_coverage/PU.png' }]
      }
    };

    // Define recommendation logic based on the JavaScript code
    const key = `${roomType}-${tileType}-${tileSize}-${appArea}-${substrate}`;
    
    // Key recommendations based on original logic
    const recommendationMap: Record<string, string[]> = {
      // Room 1 (Interior Areas)
      '1-1-*-1-1': ['franco_silver_star'],
      '1-1-*-2-1': ['franco_gold_star'],
      '1-1-*-1-2': ['franco_gold_star'],
      '1-1-*-2-2': ['franco_platinum_star'],
      '1-1-*-1-3': ['franco_diamond_star'],
      '1-1-*-2-3': ['franco_platinum_star'],
      '1-1-*-1-4': ['franco_diamond_star'],
      '1-1-*-2-4': ['franco_pu_adhesive'],
      '1-1-*-1-5': ['franco_pu_adhesive'],
      '1-1-*-2-5': ['franco_pu_adhesive'],

      // Room 1 - Vitrified Tiles
      '1-2-1-1-1': ['franco_silver_star'],
      '1-2-1-1-2': ['franco_gold_star', 'franco_diamond_star'],
      '1-2-1-1-3': ['franco_pu_adhesive'],
      '1-2-1-1-4': ['franco_pu_adhesive'],
      '1-2-1-1-5': ['franco_pu_adhesive'],
      '1-2-1-2-1': ['franco_gold_star'],
      '1-2-1-2-2': ['franco_gold_star', 'franco_diamond_star'],
      '1-2-1-2-3': ['franco_pu_adhesive'],
      '1-2-1-2-4': ['franco_pu_adhesive', 'franco_platinum_star'],
      '1-2-1-2-5': ['franco_pu_adhesive'],
      '1-2-2-1-1': ['franco_diamond_star'],
      '1-2-2-1-2': ['franco_diamond_star'],
      '1-2-2-1-3': ['franco_pu_adhesive', 'franco_diamond_star'],
      '1-2-2-1-4': ['franco_platinum_star'],
      '1-2-2-1-5': ['franco_pu_adhesive'],
      '1-2-2-2-1': ['franco_diamond_star'],
      '1-2-2-2-2': ['franco_diamond_star', 'franco_platinum_star'],
      '1-2-2-2-3': ['franco_pu_adhesive'],
      '1-2-2-2-4': ['franco_pu_adhesive'],
      '1-2-2-2-5': ['franco_pu_adhesive'],

      // Room 1 - Natural Stones
      '1-3-1-1-1': ['franco_gold_star', 'franco_diamond_star'],
      '1-3-1-1-2': ['franco_gold_star', 'franco_diamond_star'],
      '1-3-1-1-3': ['franco_gold_star', 'franco_diamond_star'],
      '1-3-1-1-4': ['franco_diamond_star', 'franco_platinum_star'],
      '1-3-1-1-5': ['franco_pu_adhesive'],
      '1-3-1-2-1': ['franco_platinum_star'],
      '1-3-1-2-2': ['franco_pu_adhesive'],
      '1-3-1-2-3': ['franco_pu_adhesive'],
      '1-3-1-2-4': ['franco_pu_adhesive'],
      '1-3-1-2-5': ['franco_pu_adhesive'],
      '1-3-2-1-1': ['franco_diamond_star', 'franco_gold_star'],
      '1-3-2-1-2': ['franco_diamond_star', 'franco_platinum_star'],
      '1-3-2-1-3': ['franco_diamond_star'],
      '1-3-2-1-4': ['franco_pu_adhesive', 'franco_platinum_star'],
      '1-3-2-1-5': ['franco_pu_adhesive'],
      '1-3-2-2-1': ['franco_platinum_star'],
      '1-3-2-2-2': ['franco_pu_adhesive'],
      '1-3-2-2-3': ['franco_pu_adhesive'],
      '1-3-2-2-4': ['franco_pu_adhesive'],
      '1-3-2-2-5': ['franco_pu_adhesive'],

      // Room 1 - Glass Mosaic Tiles
      '1-4-*-*-1': ['franco_gold_star'],
      '1-4-*-*-2': ['franco_gold_star'],
      '1-4-*-*-3': ['franco_gold_star'],
      '1-4-*-*-4': ['franco_gold_star'],
      '1-4-*-*-5': ['franco_pu_adhesive'],

      // Room 1 - Composite Stone
      '1-5-*-*-*': ['franco_pu_adhesive'],

      // Room 2 (Exterior Areas) - similar pattern
      '2-1-*-1-1': ['franco_gold_star'],
      '2-1-*-1-2': ['franco_gold_star'],
      '2-1-*-1-3': ['franco_diamond_star'],
      '2-1-*-1-4': ['franco_diamond_star'],
      '2-1-*-1-5': ['franco_pu_adhesive'],
      '2-1-*-2-1': ['franco_diamond_star'],
      '2-1-*-2-2': ['franco_platinum_star'],
      '2-1-*-2-3': ['franco_pu_adhesive'],
      '2-1-*-2-4': ['franco_pu_adhesive'],
      '2-1-*-2-5': ['franco_pu_adhesive'],

      // Room 3 (Swimming Pool)
      '3-4-*-*-1': ['franco_gold_star'],

      // Room 4 (Vibration Areas)
      '4-1-*-*-1': ['franco_platinum_star'],
      '4-1-*-*-2': ['franco_platinum_star', 'franco_pu_adhesive'],
      '4-1-*-*-3': ['franco_pu_adhesive'],
      '4-1-*-*-4': ['franco_pu_adhesive'],
      '4-1-*-*-5': ['franco_pu_adhesive'],
      '4-2-*-*-1': ['franco_diamond_star', 'franco_platinum_star'],
      '4-2-*-*-2': ['franco_platinum_star', 'franco_pu_adhesive'],
      '4-2-*-*-3': ['franco_pu_adhesive'],
      '4-2-*-*-4': ['franco_pu_adhesive'],
      '4-2-*-*-5': ['franco_pu_adhesive'],
      '4-3-*-*-1': ['franco_platinum_star'],
      '4-3-*-*-2': ['franco_platinum_star', 'franco_pu_adhesive'],
      '4-3-*-*-3': ['franco_pu_adhesive'],
      '4-3-*-*-4': ['franco_pu_adhesive'],
      '4-3-*-*-5': ['franco_pu_adhesive'],
      '4-5-*-*-*': ['franco_pu_adhesive']
    };

    // Find matching recommendation
    let matchingProducts: string[] = [];
    
    // Try exact match first
    if (recommendationMap[key]) {
      matchingProducts = recommendationMap[key];
    } else {
      // Try with wildcard patterns
      const patterns = [
        `${roomType}-${tileType}-*-${appArea}-${substrate}`,
        `${roomType}-${tileType}-*-*-${substrate}`,
        `${roomType}-${tileType}-*-*-*`
      ];
      
      for (const pattern of patterns) {
        if (recommendationMap[pattern]) {
          matchingProducts = recommendationMap[pattern];
          break;
        }
      }
    }

    // Convert product keys to actual products
    const resultProducts: Product[] = matchingProducts.map(productKey => {
      const product = products[productKey as keyof typeof products];
      return product ? { ...product } : null;
    }).filter(Boolean) as Product[];

    return {
      status: resultProducts.length > 0,
      arr_products: resultProducts
    };
  };

  // Handle room type selection
  const handleRoomTypeChange = (roomType: string) => {
    setRoomTypeId(roomType);
    setTileTypeId('');
    setTileSizeId('');
    setApplicationAreaId('');
    setSubstrateId('');
    setRecommendations([]);
    
    const availableTypes = getAvailableTileTypes(roomType);
    setAvailableTileTypes(availableTypes);
    setCurrentStep(2);
  };

  // Handle tile type selection
  const handleTileTypeChange = (tileType: string) => {
    setTileTypeId(tileType);
    setTileSizeId('');
    setApplicationAreaId('');
    setSubstrateId('');
    setRecommendations([]);
    
    const config = getConfiguration(roomTypeId, tileType);
    const availableSubs = getAvailableSubstrates(roomTypeId, tileType);
    setAvailableSubstrates(availableSubs);
    
    // Set visibility based on configuration
    setShowTileSize(config.size_id !== '3');
    setShowAppArea(config.area_id !== '3');
    setShowSubstrateArea(config.substrate_id !== '6');
    
    setCurrentStep(3);
  };

  // Handle form submission
  const handleGetRecommendations = () => {
    if (!roomTypeId || !tileTypeId) return;
    
    const config = getConfiguration(roomTypeId, tileTypeId);
    const finalTileSize = showTileSize ? tileSizeId || '1' : config.size_id;
    const finalAppArea = showAppArea ? applicationAreaId || '1' : config.area_id;
    const finalSubstrate = showSubstrateArea ? substrateId || '1' : config.substrate_id;
    
    const result = getRecommendations(
      roomTypeId,
      tileTypeId,
      finalTileSize,
      finalAppArea,
      finalSubstrate
    );
    
    setRecommendations(result.arr_products);
    setCurrentStep(4);
  };

  const resetForm = () => {
    setCurrentStep(1);
    setRoomTypeId('');
    setTileTypeId('');
    setTileSizeId('');
    setApplicationAreaId('');
    setSubstrateId('');
    setRecommendations([]);
    setAvailableTileTypes([]);
    setAvailableSubstrates([]);
  };

  return (
    <div className="adhesive-recommender">
      <div className="adhesive-header">
        <h2>Adhesive Recommender</h2>
        <p>Find the perfect adhesive for your tiling project</p>
        <button onClick={resetForm} className="reset-btn">
          Start Over
        </button>
      </div>

      {/* Step Progress */}
      <div className="step-progress">
        <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
          <span>1</span> Room Type
        </div>
        <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
          <span>2</span> Tile Type
        </div>
        <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
          <span>3</span> Details
        </div>
        <div className={`step ${currentStep >= 4 ? 'active' : ''}`}>
          <span>4</span> Results
        </div>
      </div>

      {/* Step 1: Room Type Selection */}
      {currentStep === 1 && (
        <div className="step-content">
          <h3>Select Room Type</h3>
          <div className="option-grid">
            {roomTypes.map((room) => (
              <button
                key={room.id}
                className={`option-card ${roomTypeId === room.id ? 'selected' : ''}`}
                onClick={() => handleRoomTypeChange(room.id)}
              >
                <h4>{room.name}</h4>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Tile Type Selection */}
      {currentStep === 2 && (
        <div className="step-content">
          <h3>Select Tile Type</h3>
          <div className="option-grid">
            {tileTypes
              .filter((tile) => availableTileTypes.includes(tile.id))
              .map((tile) => (
                <button
                  key={tile.id}
                  className={`option-card ${tileTypeId === tile.id ? 'selected' : ''}`}
                  onClick={() => handleTileTypeChange(tile.id)}
                >
                  <h4>{tile.name}</h4>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Step 3: Additional Details */}
      {currentStep === 3 && (
        <div className="step-content">
          <h3>Project Details</h3>
          
          {showTileSize && (
            <div className="detail-section">
              <h4>Tile Size</h4>
              <div className="option-grid">
                {tileSizes.map((size) => (
                  <button
                    key={size.id}
                    className={`option-card ${tileSizeId === size.id ? 'selected' : ''}`}
                    onClick={() => setTileSizeId(size.id)}
                  >
                    {size.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showAppArea && (
            <div className="detail-section">
              <h4>Application Area</h4>
              <div className="option-grid">
                {applicationAreas.map((area) => (
                  <button
                    key={area.id}
                    className={`option-card ${applicationAreaId === area.id ? 'selected' : ''}`}
                    onClick={() => setApplicationAreaId(area.id)}
                  >
                    {area.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showSubstrateArea && (
            <div className="detail-section">
              <h4>Substrate Type</h4>
              <div className="option-grid">
                {substrates
                  .filter((substrate) => availableSubstrates.includes(substrate.id))
                  .map((substrate) => (
                    <button
                      key={substrate.id}
                      className={`option-card ${substrateId === substrate.id ? 'selected' : ''}`}
                      onClick={() => setSubstrateId(substrate.id)}
                    >
                      {substrate.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <button 
            className="get-recommendations-btn"
            onClick={handleGetRecommendations}
          >
            Get Recommendations
          </button>
        </div>
      )}

      {/* Step 4: Results */}
      {currentStep === 4 && (
        <div className="step-content">
          <h3>Recommended Products</h3>
          {recommendations.length > 0 ? (
            <div className="recommendations-grid">
              {recommendations.map((product, index) => (
                <div key={index} className="product-card">
                  <div className="product-ribbon">
                    {recommendations.length === 1 
                      ? 'Recommendation' 
                      : parseInt(product.y_y_plus) > 1 
                        ? 'Recommendation 1' 
                        : 'Recommendation 2'
                    }
                  </div>
                  <div className="product-image">
                    <img 
                      src={product.product_thumbnail} 
                      alt={product.product_name}
                      onError={(e) => {
                        e.currentTarget.src = '/assets/placeholder-product.png';
                      }}
                    />
                  </div>
                  <div className="product-info">
                    <h4>{product.product_name}</h4>
                    <p>{product.short_description.substring(0, 100)}...</p>
                    <Link 
                      to={`/product/${product.product_id}`}
                      className="view-product-btn"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h4>No products found for your selection</h4>
              <p>Please try different parameters or contact our support team.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdhesiveRecommender;
