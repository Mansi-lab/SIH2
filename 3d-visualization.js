// 3D Visualization for RTRWH Structures
// Uses Three.js for 3D rendering

class RTRWHVisualization {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.animationId = null;
        this.currentStructure = null;
    }

    init(containerId, assessmentResults) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error('3D container not found');
            return;
        }

        this.assessmentResults = assessmentResults;
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupLights();
        this.setupControls();
        this.createVisualization();
        this.animate();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB); // Sky blue background
        
        // Add fog for depth perception
        this.scene.fog = new THREE.Fog(0x87CEEB, 10, 50);
    }

    setupCamera() {
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
        this.camera.position.set(15, 10, 15);
        this.camera.lookAt(0, 0, 0);
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.setClearColor(0x87CEEB, 1);
        
        this.container.appendChild(this.renderer.domElement);
    }

    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(20, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);

        // Point light for additional illumination
        const pointLight = new THREE.PointLight(0xffffff, 0.5, 100);
        pointLight.position.set(-10, 10, -10);
        this.scene.add(pointLight);
    }

    setupControls() {
        // OrbitControls for camera interaction
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.screenSpacePanning = false;
        this.controls.minDistance = 5;
        this.controls.maxDistance = 50;
        this.controls.maxPolarAngle = Math.PI / 2;
    }

    createVisualization() {
        this.createGround();
        this.createHouse();
        this.createRTRWHStructure();
        this.createPiping();
        this.createLandscaping();
        this.addLabels();
    }

    createGround() {
        // Main ground plane
        const groundGeometry = new THREE.PlaneGeometry(40, 40);
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x90EE90,
            transparent: true,
            opacity: 0.8
        });
        
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Property boundary
        const boundaryGeometry = new THREE.RingGeometry(15, 15.2, 32);
        const boundaryMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
        const boundary = new THREE.Mesh(boundaryGeometry, boundaryMaterial);
        boundary.rotation.x = -Math.PI / 2;
        boundary.position.y = 0.01;
        this.scene.add(boundary);
    }

    createHouse() {
        const roofArea = this.assessmentResults.inputData.roofArea || 100;
        const houseSize = Math.sqrt(roofArea);
        
        // House base
        const houseGeometry = new THREE.BoxGeometry(houseSize, 3, houseSize);
        const houseMaterial = new THREE.MeshLambertMaterial({ color: 0xD2691E });
        
        const house = new THREE.Mesh(houseGeometry, houseMaterial);
        house.position.set(-5, 1.5, -5);
        house.castShadow = true;
        house.receiveShadow = true;
        this.scene.add(house);

        // Roof
        const roofGeometry = new THREE.ConeGeometry(houseSize * 0.8, 2, 4);
        const roofMaterial = new THREE.MeshLambertMaterial({ color: 0x8B0000 });
        
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.set(-5, 4, -5);
        roof.rotation.y = Math.PI / 4;
        roof.castShadow = true;
        this.scene.add(roof);

        // Gutters
        this.createGutters(houseSize);
    }

    createGutters(houseSize) {
        const gutterGeometry = new THREE.CylinderGeometry(0.1, 0.1, houseSize, 8);
        const gutterMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
        
        // Front gutter
        const frontGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
        frontGutter.position.set(-5, 3.2, -5 + houseSize/2);
        frontGutter.rotation.z = Math.PI / 2;
        this.scene.add(frontGutter);

        // Back gutter
        const backGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
        backGutter.position.set(-5, 3.2, -5 - houseSize/2);
        backGutter.rotation.z = Math.PI / 2;
        this.scene.add(backGutter);
    }

    createRTRWHStructure() {
        const structureType = this.assessmentResults.structure.primary;
        const specs = this.assessmentResults.structure.specifications;
        
        this.currentStructure = structureType;
        
        switch(structureType) {
            case 'Recharge Pit with Storage Tank':
                this.createRechargePit(specs);
                this.createStorageTank(specs);
                break;
            case 'Underground Storage Tank':
                this.createUndergroundTank(specs);
                break;
            case 'Recharge Well':
                this.createRechargeWell(specs);
                break;
            case 'Rooftop Storage with Filter':
                this.createRooftopStorage(specs);
                break;
            default:
                this.createRechargePit(specs);
        }
    }

    createRechargePit(specs) {
        // Extract dimensions from specs
        const dimensions = this.parseDimensions(specs.dimensions);
        
        // Excavation (pit)
        const pitGeometry = new THREE.BoxGeometry(dimensions.length, dimensions.depth, dimensions.width);
        const pitMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x8B4513,
            transparent: true,
            opacity: 0.7
        });
        
        const pit = new THREE.Mesh(pitGeometry, pitMaterial);
        pit.position.set(5, -dimensions.depth/2, 5);
        this.scene.add(pit);

        // Filter layers
        this.createFilterLayers(5, 5, dimensions);

        // Pit walls
        this.createPitWalls(5, 5, dimensions);
    }

    createFilterLayers(x, z, dimensions) {
        const layers = [
            { color: 0x808080, height: 0.3, name: 'Gravel Layer' },
            { color: 0xF4A460, height: 0.2, name: 'Sand Layer' },
            { color: 0x696969, height: 0.1, name: 'Filter Fabric' }
        ];

        let currentHeight = -dimensions.depth + 0.1;
        
        layers.forEach(layer => {
            const layerGeometry = new THREE.BoxGeometry(
                dimensions.length - 0.2, 
                layer.height, 
                dimensions.width - 0.2
            );
            const layerMaterial = new THREE.MeshLambertMaterial({ color: layer.color });
            
            const layerMesh = new THREE.Mesh(layerGeometry, layerMaterial);
            layerMesh.position.set(x, currentHeight + layer.height/2, z);
            layerMesh.castShadow = true;
            this.scene.add(layerMesh);
            
            currentHeight += layer.height;
        });
    }

    createPitWalls(x, z, dimensions) {
        const wallThickness = 0.2;
        const wallMaterial = new THREE.MeshLambertMaterial({ color: 0xA0A0A0 });

        // Create four walls
        const walls = [
            { // Front wall
                geometry: new THREE.BoxGeometry(dimensions.length, dimensions.depth, wallThickness),
                position: [x, -dimensions.depth/2, z + dimensions.width/2]
            },
            { // Back wall
                geometry: new THREE.BoxGeometry(dimensions.length, dimensions.depth, wallThickness),
                position: [x, -dimensions.depth/2, z - dimensions.width/2]
            },
            { // Left wall
                geometry: new THREE.BoxGeometry(wallThickness, dimensions.depth, dimensions.width),
                position: [x - dimensions.length/2, -dimensions.depth/2, z]
            },
            { // Right wall
                geometry: new THREE.BoxGeometry(wallThickness, dimensions.depth, dimensions.width),
                position: [x + dimensions.length/2, -dimensions.depth/2, z]
            }
        ];

        walls.forEach(wall => {
            const wallMesh = new THREE.Mesh(wall.geometry, wallMaterial);
            wallMesh.position.set(...wall.position);
            wallMesh.castShadow = true;
            wallMesh.receiveShadow = true;
            this.scene.add(wallMesh);
        });
    }

    createStorageTank(specs) {
        // Parse tank capacity and calculate size
        const capacity = this.parseCapacity(specs.capacity);
        const radius = Math.cbrt(capacity / 1000) * 0.8;
        const height = radius * 1.5;

        // Tank body
        const tankGeometry = new THREE.CylinderGeometry(radius, radius, height, 16);
        const tankMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x4169E1,
            transparent: true,
            opacity: 0.8
        });
        
        const tank = new THREE.Mesh(tankGeometry, tankMaterial);
        tank.position.set(8, height/2, 8);
        tank.castShadow = true;
        this.scene.add(tank);

        // Tank cover
        const coverGeometry = new THREE.CylinderGeometry(radius + 0.1, radius + 0.1, 0.2, 16);
        const coverMaterial = new THREE.MeshLambertMaterial({ color: 0x2F4F4F });
        
        const cover = new THREE.Mesh(coverGeometry, coverMaterial);
        cover.position.set(8, height + 0.1, 8);
        cover.castShadow = true;
        this.scene.add(cover);

        // Water level indicator
        const waterGeometry = new THREE.CylinderGeometry(radius - 0.05, radius - 0.05, height * 0.7, 16);
        const waterMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x1E90FF,
            transparent: true,
            opacity: 0.6
        });
        
        const water = new THREE.Mesh(waterGeometry, waterMaterial);
        water.position.set(8, height * 0.35, 8);
        this.scene.add(water);
    }

    createUndergroundTank(specs) {
        const capacity = this.parseCapacity(specs.capacity);
        const dimensions = this.calculateTankDimensions(capacity);
        
        // Underground tank (partially visible)
        const tankGeometry = new THREE.BoxGeometry(dimensions.length, dimensions.height, dimensions.width);
        const tankMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x708090,
            transparent: true,
            opacity: 0.9
        });
        
        const tank = new THREE.Mesh(tankGeometry, tankMaterial);
        tank.position.set(7, -dimensions.height/2 + 0.5, 7);
        tank.castShadow = true;
        this.scene.add(tank);

        // Access cover
        const coverGeometry = new THREE.BoxGeometry(1, 0.1, 1);
        const coverMaterial = new THREE.MeshLambertMaterial({ color: 0x2F4F4F });
        
        const cover = new THREE.Mesh(coverGeometry, coverMaterial);
        cover.position.set(7, 0.05, 7);
        cover.castShadow = true;
        this.scene.add(cover);
    }

    createRechargeWell(specs) {
        const dimensions = this.parseDimensions(specs.dimensions);
        const radius = parseFloat(dimensions.diameter) / 2 || 0.75;
        const depth = dimensions.depth || 5;

        // Well shaft
        const wellGeometry = new THREE.CylinderGeometry(radius, radius, depth, 16);
        const wellMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x8B7D6B,
            transparent: true,
            opacity: 0.8
        });
        
        const well = new THREE.Mesh(wellGeometry, wellMaterial);
        well.position.set(6, -depth/2, 6);
        this.scene.add(well);

        // Well rings
        for (let i = 0; i < depth; i += 0.5) {
            const ringGeometry = new THREE.TorusGeometry(radius + 0.05, 0.03, 8, 16);
            const ringMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
            
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.position.set(6, -i, 6);
            ring.rotation.x = Math.PI / 2;
            this.scene.add(ring);
        }

        // Well cover
        const coverGeometry = new THREE.CylinderGeometry(radius + 0.2, radius + 0.2, 0.1, 16);
        const coverMaterial = new THREE.MeshLambertMaterial({ color: 0x2F4F4F });
        
        const cover = new THREE.Mesh(coverGeometry, coverMaterial);
        cover.position.set(6, 0.05, 6);
        cover.castShadow = true;
        this.scene.add(cover);
    }

    createRooftopStorage(specs) {
        const capacity = this.parseCapacity(specs.capacity);
        const radius = Math.cbrt(capacity / 1000) * 0.6;
        const height = radius * 1.2;

        // Position on roof
        const roofPosition = [-5, 5, -5];
        
        // Tank on roof
        const tankGeometry = new THREE.CylinderGeometry(radius, radius, height, 12);
        const tankMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x4682B4,
            transparent: true,
            opacity: 0.9
        });
        
        const tank = new THREE.Mesh(tankGeometry, tankMaterial);
        tank.position.set(roofPosition[0], roofPosition[1] + height/2, roofPosition[2]);
        tank.castShadow = true;
        this.scene.add(tank);

        // Support structure
        const supportGeometry = new THREE.BoxGeometry(0.1, height + 1, 0.1);
        const supportMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
        
        const supports = [
            [roofPosition[0] + radius, roofPosition[1] + height/2 - 0.5, roofPosition[2] + radius],
            [roofPosition[0] - radius, roofPosition[1] + height/2 - 0.5, roofPosition[2] + radius],
            [roofPosition[0] + radius, roofPosition[1] + height/2 - 0.5, roofPosition[2] - radius],
            [roofPosition[0] - radius, roofPosition[1] + height/2 - 0.5, roofPosition[2] - radius]
        ];

        supports.forEach(pos => {
            const support = new THREE.Mesh(supportGeometry, supportMaterial);
            support.position.set(...pos);
            support.castShadow = true;
            this.scene.add(support);
        });
    }

    createPiping() {
        // Downspout from house
        const downspoutGeometry = new THREE.CylinderGeometry(0.05, 0.05, 3, 8);
        const pipesMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
        
        const downspout = new THREE.Mesh(downspoutGeometry, pipesMaterial);
        downspout.position.set(-5, 1.5, -2.5);
        this.scene.add(downspout);

        // Connection pipes
        this.createConnectionPipes();
    }

    createConnectionPipes() {
        const pipesMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
        
        // Horizontal pipe from house to structure
        const horizontalPipeGeometry = new THREE.CylinderGeometry(0.05, 0.05, 8, 8);
        const horizontalPipe = new THREE.Mesh(horizontalPipeGeometry, pipesMaterial);
        horizontalPipe.position.set(0, -0.2, -2.5);
        horizontalPipe.rotation.z = Math.PI / 2;
        this.scene.add(horizontalPipe);

        // Vertical pipe to structure
        const verticalPipeGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
        const verticalPipe = new THREE.Mesh(verticalPipeGeometry, pipesMaterial);
        verticalPipe.position.set(5, -0.5, -2.5);
        this.scene.add(verticalPipe);

        // Elbow joint
        const elbowGeometry = new THREE.SphereGeometry(0.08, 8, 8);
        const elbow = new THREE.Mesh(elbowGeometry, pipesMaterial);
        elbow.position.set(4, -0.2, -2.5);
        this.scene.add(elbow);
    }

    createLandscaping() {
        // Add some trees and plants
        this.createTrees();
        this.createPlants();
        this.createWalkway();
    }

    createTrees() {
        const treePositions = [
            [12, 0, 12],
            [-12, 0, 12],
            [12, 0, -12],
            [-10, 0, -10]
        ];

        treePositions.forEach(pos => {
            // Trunk
            const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 3, 8);
            const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
            
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.set(pos[0], pos[1] + 1.5, pos[2]);
            trunk.castShadow = true;
            this.scene.add(trunk);

            // Foliage
            const foliageGeometry = new THREE.SphereGeometry(1.5, 8, 8);
            const foliageMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
            
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.set(pos[0], pos[1] + 4, pos[2]);
            foliage.castShadow = true;
            this.scene.add(foliage);
        });
    }

    createPlants() {
        // Small bushes around the structure
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 10 + Math.random() * 3;
            
            const bushGeometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.3, 6, 6);
            const bushMaterial = new THREE.MeshLambertMaterial({ color: 0x32CD32 });
            
            const bush = new THREE.Mesh(bushGeometry, bushMaterial);
            bush.position.set(
                Math.cos(angle) * radius,
                bushGeometry.parameters.radius / 2,
                Math.sin(angle) * radius
            );
            bush.castShadow = true;
            this.scene.add(bush);
        }
    }

    createWalkway() {
        // Stone walkway
        const walkwayGeometry = new THREE.BoxGeometry(12, 0.05, 1);
        const walkwayMaterial = new THREE.MeshLambertMaterial({ color: 0x708090 });
        
        const walkway = new THREE.Mesh(walkwayGeometry, walkwayMaterial);
        walkway.position.set(1, 0.025, -2);
        walkway.receiveShadow = true;
        this.scene.add(walkway);
    }

    addLabels() {
        // This would typically use CSS2DRenderer for labels
        // For now, we'll add a simple text display in the info panel
        this.createInfoPanel();
    }

    createInfoPanel() {
        const infoPanel = document.createElement('div');
        infoPanel.id = 'visualization-info';
        infoPanel.innerHTML = `
            <div class="viz-info-panel">
                <h4><i class="fas fa-info-circle"></i> 3D Visualization Details</h4>
                <div class="viz-info-item">
                    <span class="label">Structure Type:</span>
                    <span class="value">${this.currentStructure}</span>
                </div>
                <div class="viz-info-item">
                    <span class="label">Roof Area:</span>
                    <span class="value">${this.assessmentResults.inputData.roofArea} sq.m</span>
                </div>
                <div class="viz-info-item">
                    <span class="label">Annual Potential:</span>
                    <span class="value">${this.assessmentResults.runoffData.harvestableWater.toLocaleString()} liters</span>
                </div>
                <div class="viz-controls">
                    <button onclick="rtrwh3D.resetView()" class="viz-btn">
                        <i class="fas fa-home"></i> Reset View
                    </button>
                    <button onclick="rtrwh3D.toggleWireframe()" class="viz-btn">
                        <i class="fas fa-cube"></i> Wireframe
                    </button>
                </div>
            </div>
        `;
        
        this.container.parentNode.insertBefore(infoPanel, this.container.nextSibling);
    }

    // Utility methods
    parseDimensions(dimensionsString) {
        if (!dimensionsString) return { length: 3, width: 3, depth: 2 };
        
        const matches = dimensionsString.match(/(\d+\.?\d*)m/g);
        if (matches && matches.length >= 3) {
            return {
                length: parseFloat(matches[0]),
                width: parseFloat(matches[1]),
                depth: parseFloat(matches[2])
            };
        }
        
        // Handle diameter format
        const diameterMatch = dimensionsString.match(/Diameter:\s*(\d+\.?\d*)m/);
        const depthMatch = dimensionsString.match(/Depth:\s*(\d+\.?\d*)m/);
        
        if (diameterMatch && depthMatch) {
            return {
                diameter: parseFloat(diameterMatch[1]),
                depth: parseFloat(depthMatch[1])
            };
        }
        
        return { length: 3, width: 3, depth: 2 };
    }

    parseCapacity(capacityString) {
        if (!capacityString) return 1000;
        
        const match = capacityString.match(/(\d+)/);
        return match ? parseInt(match[1]) : 1000;
    }

    calculateTankDimensions(capacity) {
        const volume = capacity / 1000; // Convert liters to cubic meters
        const side = Math.cbrt(volume);
        
        return {
            length: side * 1.5,
            width: side,
            height: side * 1.2
        };
    }

    resetView() {
        this.camera.position.set(15, 10, 15);
        this.camera.lookAt(0, 0, 0);
        this.controls.reset();
    }

    toggleWireframe() {
        this.scene.traverse((child) => {
            if (child.isMesh && child.material) {
                child.material.wireframe = !child.material.wireframe;
            }
        });
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
    }

    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.renderer) {
            this.container.removeChild(this.renderer.domElement);
            this.renderer.dispose();
        }
        
        // Clean up geometries and materials
        this.scene.traverse((child) => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) {
                if (child.material.map) child.material.map.dispose();
                child.material.dispose();
            }
        });
        
        const infoPanel = document.getElementById('visualization-info');
        if (infoPanel) {
            infoPanel.remove();
        }
        
        window.removeEventListener('resize', this.onWindowResize);
    }
}

// Global instance
let rtrwh3D = null;

// Initialize 3D visualization
function initialize3DVisualization(assessmentResults) {
    if (rtrwh3D) {
        rtrwh3D.dispose();
    }
    
    rtrwh3D = new RTRWHVisualization();
    rtrwh3D.init('visualization-container', assessmentResults);
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RTRWHVisualization, initialize3DVisualization };
} else {
    window.RTRWHVisualization = RTRWHVisualization;
    window.initialize3DVisualization = initialize3DVisualization;
}