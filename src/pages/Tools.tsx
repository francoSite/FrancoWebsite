import React, { useState } from 'react';
import '../App.css';
import AdhesiveRecommender from '../components/AdhesiveRecommender';

// --- Main Tools Component (Parent) ---
const Tools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<string>('adhesive-coverage'); // Default to Adhesive Coverage

  const tools = [
    {
      id: 'adhesive-coverage',
      name: 'Adhesive Coverage Calculator',
      description: 'Calculate the required amount of tile adhesive for your project',
      icon: '🧮'
    },
    {
      id: 'joint-filler-coverage',
      name: 'Joint Filler Coverage Calculator',
      description: 'Determine how much joint filler you need for grouting',
      icon: '📏'
    },
    {
      id: 'adhesive-recommender',
      name: 'Tile Adhesive Recommender',
      description: 'Find the best adhesive for your specific tile type and application',
      icon: '💡'
    },
    {
      id: 'joint-filler-visualizer',
      name: 'Tile Joint Filler Visualizer',
      description: 'Visualize different joint filler colors with your tiles',
      icon: '🎨'
    }
  ];

  const renderToolContent = () => {
    switch (activeTool) {
      case 'adhesive-coverage':
        return <AdhesiveCoverageCalculator />;
      case 'joint-filler-coverage':
        return <JointFillerCoverageCalculator />;
      case 'adhesive-recommender':
        return <AdhesiveRecommender />;
      case 'joint-filler-visualizer':
        return <JointFillerVisualizer />;
      default:
        return <AdhesiveCoverageCalculator />;
    }
  };

  return (
    <div className="tools-page">
      {/* Header Section */}
      <section className="tools-header">
        <div className="container">
          <h1>Construction Tools</h1>
          <p className="hero-subtitle">
            Professional calculators and tools to help you plan your construction projects
          </p>
          <div className="tool-stats">
            <div className="stat-item">
              <span className="stat-number">{tools.length}</span>
              <span className="stat-label">Tools Available</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Accurate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Free</span>
              <span className="stat-label">To Use</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Tool Selection */}
          <div className="tools-selection">
            <h2 className="section-title">Select a Tool</h2>
            <div className="tools-grid">
              {tools.map((tool) => (
                <div
                  key={tool.id}
                  className={`tool-card ${activeTool === tool.id ? 'active' : ''}`}
                  onClick={() => setActiveTool(tool.id)}
                >
                  <div className="tool-icon">{tool.icon}</div>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Tool Content */}
          <div className="tool-content">
            {renderToolContent()}
          </div>
        </div>
      </section>
    </div>
  );
};


