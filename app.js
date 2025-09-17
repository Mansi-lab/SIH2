// RTRWH Assessment Application - Main JavaScript File
// Central Ground Water Board (CGWB) - Ministry of Jal Shakti

class RTRWHAssessment {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        console.log('RTRWH Assessment Tool initialized');
        this.form = document.getElementById('rtrwhForm');
        this.resultsSection = document.getElementById('resultsSection');
        this.assessmentForm = document.getElementById('assessmentForm');
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.processAssessment();
        });

        // Form reset
        this.form.addEventListener('reset', () => {
            this.hideResults();
        });

        // State change for location-based data
        document.getElementById('state').addEventListener('change', (e) => {
            this.updateLocationData(e.target.value);
        });
    }

    processAssessment() {
        // Show loading state
        this.showLoading();

        // Collect form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Add numeric conversions
        data.roofArea = parseFloat(data.roofArea);
        data.dwellers = parseInt(data.dwellers);
        data.openSpace = parseFloat(data.openSpace);

        // Perform calculations
        const results = this.calculateAssessment(data);

        // Display results
        setTimeout(() => {
            this.displayResults(results);
            this.hideLoading();
        }, 1500); // Simulate processing time
    }

    calculateAssessment(data) {
        // Get location-based data
        const locationData = this.getLocationData(data.state, data.district);
        
        // Calculate runoff potential
        const runoffData = this.calculateRunoff(data.roofArea, data.roofType, locationData.annualRainfall);
        
        // Assess feasibility
        const feasibility = this.assessFeasibility(data, locationData);
        
        // Determine recommended structure
        const structure = this.recommendStructure(data, feasibility, locationData);
        
        // Calculate costs
        const costs = this.calculateCosts(structure, data.roofArea, data.openSpace);
        
        // Perform cost-benefit analysis
        const costBenefit = this.costBenefitAnalysis(costs, runoffData, data.dwellers);

        return {
            locationData,
            runoffData,
            feasibility,
            structure,
            costs,
            costBenefit,
            inputData: data
        };
    }

    getLocationData(state, district) {
        // Mock location-based data - In production, this would come from APIs or databases
        const locationDatabase = {
            'UP': {
                annualRainfall: 1050,
                principalAquifer: 'Alluvium',
                groundwaterDepth: '8-15m',
                soilInfiltration: 'Medium',
                climateZone: 'Semi-arid'
            },
            'MH': {
                annualRainfall: 1200,
                principalAquifer: 'Basalt',
                groundwaterDepth: '5-20m',
                soilInfiltration: 'Low-Medium',
                climateZone: 'Semi-arid'
            },
            'KA': {
                annualRainfall: 1350,
                principalAquifer: 'Granite-Gneiss',
                groundwaterDepth: '10-25m',
                soilInfiltration: 'Low',
                climateZone: 'Sub-humid'
            },
            'TN': {
                annualRainfall: 950,
                principalAquifer: 'Crystalline',
                groundwaterDepth: '6-18m',
                soilInfiltration: 'Low',
                climateZone: 'Semi-arid'
            },
            'GJ': {
                annualRainfall: 800,
                principalAquifer: 'Alluvium',
                groundwaterDepth: '15-40m',
                soilInfiltration: 'Medium',
                climateZone: 'Arid'
            },
            'RJ': {
                annualRainfall: 650,
                principalAquifer: 'Sandstone',
                groundwaterDepth: '20-50m',
                soilInfiltration: 'Medium-High',
                climateZone: 'Arid'
            }
        };

        return locationDatabase[state] || {
            annualRainfall: 1000,
            principalAquifer: 'Mixed',
            groundwaterDepth: '10-20m',
            soilInfiltration: 'Medium',
            climateZone: 'Sub-humid'
        };
    }

    calculateRunoff(roofArea, roofType, annualRainfall) {
        // Runoff coefficients for different roof types
        const runoffCoefficients = {
            'concrete': 0.85,
            'tile': 0.75,
            'metal': 0.90,
            'asbestos': 0.80
        };

        const coefficient = runoffCoefficients[roofType] || 0.80;
        
        // Calculate annual runoff in liters
        // Formula: Area (m²) × Rainfall (mm) × Runoff Coefficient
        const annualRunoff = roofArea * annualRainfall * coefficient;
        
        // Calculate monthly average
        const monthlyAverage = annualRunoff / 12;
        
        // Calculate first flush to be discarded (first 1-2mm)
        const firstFlushLoss = roofArea * 2; // 2mm first flush
        const harvestableWater = Math.max(0, annualRunoff - firstFlushLoss);

        return {
            annualRunoff: Math.round(annualRunoff),
            harvestableWater: Math.round(harvestableWater),
            monthlyAverage: Math.round(monthlyAverage),
            coefficient,
            firstFlushLoss: Math.round(firstFlushLoss)
        };
    }

    assessFeasibility(data, locationData) {
        let feasibilityScore = 0;
        let factors = [];

        // Roof area factor (25% weightage)
        if (data.roofArea >= 100) {
            feasibilityScore += 25;
            factors.push('Adequate roof area');
        } else if (data.roofArea >= 50) {
            feasibilityScore += 18;
            factors.push('Moderate roof area');
        } else {
            feasibilityScore += 10;
            factors.push('Limited roof area');
        }

        // Rainfall factor (30% weightage)
        if (locationData.annualRainfall >= 1000) {
            feasibilityScore += 30;
            factors.push('Good rainfall');
        } else if (locationData.annualRainfall >= 600) {
            feasibilityScore += 22;
            factors.push('Moderate rainfall');
        } else {
            feasibilityScore += 15;
            factors.push('Low rainfall');
        }

        // Open space factor (20% weightage)
        if (data.openSpace >= 50) {
            feasibilityScore += 20;
            factors.push('Sufficient space for structures');
        } else if (data.openSpace >= 20) {
            feasibilityScore += 15;
            factors.push('Moderate space available');
        } else {
            feasibilityScore += 8;
            factors.push('Limited space');
        }

        // Water demand factor (15% weightage)
        const perCapitaDemand = 150; // liters per day per person
        const annualDemand = data.dwellers * perCapitaDemand * 365;
        
        if (annualDemand <= 50000) {
            feasibilityScore += 15;
            factors.push('Low water demand');
        } else if (annualDemand <= 100000) {
            feasibilityScore += 12;
            factors.push('Moderate water demand');
        } else {
            feasibilityScore += 8;
            factors.push('High water demand');
        }

        // Soil infiltration factor (10% weightage)
        if (locationData.soilInfiltration === 'High') {
            feasibilityScore += 10;
        } else if (locationData.soilInfiltration === 'Medium') {
            feasibilityScore += 8;
        } else {
            feasibilityScore += 5;
        }

        // Determine status
        let status, description, recommendation;
        
        if (feasibilityScore >= 80) {
            status = 'Highly Feasible';
            description = 'Excellent conditions for RTRWH implementation';
            recommendation = 'Proceed with full-scale implementation';
        } else if (feasibilityScore >= 60) {
            status = 'Feasible';
            description = 'Good conditions for RTRWH with minor modifications';
            recommendation = 'Implement with optimized design';
        } else if (feasibilityScore >= 40) {
            status = 'Moderately Feasible';
            description = 'RTRWH possible with significant improvements';
            recommendation = 'Consider phased implementation';
        } else {
            status = 'Low Feasibility';
            description = 'Challenging conditions, alternative solutions recommended';
            recommendation = 'Focus on water conservation measures';
        }

        return {
            score: feasibilityScore,
            status,
            description,
            recommendation,
            factors
        };
    }

    recommendStructure(data, feasibility, locationData) {
        let structures = [];
        let primaryStructure = '';
        let specifications = {};

        // Determine primary structure based on space and feasibility
        if (data.openSpace >= 50 && feasibility.score >= 60) {
            if (locationData.soilInfiltration === 'High' || locationData.soilInfiltration === 'Medium') {
                primaryStructure = 'Recharge Pit with Storage Tank';
                specifications = this.calculateRechargePitSpecs(data);
            } else {
                primaryStructure = 'Underground Storage Tank';
                specifications = this.calculateStorageSpecs(data);
            }
        } else if (data.openSpace >= 20) {
            primaryStructure = 'Recharge Well';
            specifications = this.calculateRechargeWellSpecs(data);
        } else {
            primaryStructure = 'Rooftop Storage with Filter';
            specifications = this.calculateRooftopStorageSpecs(data);
        }

        // Add complementary structures
        structures.push(primaryStructure);
        
        if (data.roofArea >= 100) {
            structures.push('First Flush Diverter');
            structures.push('Sand-Gravel Filter');
        }

        if (data.openSpace >= 30) {
            structures.push('Percolation Trench');
        }

        return {
            primary: primaryStructure,
            complementary: structures,
            specifications
        };
    }

    calculateRechargePitSpecs(data) {
        // Calculate pit dimensions based on roof area and soil type
        const volume = Math.max(5, data.roofArea * 0.1); // Minimum 5 cubic meters
        const length = Math.min(4, Math.sqrt(volume));
        const width = length;
        const depth = volume / (length * width);

        return {
            type: 'Recharge Pit',
            dimensions: `${length.toFixed(1)}m × ${width.toFixed(1)}m × ${depth.toFixed(1)}m`,
            volume: `${volume.toFixed(1)} cubic meters`,
            materials: ['Brick/Stone masonry', 'Gravel (20-40mm)', 'Coarse sand', 'Geotextile fabric'],
            capacity: `${Math.round(volume * 1000)} liters`
        };
    }

    calculateStorageSpecs(data) {
        const dailyConsumption = data.dwellers * 40; // 40L per person for harvested water
        const storageCapacity = dailyConsumption * 15; // 15 days storage

        return {
            type: 'Underground Storage Tank',
            capacity: `${storageCapacity} liters`,
            dimensions: this.calculateTankDimensions(storageCapacity),
            materials: ['RCC/Ferrocement', 'Waterproofing compound', 'Pump and accessories'],
            features: ['Inlet filter', 'Overflow outlet', 'Cleaning access']
        };
    }

    calculateRechargeWellSpecs(data) {
        const diameter = 1.5; // meters
        const depth = Math.min(10, Math.max(3, data.openSpace * 0.2));

        return {
            type: 'Recharge Well',
            dimensions: `Diameter: ${diameter}m, Depth: ${depth.toFixed(1)}m`,
            materials: ['Concrete rings', 'Gravel filter media', 'Perforated PVC pipes'],
            capacity: `Recharge rate: ${Math.round(data.roofArea * 0.8)} L/hr during rainfall`
        };
    }

    calculateRooftopStorageSpecs(data) {
        const capacity = Math.min(2000, data.roofArea * 10); // Max 2000L for rooftop

        return {
            type: 'Rooftop Storage Tank',
            capacity: `${capacity} liters`,
            materials: ['HDPE/Fiberglass tank', 'Sand-gravel filter', 'PVC piping'],
            features: ['Mosquito-proof cover', 'Tap for extraction', 'Overflow system']
        };
    }

    calculateTankDimensions(capacity) {
        // Calculate cubic tank dimensions
        const volume = capacity / 1000; // Convert to cubic meters
        const side = Math.cbrt(volume);
        return `${side.toFixed(1)}m × ${side.toFixed(1)}m × ${side.toFixed(1)}m (approx)`;
    }

    calculateCosts(structure, roofArea, openSpace) {
        // Cost estimates in INR (2024 rates)
        const costFactors = {
            'Recharge Pit with Storage Tank': {
                base: 25000,
                perSqm: 150,
                materials: 0.6,
                labor: 0.4
            },
            'Underground Storage Tank': {
                base: 35000,
                perSqm: 200,
                materials: 0.65,
                labor: 0.35
            },
            'Recharge Well': {
                base: 15000,
                perSqm: 100,
                materials: 0.55,
                labor: 0.45
            },
            'Rooftop Storage with Filter': {
                base: 12000,
                perSqm: 80,
                materials: 0.7,
                labor: 0.3
            }
        };

        const structureCosts = costFactors[structure.primary] || costFactors['Recharge Well'];
        
        const baseCost = structureCosts.base;
        const areaCost = roofArea * structureCosts.perSqm;
        const totalCost = baseCost + areaCost;

        // Add complementary structure costs
        const complementaryCost = structure.complementary.length * 3000;
        const grandTotal = totalCost + complementaryCost;

        // Add maintenance cost estimate
        const annualMaintenance = grandTotal * 0.05; // 5% of installation cost

        return {
            installation: Math.round(grandTotal),
            materials: Math.round(grandTotal * structureCosts.materials),
            labor: Math.round(grandTotal * structureCosts.labor),
            annualMaintenance: Math.round(annualMaintenance),
            breakdown: {
                primary: Math.round(totalCost),
                complementary: Math.round(complementaryCost),
                total: Math.round(grandTotal)
            }
        };
    }

    costBenefitAnalysis(costs, runoffData, dwellers) {
        // Calculate savings
        const municipalWaterCost = 2.5; // INR per liter (average)
        const annualSavings = runoffData.harvestableWater * municipalWaterCost;
        
        // Payback period
        const paybackYears = costs.installation / (annualSavings - costs.annualMaintenance);
        
        // Environmental benefits
        const co2Savings = runoffData.harvestableWater * 0.0004; // kg CO2 per liter saved
        
        // Water security benefits
        const emergencyDays = runoffData.harvestableWater / (dwellers * 20); // Emergency supply days

        return {
            annualSavings: Math.round(annualSavings),
            paybackPeriod: Math.max(0, paybackYears).toFixed(1),
            co2Reduction: Math.round(co2Savings),
            emergencySupply: Math.round(emergencyDays),
            netBenefit10Years: Math.round((annualSavings * 10) - costs.installation - (costs.annualMaintenance * 10))
        };
    }

    displayResults(results) {
        // Update feasibility status
        document.getElementById('feasibilityStatus').textContent = results.feasibility.status;
        document.getElementById('feasibilityDesc').textContent = results.feasibility.description;

        // Update harvesting potential
        document.getElementById('harvestingPotential').textContent = results.runoffData.harvestableWater.toLocaleString();

        // Update recommended structure
        document.getElementById('recommendedStructure').textContent = results.structure.primary;

        // Update estimated cost
        document.getElementById('estimatedCost').textContent = '₹ ' + results.costs.installation.toLocaleString();

        // Update location information
        document.getElementById('annualRainfall').textContent = results.locationData.annualRainfall + ' mm';
        document.getElementById('principalAquifer').textContent = results.locationData.principalAquifer;
        document.getElementById('groundwaterDepth').textContent = results.locationData.groundwaterDepth;

        // Update technical specifications
        const specsHtml = this.generateTechnicalSpecs(results.structure.specifications);
        document.getElementById('technicalSpecs').innerHTML = specsHtml;

        // Update cost-benefit analysis
        const costBenefitHtml = this.generateCostBenefitHtml(results.costBenefit, results.costs);
        document.getElementById('costBenefitAnalysis').innerHTML = costBenefitHtml;

        // Show results section
        this.showResults();
        
        // Store results for report generation
        this.currentResults = results;
    }

    generateTechnicalSpecs(specs) {
        let html = '<div class="tech-specs">';
        
        if (specs.type) {
            html += `<h5>Structure Type: ${specs.type}</h5>`;
        }
        
        if (specs.dimensions) {
            html += `<p><strong>Dimensions:</strong> ${specs.dimensions}</p>`;
        }
        
        if (specs.capacity) {
            html += `<p><strong>Capacity:</strong> ${specs.capacity}</p>`;
        }
        
        if (specs.volume) {
            html += `<p><strong>Volume:</strong> ${specs.volume}</p>`;
        }

        if (specs.materials && specs.materials.length > 0) {
            html += '<p><strong>Required Materials:</strong></p><ul>';
            specs.materials.forEach(material => {
                html += `<li>${material}</li>`;
            });
            html += '</ul>';
        }

        if (specs.features && specs.features.length > 0) {
            html += '<p><strong>Key Features:</strong></p><ul>';
            specs.features.forEach(feature => {
                html += `<li>${feature}</li>`;
            });
            html += '</ul>';
        }

        html += '</div>';
        return html;
    }

    generateCostBenefitHtml(costBenefit, costs) {
        return `
            <div class="cost-benefit">
                <div class="benefit-grid">
                    <div class="benefit-item">
                        <strong>Annual Water Savings:</strong>
                        <span>₹ ${costBenefit.annualSavings.toLocaleString()}</span>
                    </div>
                    <div class="benefit-item">
                        <strong>Payback Period:</strong>
                        <span>${costBenefit.paybackPeriod} years</span>
                    </div>
                    <div class="benefit-item">
                        <strong>CO₂ Reduction:</strong>
                        <span>${costBenefit.co2Reduction} kg/year</span>
                    </div>
                    <div class="benefit-item">
                        <strong>Emergency Supply:</strong>
                        <span>${costBenefit.emergencySupply} days</span>
                    </div>
                    <div class="benefit-item">
                        <strong>10-Year Net Benefit:</strong>
                        <span class="${costBenefit.netBenefit10Years > 0 ? 'positive' : 'negative'}">
                            ₹ ${costBenefit.netBenefit10Years.toLocaleString()}
                        </span>
                    </div>
                    <div class="benefit-item">
                        <strong>Annual Maintenance:</strong>
                        <span>₹ ${costs.annualMaintenance.toLocaleString()}</span>
                    </div>
                </div>
            </div>
            <style>
                .benefit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
                .benefit-item { display: flex; justify-content: space-between; padding: 0.75rem; background: #f8f9fa; border-radius: 8px; }
                .benefit-item strong { color: #333; }
                .benefit-item .positive { color: #4caf50; font-weight: bold; }
                .benefit-item .negative { color: #f44336; font-weight: bold; }
            </style>
        `;
    }

    showResults() {
        this.resultsSection.style.display = 'block';
        this.resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    hideResults() {
        this.resultsSection.style.display = 'none';
    }

    showLoading() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading"></div> Processing...';
        submitBtn.disabled = true;
        submitBtn.dataset.originalText = originalText;
    }

    hideLoading() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = submitBtn.dataset.originalText;
        submitBtn.disabled = false;
    }

    updateLocationData(state) {
        // This would typically fetch real data from APIs
        console.log('Location updated:', state);
    }
}

