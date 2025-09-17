# RTRWH Assessment Tool - MVP Demo

## Project Overview

This is a Minimum Viable Product (MVP) demo for the **Rooftop Rainwater Harvesting (RTRWH) Assessment Tool** developed for the Central Ground Water Board (CGWB), Ministry of Jal Shakti, Government of India.

### Problem Statement
**ID: 25065** - Designing and development of an application for on spot assessment of Roof Top Rain water harvesting and artificial recharge potential and size of the RTRWH and AR.

## Features

### Core Functionality
- **Feasibility Assessment**: Evaluates RTRWH potential based on location, roof area, rainfall, and soil conditions
- **Structure Recommendations**: Suggests appropriate rainwater harvesting structures
- **Cost Estimation**: Provides detailed cost breakdown and payback analysis  
- **Technical Specifications**: Calculates dimensions and material requirements
- **Regional Data Integration**: Uses location-specific rainfall and groundwater data
- **Multi-language Support**: English and Hindi interface

### Key Outputs
1. **Feasibility Status** - Highly Feasible/Feasible/Moderately Feasible/Low Feasibility
2. **Annual Harvesting Potential** - Estimated water collection in liters per year
3. **Recommended Structure Type** - Best suited RTRWH system for the property
4. **Cost Analysis** - Installation costs, payback period, and ROI calculations
5. **Technical Specifications** - Detailed dimensions and material requirements
6. **Environmental Impact** - CO₂ savings and sustainability metrics

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Responsive CSS with CSS Grid and Flexbox
- **Architecture**: Component-based JavaScript classes
- **Data**: JSON-based mock data for demonstration
- **Compatibility**: Works in all modern browsers

## Project Structure

```
RTRWH-Assessment-App/
├── index.html              # Main application interface
├── css/
│   └── styles.css          # Complete styling and responsive design
├── js/
│   ├── app.js              # Main application logic and calculations
│   ├── calculations.js     # Advanced scientific calculations
│   └── language.js         # English-Hindi language support
├── data/
│   └── mockData.json       # Sample data for states, costs, regulations
├── images/                 # Placeholder for images and icons
└── README.md               # This file
```

## Installation & Setup

### 1. Download/Clone the Project
```bash
# Option 1: If using Git
git clone [repository-url]
cd RTRWH-Assessment-App

# Option 2: Extract from ZIP file
# Extract all files to RTRWH-Assessment-App folder
```

### 2. Local Development
Since this is a pure HTML/CSS/JavaScript application, simply:

```bash
# Open index.html in any modern web browser
# OR use a local server (recommended)

# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

### 3. Access the Application
Open your browser and navigate to:
- Direct file: `file:///path/to/RTRWH-Assessment-App/index.html`
- Local server: `http://localhost:8000`

## Usage Guide

### 1. Basic Assessment
1. **Enter Personal Information**
   - Name and contact details
   - Complete address with PIN code

2. **Property Details**
   - Select state and enter district
   - Enter roof area in square meters
   - Specify number of dwellers
   - Provide available open space

3. **Technical Information**
   - Select roof type (Concrete/Tile/Metal/Asbestos)
   - Choose current water source
   - Optional: Specify soil type if known

4. **Generate Assessment**
   - Click "Calculate Assessment" button
   - Wait for processing (includes simulated delay)
   - Review comprehensive results

### 2. Understanding Results

#### Feasibility Status
- **Highly Feasible (80-100%)**: Excellent conditions for implementation
- **Feasible (60-79%)**: Good conditions with minor modifications needed
- **Moderately Feasible (40-59%)**: Possible with significant improvements
- **Low Feasibility (<40%)**: Challenging conditions, alternatives recommended

#### Structure Types
- **Recharge Pit with Storage Tank**: Best for high infiltration soils
- **Underground Storage Tank**: Suitable for low infiltration areas
- **Recharge Well**: Good for moderate space availability
- **Rooftop Storage with Filter**: Ideal for limited space

#### Cost Analysis
- **Installation Cost**: Complete setup including materials and labor
- **Annual Savings**: Money saved on water bills
- **Payback Period**: Time to recover investment
- **10-Year Net Benefit**: Long-term financial advantage

