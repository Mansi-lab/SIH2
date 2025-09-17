// RTRWH Assessment - Advanced Calculation Algorithms
// Scientific calculations based on CGWB guidelines

class RTRWHCalculations {
    static getRainwaterHarvestingPotential(roofArea, annualRainfall, runoffCoefficient = 0.8) {
        /**
         * Calculate rainwater harvesting potential
         * Formula: V = A × R × C × E
         * Where:
         * V = Volume of water harvested (liters)
         * A = Catchment area (m²)
         * R = Annual rainfall (mm)
         * C = Runoff coefficient
         * E = Efficiency factor (0.85 for good system)
         */
        const efficiency = 0.85;
        const potential = roofArea * annualRainfall * runoffCoefficient * efficiency;
        return Math.round(potential);
    }

    static calculateRechargeStructureSize(waterVolume, soilType, groundwaterDepth) {
        /**
         * Calculate recharge structure dimensions based on scientific principles
         */
        const infiltrationRates = {
            'sandy': 50,      // mm/hr
            'loamy': 25,      // mm/hr
            'clay': 5,        // mm/hr
            'rocky': 15,      // mm/hr
            'mixed': 20       // mm/hr
        };

        const rate = infiltrationRates[soilType] || 20;
        const dailyVolume = waterVolume / 365; // Daily average
        const requiredArea = dailyVolume / (rate * 24 / 1000); // m²
        
        // Calculate pit dimensions (square pit)
        const side = Math.sqrt(requiredArea);
        const depth = Math.min(3, Math.max(1.5, groundwaterDepth * 0.6));

        return {
            dimensions: {
                length: Math.ceil(side),
                width: Math.ceil(side),
                depth: depth
            },
            infiltrationRate: rate,
            effectiveArea: requiredArea
        };
    }

    static getGroundwaterRechargeRate(rainfall, catchmentArea, soilInfiltration) {
        /**
         * Calculate estimated groundwater recharge rate
         */
        const infiltrationFactors = {
            'High': 0.25,
            'Medium': 0.15,
            'Low': 0.08,
            'Medium-High': 0.20
        };

        const factor = infiltrationFactors[soilInfiltration] || 0.15;
        const rechargeRate = rainfall * catchmentArea * factor;
        return Math.round(rechargeRate);
    }

    static calculateFirstFlushVolume(roofArea, firstFlushDepth = 2) {
        /**
         * Calculate first flush volume to be discarded
         * First flush contains most contaminants
         */
        return roofArea * firstFlushDepth; // liters
    }

    static calculateStorageRequirement(dailyConsumption, storageDays = 10) {
        /**
         * Calculate storage tank capacity requirement
         */
        return dailyConsumption * storageDays;
    }

    static getWaterQualityFactors(roofType, environment = 'urban') {
        /**
         * Water quality factors for different roof types and environments
         */
        const qualityFactors = {
            concrete: {
                urban: { pH: 'Slightly alkaline', contamination: 'Medium', treatment: 'Basic filtration' },
                rural: { pH: 'Neutral', contamination: 'Low', treatment: 'Minimal' }
            },
            tile: {
                urban: { pH: 'Neutral', contamination: 'Low', treatment: 'Basic filtration' },
                rural: { pH: 'Neutral', contamination: 'Very low', treatment: 'Minimal' }
            },
            metal: {
                urban: { pH: 'Slightly acidic', contamination: 'High', treatment: 'Advanced filtration' },
                rural: { pH: 'Neutral', contamination: 'Medium', treatment: 'Basic filtration' }
            },
            asbestos: {
                urban: { pH: 'Alkaline', contamination: 'High', treatment: 'Advanced filtration' },
                rural: { pH: 'Slightly alkaline', contamination: 'Medium', treatment: 'Basic filtration' }
            }
        };

        return qualityFactors[roofType]?.[environment] || qualityFactors.concrete.urban;
    }

    static calculateCostEstimate(structureType, capacity, materials = {}) {
        /**
         * Calculate detailed cost estimates based on current market rates
         */
        const baseCosts = {
            'Recharge Pit': {
                excavation: 200,    // per cubic meter
                masonry: 2500,      // per cubic meter
                filter_media: 1500, // per cubic meter
                labor: 300          // per day
            },
            'Storage Tank': {
                tank_cost: 25,      // per liter capacity
                plumbing: 5000,     // fixed cost
                installation: 8000,  // fixed cost
                accessories: 3000    // fixed cost
            },
            'Recharge Well': {
                boring: 800,        // per meter depth
                casing: 1200,       // per meter
                filter_media: 2000, // fixed cost
                labor: 500          // per day
            }
        };

        // This would be expanded with detailed calculations
        return baseCosts[structureType] || baseCosts['Recharge Pit'];
    }