// Global functions for button actions
function generateReport() {
    if (!window.rtrwhApp.currentResults) {
        alert('No assessment data available. Please complete an assessment first.');
        return;
    }

    // Simple report generation (in production, this would generate a PDF)
    const results = window.rtrwhApp.currentResults;
    const reportContent = `
RTRWH Assessment Report
Generated: ${new Date().toLocaleDateString()}

Property Details:
- Owner: ${results.inputData.userName}
- Location: ${results.inputData.district}, ${results.inputData.state}
- Roof Area: ${results.inputData.roofArea} sq.m
- Dwellers: ${results.inputData.dwellers}

Assessment Results:
- Feasibility: ${results.feasibility.status}
- Annual Harvesting Potential: ${results.runoffData.harvestableWater.toLocaleString()} liters
- Recommended Structure: ${results.structure.primary}
- Estimated Cost: ₹ ${results.costs.installation.toLocaleString()}
- Payback Period: ${results.costBenefit.paybackPeriod} years

Generated by CGWB RTRWH Assessment Tool
    `;

    // Create and download as text file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RTRWH_Assessment_${results.inputData.userName.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function resetAssessment() {
    document.getElementById('rtrwhForm').reset();
    window.rtrwhApp.hideResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.rtrwhApp = new RTRWHAssessment();
    console.log('RTRWH Assessment Application loaded successfully');
});