### 3. Language Support
- Click the language toggle button (हिन्दी/English) in header
- Interface dynamically switches between English and Hindi
- All form elements, results, and messages are translated

### 4. Report Generation
- Click "Download Report" after assessment completion
- Generates text file with complete assessment summary
- Includes all technical specifications and cost analysis

## Scientific Basis

### Calculation Methodology
The application uses scientifically validated formulas:

#### Rainwater Harvesting Potential
```
V = A × R × C × E
Where:
V = Volume of water harvested (liters)
A = Catchment area (m²)
R = Annual rainfall (mm)
C = Runoff coefficient (0.75-0.90)
E = System efficiency (0.85)
```

#### Feasibility Scoring (100-point scale)
- **Roof Area Factor (25%)**: Based on catchment potential
- **Rainfall Factor (30%)**: Regional annual precipitation
- **Open Space Factor (20%)**: Available area for structures
- **Water Demand Factor (15%)**: Per capita consumption analysis
- **Soil Infiltration Factor (10%)**: Groundwater recharge potential

### Data Sources (Mock Implementation)
- **Rainfall Data**: Based on IMD (India Meteorological Department) patterns
- **Groundwater Information**: CGWB aquifer mapping data
- **Cost Estimates**: Current market rates (2024)
- **Regional Policies**: State-specific incentives and regulations

## Demo Data

### Supported States
- Uttar Pradesh (UP)
- Maharashtra (MH)  
- Karnataka (KA)
- Tamil Nadu (TN)
- Gujarat (GJ)
- Rajasthan (RJ)

### Sample Test Cases
1. **High Feasibility**: Large roof (>200 sq.m), good rainfall state (KA/MH)
2. **Moderate Feasibility**: Medium roof (100 sq.m), average conditions
3. **Low Feasibility**: Small roof (<50 sq.m), low rainfall state (RJ)

## Technical Specifications

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Mobile browsers (responsive design)

### Performance
- Lightweight: <500KB total size
- Fast loading: <2 seconds on 3G
- Responsive: Works on all screen sizes

### Accessibility
- WCAG 2.1 compliant design
- Keyboard navigation support
- High contrast mode compatible
- Screen reader friendly

## Future Enhancements (Production Version)

### Technical Improvements
1. **Real-time Data Integration**
   - IMD weather API for accurate rainfall data
   - CGWB groundwater database connectivity
   - Live cost index updates

2. **Advanced Features**
   - GPS-based location detection
   - Satellite imagery integration for roof area calculation
   - 3D structure visualization
   - PDF report generation with charts

3. **User Experience**
   - Progressive Web App (PWA) capabilities
   - Offline functionality
   - User account management
   - Assessment history tracking

4. **Scale and Performance**
   - Backend API integration
   - Database storage for assessments
   - Bulk assessment capabilities
   - Analytics dashboard for administrators

### Regional Expansion
- Support for all Indian states and Union Territories
- District-level rainfall and groundwater data
- Local language support (Bengali, Telugu, Marathi, etc.)
- Regional cost variations and supplier networks

## Contributing

This is a demo MVP for evaluation purposes. For the production version:
1. Follow CGWB technical guidelines
2. Integrate with government databases
3. Ensure data security and privacy compliance
4. Include rigorous testing and validation

## License

Developed for Central Ground Water Board (CGWB), Ministry of Jal Shakti, Government of India.

## Contact

For technical queries and production deployment:
- **Organization**: Central Ground Water Board (CGWB)
- **Ministry**: Jal Shakti, Government of India
- **Theme**: Smart Automation - Problem Statement ID 25065

---

## Quick Start Demo

1. Open `index.html` in your browser
2. Try these sample inputs:
   - **Name**: Demo User
   - **State**: Karnataka  
   - **District**: Bangalore
   - **Roof Area**: 150 sq.m
   - **Dwellers**: 4
   - **Open Space**: 50 sq.m
   - **Roof Type**: Concrete/RCC
   - **Water Source**: Municipal Supply
3. Click "Calculate Assessment" to see results
4. Toggle language to test Hindi interface
5. Download the generated report

**Expected Result**: Highly Feasible with Underground Storage Tank recommendation, ~₹45,000 estimated cost, 2.1 years payback period.

This MVP demonstrates the core concept and can be enhanced based on feedback and requirements for production deployment.