    static getMaintenanceSchedule(structureType) {
        /**
         * Provide maintenance schedule for different structure types
         */
        const schedules = {
            'Recharge Pit': {
                monthly: ['Check inlet screens', 'Remove debris'],
                quarterly: ['Inspect filter media', 'Clean overflow'],
                annually: ['Replace filter media', 'De-silt pit', 'Structural inspection']
            },
            'Storage Tank': {
                monthly: ['Check water quality', 'Clean tank walls'],
                quarterly: ['Inspect fittings', 'Check pump operation'],
                annually: ['Full tank cleaning', 'Replace filters', 'System overhaul']
            },
            'Recharge Well': {
                monthly: ['Check well head', 'Monitor recharge rate'],
                quarterly: ['Water level monitoring', 'Check pump if any'],
                annually: ['Well cleaning', 'Filter media replacement', 'Structural check']
            }
        };

        return schedules[structureType] || schedules['Recharge Pit'];
    }

    static calculateEnvironmentalImpact(harvestedVolume, location) {
        /**
         * Calculate environmental impact metrics
         */
        const impacts = {
            carbonFootprintReduction: harvestedVolume * 0.0004, // kg CO2 per liter
            energySavings: harvestedVolume * 0.001, // kWh saved per liter
            soilErosionPrevention: harvestedVolume * 0.0001, // tons of soil saved
            floodReduction: harvestedVolume * 0.8 // liters of stormwater managed
        };

        return {
            co2Saved: Math.round(impacts.carbonFootprintReduction),
            energySaved: Math.round(impacts.energySavings),
            soilSaved: impacts.soilErosionPrevention.toFixed(2),
            stormwaterManaged: Math.round(impacts.floodReduction)
        };
    }

    static getRegionalRainfallData(state, month = null) {
        /**
         * Regional rainfall patterns - In production, this would come from IMD data
         */
        const rainfallData = {
            'UP': {
                annual: 1050,
                monsoon: [45, 85, 180, 220, 180, 120, 80, 60, 40, 25, 10, 5],
                pattern: 'Monsoon-dominated'
            },
            'MH': {
                annual: 1200,
                monsoon: [30, 40, 60, 90, 280, 320, 250, 180, 120, 60, 15, 8],
                pattern: 'Southwest monsoon'
            },
            'KA': {
                annual: 1350,
                monsoon: [25, 30, 45, 80, 180, 220, 200, 150, 180, 140, 80, 45],
                pattern: 'Bi-modal'
            },
            'TN': {
                annual: 950,
                monsoon: [20, 15, 25, 45, 80, 110, 90, 85, 120, 180, 140, 90],
                pattern: 'Northeast monsoon'
            },
            'GJ': {
                annual: 800,
                monsoon: [5, 8, 12, 15, 45, 180, 220, 150, 90, 35, 15, 8],
                pattern: 'Southwest monsoon'
            },
            'RJ': {
                annual: 650,
                monsoon: [8, 12, 18, 25, 35, 120, 180, 140, 80, 25, 10, 5],
                pattern: 'Arid monsoon'
            }
        };

        const data = rainfallData[state] || rainfallData['UP'];
        return month !== null ? data.monsoon[month] : data;
    }

    static calculateSeasonalStorage(rainfallPattern, consumption) {
        /**
         * Calculate seasonal storage requirements
         */
        const monthlyHarvest = rainfallPattern.map(rainfall => rainfall * 0.8); // Simplified
        const surplus = monthlyHarvest.map(harvest => harvest - consumption);
        
        let cumulativeStorage = 0;
        let maxStorage = 0;
        
        surplus.forEach(monthly => {
            cumulativeStorage += monthly;
            if (cumulativeStorage < 0) cumulativeStorage = 0;
            maxStorage = Math.max(maxStorage, cumulativeStorage);
        });

        return {
            recommendedStorage: Math.ceil(maxStorage),
            criticalMonths: surplus.map((s, i) => s < 0 ? i : -1).filter(m => m !== -1)
        };
    }

    static getPermitsAndRegulations(state, structureType, capacity) {
        /**
         * Information about permits and regulations by state
         */
        const regulations = {
            'UP': {
                permits_required: capacity > 10000,
                building_code_compliance: true,
                incentives: 'Property tax rebate up to 10%',
                mandatory_areas: ['Noida', 'Ghaziabad', 'Lucknow']
            },
            'MH': {
                permits_required: capacity > 5000,
                building_code_compliance: true,
                incentives: 'FSI benefits for new constructions',
                mandatory_areas: ['Mumbai', 'Pune', 'Nashik']
            },
            'KA': {
                permits_required: capacity > 8000,
                building_code_compliance: true,
                incentives: 'Water tax rebate',
                mandatory_areas: ['Bangalore', 'Mysore']
            }
        };

        return regulations[state] || regulations['UP'];
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RTRWHCalculations;
} else {
    window.RTRWHCalculations = RTRWHCalculations;
}