// --- Adhesive Coverage Calculator Component ---
  const AdhesiveCoverageCalculator = () => {
    const [selectedAdhesive, setSelectedAdhesive] = useState<string>('');
    const [area, setArea] = useState<string>('');
    const [thickness, setThickness] = useState<string>('3');

    // const adhesives = [
    //   { id: 'premium', name: 'Premium Adhesive', image: '/assets/wall.png.webp', weight: 5.5 },
    //   { id: 'standard', name: 'Standard Adhesive', image: '/assets/wall.png.webp', weight: 4.8 },
    //   { id: 'flexible', name: 'Flexible Adhesive', image: '/assets/wall.png.webp', weight: 5.2 },
    //   { id: 'rapid', name: 'Rapid Set Adhesive', image: '/assets/wall.png.webp', weight: 5.0 },
    //   { id: 'waterproof', name: 'Waterproof Adhesive', image: '/assets/wall.png.webp', weight: 5.8 },
    //   { id: 'exterior', name: 'Exterior Adhesive', image: '/assets/wall.png.webp', weight: 6.2 }
    // ];
    const adhesives = [
      {
        id: "1",
        name: 'Franco All Rounder PU Adhesive',
        weight: 0.1466666667,
        image: "/assets/adhesive_coverage/PU.png"
      },
      {
        id: "2",
        name: "Franco Silver Star Adhesive",
        weight: 0.13666667,
        image: "/assets/adhesive_coverage/T1.png"
      },
      {
        id: "3",
        name: "Franco Gold Star Adhesive",
        weight: 0.13,
        image: "/assets/adhesive_coverage/T2.png"
      },
      {
        id: "4",
        name: "Franco Diamond Star Adhesive",
        weight: 0.12666667,
        image: "/assets/adhesive_coverage/T3.png"
      },
      {
        id: "5",
        name: "Franco Platinum Star Adhesive",
        weight: 0.12333333,
        image: "/assets/adhesive_coverage/T4.png"
      }
    ];
    const getSelectedAdhesive = () => adhesives.find(a => a.id === selectedAdhesive);
    
    const calculateCoverage = () => {
      if (!selectedAdhesive || !area) return 0;
      const adhesive = getSelectedAdhesive();
      if (!adhesive) return 0;
      return (adhesive.weight * parseInt(thickness) * parseFloat(area));
    };

    return (
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Adhesive Coverage Calculator</h3>
        <div className="adhesive-calculator">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            <div className="adhesive-controls">
              <div className="adhesive-section-title">
                Select Adhesive Type
              </div>
              
              <div className="adhesive-grid">
                {adhesives.map((adhesive) => (
                  <div
                    key={adhesive.id}
                    className={`adhesive-button ${selectedAdhesive === adhesive.id ? 'active' : ''}`}
                    onClick={() => setSelectedAdhesive(adhesive.id)}
                  >
                    <img src={adhesive.image} alt={adhesive.name} />
                    <span>{adhesive.name}</span>
                  </div>
                ))}
              </div>

              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Area (sq. ft.)
                </label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="adhesive-input"
                  placeholder="Enter area in square feet"
                />
              </div>

              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Trowel Size (Notch Depth)
                </label>
                <div className="adhesive-select-wrapper">
                  <select 
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    className="adhesive-select"
                  >
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i+3} value={i+3}>{i+3}mm</option>
                    ))}
                  </select>
                  <svg className="adhesive-select-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="adhesive-results">
              <h4 className="adhesive-result-title">Coverage Estimate</h4>
              
              {selectedAdhesive && (
                <div className="adhesive-result-image">
                  <img src={getSelectedAdhesive()?.image} alt={getSelectedAdhesive()?.name} />
                </div>
              )}

              <div className="adhesive-result-box">
                <div className="adhesive-result-amount">
                  {calculateCoverage().toFixed(2)} kg
                </div>
                <div className="adhesive-result-name">
                  {selectedAdhesive ? getSelectedAdhesive()?.name : 'Select an adhesive'}
                </div>
              </div>

              <div className="adhesive-disclaimer">
                <p>
                  * This is an estimate based on standard application rates. 
                  Actual coverage may vary depending on substrate conditions, 
                  tile size, and application technique.
                </p>
              </div>

              <button className="adhesive-contact-btn" onClick={() => { window.location.href = '/contact'; }}>
                Contact for Professional Advice
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };


// --- Joint Filler Coverage Calculator Component ---
const JointFillerCoverageCalculator: React.FC = () => {
  const [totalArea, setTotalArea] = useState<string>('');
  const [tileWidth, setTileWidth] = useState<string>('');
  const [tileLength, setTileLength] = useState<string>('');
  const [jointWidth, setJointWidth] = useState<string>('');
  const [tileThickness, setTileThickness] = useState<string>('');
  const [totalJointLength, setTotalJointLength] = useState<string>('');

  const jointFillers = [
    {
      id: "1",
      name: 'Home Pride Epoxy - 2 Part',
      image: "/assets/product_images/EPOXY GROUTXZXZX.png",
      widthRange: { min: 1, max: Infinity } // Available for any width
    },
    {
      id: "2",
      name: "Home Pride Epoxy - 3 Part",
      image: "/assets/product_images/EPOXY GROUTXZXZX.png",
      widthRange: { min: 1, max: Infinity } // Available for any width
    },
    {
      id: "3",
      name: "Home Pride Unsanded Grout",
      image: "/assets/product_images/GROUT.png",
      widthRange: { min: 1, max: 3 } // Only for joint width 1-3mm
    },
    {
      id: "4",
      name: "Home Pride Sanded Grout",
      image: "/assets/product_images/GROUT.png",
      widthRange: { min: 4, max: 10 } // Only for joint width 4-10mm
    }
  ];

  // Filter joint fillers based on the selected joint width
  const getAvailableJointFillers = () => {
    if (!jointWidth || parseFloat(jointWidth) <= 0 || !tileThickness || parseFloat(tileThickness) <= 0) {
      return []; // Show no fillers if mandatory fields are missing
    }

    const width = parseFloat(jointWidth);
    return jointFillers.filter(filler => 
      width >= filler.widthRange.min && width <= filler.widthRange.max
    );
  };
  
  const calculateCoverageForFiller = (jointFiller: any) => {
    // Joint width and tile thickness are mandatory
    if (!jointWidth || !tileThickness || parseFloat(jointWidth) <= 0 || parseFloat(tileThickness) <= 0) {
      return 0;
    }
    
    // Calculate based on total joint length if provided, otherwise calculate from area and tile dimensions
    if (totalJointLength && parseFloat(totalJointLength) > 0) {
      // Direct calculation using total joint length - matching original JavaScript formula
      // Formula: (total_length_joint_filler / 3.281) * joint_width * tile_thickness * (1.75 / 1000)
      const lengthInFt = parseFloat(totalJointLength);
      const jointWidthMm = parseFloat(jointWidth);
      const thicknessMm = parseFloat(tileThickness);
      
      const result = (lengthInFt / 3.281) * jointWidthMm * thicknessMm * (1.75 / 1000);
      return result;
      
    } else if (totalArea && tileWidth && tileLength && 
               parseFloat(totalArea) > 0 && parseFloat(tileWidth) > 0 && parseFloat(tileLength) > 0) {
      // Calculate from area and tile dimensions - matching original JavaScript formula
      // Formula: (total_area * (((tile_width + tile_height) / (tile_width * tile_height)) * tile_thickness * joint_width * 1.75)) / 10.764
      const areaSqFt = parseFloat(totalArea);
      const tileWidthMm = parseFloat(tileWidth);
      const tileLengthMm = parseFloat(tileLength);
      const jointWidthMm = parseFloat(jointWidth);
      const thicknessMm = parseFloat(tileThickness);
      
      const result = (areaSqFt * (((tileWidthMm + tileLengthMm) / (tileWidthMm * tileLengthMm)) * thicknessMm * jointWidthMm * 1.75)) / 10.764;
      return result;
    }
    
    return 0; // Return 0 if neither calculation method has sufficient data
  };

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-6 text-gray-800">Joint Filler Coverage Calculator</h3>
      <div className="adhesive-calculator">
        <div className="grid lg:grid-cols-2 gap-8 p-8">
          <div className="adhesive-controls">
            {/* Mandatory Fields */}
            <div className="adhesive-section-title">
              <span className="section-number">1</span>
              Enter Joint Width & Tile Thickness (Required)
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Joint Width (1-10) mm *
                </label>
                <input
                  type="number"
                  value={jointWidth}
                  onChange={(e) => setJointWidth(e.target.value)}
                  className="adhesive-input"
                  placeholder="Joint width"
                  min="1"
                  max="10"
                  required
                />
              </div>
              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Tile Thickness (1-5000) mm *
                </label>
                <input
                  type="number"
                  value={tileThickness}
                  onChange={(e) => setTileThickness(e.target.value)}
                  className="adhesive-input"
                  placeholder="Thickness"
                  min="1"
                  max="5000"
                  required
                />
              </div>
            </div>

            {/* Option 1: Area & Tile Dimensions */}
            <div className="adhesive-section-title">
              <span className="section-number">2</span>
              Option 1: Enter Area & Tile Dimensions
            </div>
            
            <div className="adhesive-input-group">
              <label className="adhesive-label">
                Total Area (Sq.Ft)
              </label>
              <input
                type="number"
                value={totalArea}
                onChange={(e) => setTotalArea(e.target.value)}
                className="adhesive-input"
                placeholder="Enter total area"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Tile Width (1-5000) mm
                </label>
                <input
                  type="number"
                  value={tileWidth}
                  onChange={(e) => setTileWidth(e.target.value)}
                  className="adhesive-input"
                  placeholder="Width"
                  min="1"
                  max="5000"
                />
              </div>
              <div className="adhesive-input-group">
                <label className="adhesive-label">
                  Tile Length (1-5000) mm
                </label>
                <input
                  type="number"
                  value={tileLength}
                  onChange={(e) => setTileLength(e.target.value)}
                  className="adhesive-input"
                  placeholder="Length"
                  min="1"
                  max="5000"
                />
              </div>
            </div>

            {/* OR divider */}
            <div className="or-divider">
              <span>OR</span>
            </div>

            {/* Option 2: Direct Joint Length */}
            <div className="adhesive-section-title">
              <span className="section-number">3</span>
              Option 2: Enter Total Joint Length Directly
            </div>
            
            <div className="adhesive-input-group">
              <label className="adhesive-label">
                Total Length of Tile Joint Filler (Ft)
              </label>
              <input
                type="number"
                value={totalJointLength}
                onChange={(e) => setTotalJointLength(e.target.value)}
                className="adhesive-input"
                placeholder="Enter joint length in feet"
              />
            </div>

            {/* Validation Message */}
            {(!jointWidth || !tileThickness) && (
              <div className="validation-message">
                <p>⚠️ Joint Width and Tile Thickness are required fields</p>
              </div>
            )}
          </div>

          <div className="adhesive-results">
            <h4 className="adhesive-result-title">Required Tile Joint Filler</h4>
            
            <div className="joint-filler-results-grid">
              {getAvailableJointFillers().map((jointFiller) => (
                <div key={jointFiller.id} className="joint-filler-result-card">
                  <div className="joint-filler-result-image">
                    <img src={jointFiller.image} alt={jointFiller.name} />
                  </div>
                  <div className="joint-filler-result-content">
                    <h5 className="joint-filler-result-name">{jointFiller.name}</h5>
                    <div className="joint-filler-result-amount">
                      {calculateCoverageForFiller(jointFiller).toFixed(2)} Kg Required
                    </div>
                    <div className="joint-filler-width-info">
                      {jointFiller.widthRange.max === Infinity 
                        ? `Suitable for ${jointFiller.widthRange.min}mm+ joint width`
                        : `Suitable for ${jointFiller.widthRange.min}-${jointFiller.widthRange.max}mm joint width`
                      }
                    </div>
                  </div>
                </div>
              ))}
              {(!jointWidth || !tileThickness) && (
                <div className="no-products-message">
                  <p>Please enter Joint Width and Tile Thickness to see available products and calculations.</p>
                </div>
              )}
              {jointWidth && tileThickness && getAvailableJointFillers().length === 0 && (
                <div className="no-products-message">
                  <p>No suitable joint fillers available for {jointWidth}mm joint width. Please select a joint width between 1-10mm.</p>
                </div>
              )}
              {jointWidth && tileThickness && getAvailableJointFillers().length > 0 && 
               (!totalJointLength || parseFloat(totalJointLength) <= 0) && 
               (!totalArea || !tileWidth || !tileLength || parseFloat(totalArea) <= 0 || parseFloat(tileWidth) <= 0 || parseFloat(tileLength) <= 0) && (
                <div className="validation-message">
                  <p>Please provide either:<br/>
                  • Area + Tile Width + Tile Length, OR<br/>
                  • Total Joint Length
                  </p>
                </div>
              )}
            </div>

            <div className="adhesive-disclaimer">
              <p>
                * This is an estimate based on standard application rates. 
                Actual coverage may vary depending on tile size, joint width, 
                and application technique.
              </p>
            </div>

            <button className="adhesive-contact-btn" onClick={() => { window.location.href = '/contact'; }}>
              Contact for Professional Advice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


const JointFillerVisualizer: React.FC = () => {
    // Generate predefined tiles from assets folder
    const predefinedTiles = React.useMemo(() => {
        const tiles = [];
        // Load .jpg files (tiles 1-15)
        for (let i = 1; i <= 15; i++) {
            tiles.push({
                name: `Tile ${i}`,
                url: `/assets/tiles/tile_${i}.jpg`
            });
        }
        // Load .webp files (tiles 16-27)
        for (let i = 16; i <= 27; i++) {
            tiles.push({
                name: `Tile ${i}`,
                url: `/assets/tiles/tile_${i}.jpg.webp`
            });
        }
        return tiles;
    }, []);
    
    // State management for visualizer settings
    const [activeTileUrl, setActiveTileUrl] = useState(predefinedTiles[0].url);
    const [customTileUrl, setCustomTileUrl] = useState<string | null>(null);
    const [jointColor, setJointColor] = useState('#cccccc');
    const [jointWidth, setJointWidth] = useState(4);
    const [viewMode, setViewMode] = useState<'floor' | 'wall'>('floor');

    // Pre-defined joint/grout colors
    const jointColors = [
        { name: 'White', value: '#ffffff' },
        { name: 'Light Gray', value: '#cccccc' },
        { name: 'Medium Gray', value: '#999999' },
        { name: 'Dark Gray', value: '#666666' },
        { name: 'Black', value: '#333333' },
        { name: 'Beige', value: '#d4c5a3' },
        { name: 'Brown', value: '#8b4513' },
        { name: 'Cream', value: '#f5f5dc' },
        { name: 'Ivory', value: '#fffff0' },
        { name: 'Sand', value: '#c2b280' },
        { name: 'Taupe', value: '#483c32' }, 
        { name: 'Charcoal', value: '#36454f' },
        { name: 'Slate', value: '#708090' },
        { name: 'Silver', value: '#c0c0c0' },
        { name: 'Pearl', value: '#eae0c8' },
        { name: 'Bone', value: '#e3dac9' },
        { name: 'Linen', value: '#faf0e6' },
        { name: 'Mushroom', value: '#ada393' },
        { name: 'Stone', value: '#918e85' },
        { name: 'Cement', value: '#a19d94' },
        { name: 'Ash', value: '#b2beb5' },
        { name: 'Smoke', value: '#848884' },
        { name: 'Concrete', value: '#8d918d' },
        { name: 'Graphite', value: '#41424c' },
        { name: 'Anthracite', value: '#293133' },
    ];

    // Handles user uploading a custom tile image
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const resultUrl = reader.result as string;
                setCustomTileUrl(resultUrl);
                setActiveTileUrl(resultUrl);
            };
            reader.readAsDataURL(file);
        } else {
            console.error("Please select an image file.");
        }
    };

    // Update CSS custom properties when values change
    React.useEffect(() => {
        const sceneElement = document.querySelector('.scene') as HTMLElement;
        if (sceneElement) {
            sceneElement.style.setProperty('--joint-color', jointColor);
            // Set different scaling for row and column gaps
            sceneElement.style.setProperty('--joint-width-row', `${jointWidth * 2}px`); // 1mm = 2px for rows
            sceneElement.style.setProperty('--joint-width-col', `${jointWidth * 1}px`); // 1mm = 1px for columns
            sceneElement.style.setProperty('--tile-texture', `url(${activeTileUrl})`);
        }
        
        // Update grid element directly with different row and column gaps
        const gridElement = document.querySelector(viewMode === 'floor' ? '.floor-grid' : '.wall-grid') as HTMLElement;
        if (gridElement) {
            gridElement.style.rowGap = `${jointWidth * 2}px`; // 1mm = 2px for rows
            gridElement.style.columnGap = `${jointWidth * 1}px`; // 1mm = 1px for columns
            gridElement.style.backgroundColor = jointColor;
        }
        
        // Make sure all tiles have proper sizing
        const tileElements = document.querySelectorAll('.tile') as NodeListOf<HTMLElement>;
        tileElements.forEach(tile => {
            tile.style.backgroundImage = `url(${activeTileUrl})`;
        });
    }, [activeTileUrl, jointColor, jointWidth, viewMode]);

    return (
        <div className="joint-visualizer-container">
            <h3 className="joint-visualizer-header">Tile Joint Filler Visualizer</h3>
            <p className="joint-visualizer-description">See your design come to life. Choose a tile, pick a grout color, and set the joint width.</p>
            
            <div className="joint-visualizer-content">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* --- Controls Panel --- */}
                    <div className="w-full lg:w-1/3 joint-controls-panel">
                        <div className="space-y-6">
                            {/* View Mode Tabs */}
                            <div className="joint-control-section">
                                <h3 className="joint-control-title">Surface Type</h3>
                                <div className="view-mode-tabs">
                                    <button
                                        className={`view-mode-tab ${viewMode === 'floor' ? 'active' : ''}`}
                                        onClick={() => setViewMode('floor')}
                                    >
                                        🏠 Floor View
                                    </button>
                                    <button
                                        className={`view-mode-tab ${viewMode === 'wall' ? 'active' : ''}`}
                                        onClick={() => setViewMode('wall')}
                                    >
                                        🧱 Wall View
                                    </button>
                                </div>
                            </div>

                            <div className="joint-control-section">
                                <h3 className="joint-control-title">1. Choose Tile Texture</h3>
                                <div className="tile-selector-grid">
                                    {predefinedTiles.map((tile, index) => (
                                        <div 
                                            key={index} 
                                            onClick={() => setActiveTileUrl(tile.url)} 
                                            className={`tile-selector ${activeTileUrl === tile.url ? 'active' : ''}`}
                                        >
                                            <img 
                                                src={tile.url} 
                                                alt={`Tile ${index + 1}`}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <label htmlFor="custom-tile-upload" className={`custom-tile-upload ${activeTileUrl === customTileUrl && customTileUrl ? 'active' : ''}`}>
                                        {customTileUrl ? (
                                            <div className="upload-content">
                                                <img src={customTileUrl} className="custom-tile-preview" alt="Custom tile preview"/>
                                                <div className="upload-text">
                                                    <span className="upload-title">Custom Tile Active</span>
                                                    <span className="upload-subtitle">Click to change</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="upload-content">
                                                <div className="upload-icon">
                                                    📁
                                                </div>
                                                <div className="upload-text">
                                                    <span className="upload-title">Upload Your Own Tile</span>
                                                </div>
                                            </div>
                                        )}
                                    </label>
                                    <input type="file" id="custom-tile-upload" className="hidden" accept="image/*" onChange={handleFileChange} />
                                </div>
                            </div>

                            <div className="joint-control-section">
                                <h3 className="joint-control-title">2. Select Joint Width</h3>
                                <label htmlFor="jointWidthDropdown" className="sr-only">Joint Width : </label>
                                <select
                                  id="jointWidthDropdown"
                                  value={jointWidth}
                                  onChange={(e) => setJointWidth(parseInt(e.target.value))}
                                  className="joint-width-select"
                                  aria-label="Joint Width"
                                >
                                  {Array.from({ length: 10 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                      Joint Filler Size {i + 1}mm
                                    </option>
                                  ))}
                                </select>
                            </div>

                            <div className="joint-control-section">
                                <h3 className="joint-control-title">3. Pick Joint Color</h3>
                                <div className="color-grid">
                                    {jointColors.map((color) => (
                                        <button
                                            key={color.value}
                                            title={color.name}
                                            onClick={() => setJointColor(color.value)}
                                            className={`color-button ${jointColor === color.value ? 'active' : ''}`}
                                            style={{ '--color-value': color.value } as React.CSSProperties}
                                        >
                                            {jointColor === color.value && (
                                                <span className="color-checkmark">✓</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <div className="color-info">
                                    Selected: <span className="color-name">{jointColors.find(c => c.value === jointColor)?.name}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* --- Preview Section --- */}
                    <div className="w-full lg:w-2/3 joint-preview-panel">
                        <h4 className="preview-title">{viewMode === 'floor' ? 'Floor Preview' : 'Wall Preview'}</h4>
                        <div className={viewMode === 'floor' ? "scene" : "scene wall-scene"}>
                            <img 
                                src={viewMode === 'floor' ? "/assets/floor.webp" : "/assets/wall.webp"} 
                                className="room-background" 
                                alt={viewMode === 'floor' ? "Empty Room Floor" : "Empty Room Wall"} 
                            />
                            <div className={viewMode === 'floor' ? 'floor-grid' : 'wall-grid'}>
                                {[...Array(34)].map((_, i) => (
                                    <div key={i} className="tile" />
                                ))}
                            </div>
                        </div>
                        <p className="preview-info">
                            Surface: {viewMode === 'floor' ? 'Floor' : 'Wall'} | 
                            Tile: {predefinedTiles.findIndex(t => t.url === activeTileUrl) + 1 || 'Custom'} | 
                            Joint: {jointColors.find(c => c.value === jointColor)?.name} ({jointWidth}mm)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Tools;
 