// Advanced Geometry Explorer
// Main JavaScript file for interactive geometry demonstrations

class AdvancedGeometryExplorer {
    constructor() {
        this.currentModule = null;
        this.conicCanvas = document.getElementById('conic-canvas');
        this.transformCanvas = document.getElementById('transform-canvas');
        this.threeDCanvas = document.getElementById('3d-canvas');
        
        this.init();
    }
    
    init() {
        // Initialize all modules
        this.initConicSections();
        this.initTransformations();
        this.init3DCoordinates();
        
        // Set up event listeners
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Add any global event listeners here
    }
    
    // Conic Sections Module
    initConicSections() {
        if (this.conicCanvas) {
            this.conicCtx = this.conicCanvas.getContext('2d');
            this.drawConicSection();
        }
    }
    
    updateConic() {
        const type = document.getElementById('conic-type').value;
        const parameter = parseInt(document.getElementById('conic-parameter').value);
        
        document.getElementById('parameter-display').textContent = `Parameter: ${parameter}`;
        
        // Update display information
        let equation, focus, typeName;
        switch(type) {
            case 'circle':
                typeName = 'Circle';
                equation = `x² + y² = ${parameter}²`;
                focus = '(0, 0)';
                break;
            case 'ellipse':
                typeName = 'Ellipse';
                equation = `x²/${parameter}² + y²/${Math.max(1, parameter-1)}² = 1`;
                focus = `(±${Math.sqrt(Math.abs(parameter*parameter - (parameter-1)*(parameter-1)))}, 0)`;
                break;
            case 'parabola':
                typeName = 'Parabola';
                equation = `y² = ${4*parameter}x`;
                focus = `(${parameter}, 0)`;
                break;
            case 'hyperbola':
                typeName = 'Hyperbola';
                equation = `x²/${parameter}² - y²/${Math.max(1, parameter-1)}² = 1`;
                focus = `(±${Math.sqrt(parameter*parameter + (parameter-1)*(parameter-1))}, 0)`;
                break;
        }
        
        document.getElementById('conic-type-display').textContent = typeName;
        document.getElementById('conic-equation').textContent = equation;
        document.getElementById('conic-focus').textContent = focus;
        
        this.drawConicSection();
    }
    
    drawConicSection() {
        if (!this.conicCtx) return;
        
        const canvas = this.conicCanvas;
        const ctx = this.conicCtx;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 20;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid
        this.drawGrid(ctx, width, height, scale, centerX, centerY);
        
        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, height);
        ctx.stroke();
        
        // Get current parameters
        const type = document.getElementById('conic-type').value;
        const parameter = parseInt(document.getElementById('conic-parameter').value);
        
        // Draw conic section
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        switch(type) {
            case 'circle':
                ctx.arc(centerX, centerY, parameter * scale, 0, 2 * Math.PI);
                break;
                
            case 'ellipse':
                const a = parameter;
                const b = Math.max(1, parameter - 1);
                this.drawEllipse(ctx, centerX, centerY, a * scale, b * scale);
                break;
                
            case 'parabola':
                this.drawParabola(ctx, centerX, centerY, parameter, scale);
                break;
                
            case 'hyperbola':
                this.drawHyperbola(ctx, centerX, centerY, parameter, scale);
                break;
        }
        
        ctx.stroke();
        
        // Draw focus points
        ctx.fillStyle = '#e74c3c';
        const focusPoints = this.getFocusPoints(type, parameter);
        focusPoints.forEach(point => {
            ctx.beginPath();
            ctx.arc(centerX + point.x * scale, centerY - point.y * scale, 5, 0, 2 * Math.PI);
            ctx.fill();
        });
    }
    
    drawGrid(ctx, width, height, scale, offsetX, offsetY) {
        ctx.strokeStyle = '#e1e8ed';
        ctx.lineWidth = 1;
        
        // Vertical lines
        for (let x = offsetX % scale; x < width; x += scale) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        // Horizontal lines
        for (let y = offsetY % scale; y < height; y += scale) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
    }
    
    drawEllipse(ctx, cx, cy, a, b) {
        const steps = 100;
        for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * 2 * Math.PI;
            const x = cx + a * Math.cos(t);
            const y = cy + b * Math.sin(t);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
    }
    
    drawParabola(ctx, cx, cy, parameter, scale) {
        const steps = 100;
        const range = 10;
        
        for (let i = 0; i <= steps; i++) {
            const x = (i / steps) * range * 2 - range;
            const y = Math.sqrt(4 * parameter * Math.abs(x)) * (x >= 0 ? 1 : -1);
            
            const canvasX = cx + x * scale;
            const canvasY = cy - y * scale;
            
            if (i === 0) {
                ctx.moveTo(canvasX, canvasY);
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
    }
    
    drawHyperbola(ctx, cx, cy, parameter, scale) {
        const steps = 50;
        const range = 8;
        
        // Right branch
        for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * 2 - 1; // -1 to 1
            if (Math.abs(t) < 0.1) continue; // Skip near asymptote
            
            const x = parameter / Math.abs(t);
            const y = Math.sqrt((parameter * parameter) * (x * x / (parameter * parameter) - 1));
            
            const canvasX = cx + x * scale;
            const canvasY = cy - y * scale;
            
            if (i === 0) {
                ctx.moveTo(canvasX, canvasY);
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
        
        // Left branch
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * 2 - 1;
            if (Math.abs(t) < 0.1) continue;
            
            const x = -parameter / Math.abs(t);
            const y = Math.sqrt((parameter * parameter) * (x * x / (parameter * parameter) - 1));
            
            const canvasX = cx + x * scale;
            const canvasY = cy - y * scale;
            
            if (i === 0) {
                ctx.moveTo(canvasX, canvasY);
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
    }
    
    getFocusPoints(type, parameter) {
        switch(type) {
            case 'circle':
                return [{x: 0, y: 0}];
            case 'ellipse':
                const c = Math.sqrt(Math.abs(parameter * parameter - (parameter - 1) * (parameter - 1)));
                return [{x: c, y: 0}, {x: -c, y: 0}];
            case 'parabola':
                return [{x: parameter, y: 0}];
            case 'hyperbola':
                const ch = Math.sqrt(parameter * parameter + (parameter - 1) * (parameter - 1));
                return [{x: ch, y: 0}, {x: -ch, y: 0}];
            default:
                return [];
        }
    }
    
    // Transformations Module
    initTransformations() {
        if (this.transformCanvas) {
            this.transformCtx = this.transformCanvas.getContext('2d');
            this.drawOriginalShape();
            this.applyTransformation();
        }
    }
    
    updateTransform() {
        this.drawOriginalShape();
        this.applyTransformation();
        this.updateMatrixDisplay();
    }
    
    drawOriginalShape() {
        if (!this.transformCtx) return;
        
        const canvas = this.transformCanvas;
        const ctx = this.transformCtx;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 20;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid
        this.drawGrid(ctx, width, height, scale, centerX, centerY);
        
        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, height);
        ctx.stroke();
        
        // Draw original triangle
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
        ctx.beginPath();
        ctx.moveTo(centerX + 2 * scale, centerY - 3 * scale);
        ctx.lineTo(centerX - 2 * scale, centerY - 3 * scale);
        ctx.lineTo(centerX, centerY + 1 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    
    applyTransformation() {
        if (!this.transformCtx) return;
        
        const type = document.getElementById('transform-type').value;
        const param1 = parseFloat(document.getElementById('transform-param1').value);
        const param2 = parseFloat(document.getElementById('transform-param2').value);
        
        const canvas = this.transformCanvas;
        const ctx = this.transformCtx;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 20;
        
        // Original triangle points
        const originalPoints = [
            {x: 2, y: -3},
            {x: -2, y: -3},
            {x: 0, y: 1}
        ];
        
        // Apply transformation
        let transformedPoints;
        switch(type) {
            case 'translation':
                transformedPoints = originalPoints.map(p => ({
                    x: p.x + param1,
                    y: p.y + param2/5 // Scale down for better visualization
                }));
                break;
                
            case 'rotation':
                const angle = param2 * Math.PI / 180;
                transformedPoints = originalPoints.map(p => ({
                    x: p.x * Math.cos(angle) - p.y * Math.sin(angle),
                    y: p.x * Math.sin(angle) + p.y * Math.cos(angle)
                }));
                break;
                
            case 'reflection':
                if (param1 > 0) {
                    // Reflect over x-axis
                    transformedPoints = originalPoints.map(p => ({x: p.x, y: -p.y}));
                } else {
                    // Reflect over y-axis
                    transformedPoints = originalPoints.map(p => ({x: -p.x, y: p.y}));
                }
                break;
                
            case 'dilation':
                const factor = Math.max(0.1, 1 + param1/5);
                transformedPoints = originalPoints.map(p => ({
                    x: p.x * factor,
                    y: p.y * factor
                }));
                break;
                
            default:
                transformedPoints = originalPoints;
        }
        
        // Draw transformed shape
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(231, 76, 60, 0.3)';
        ctx.beginPath();
        ctx.moveTo(centerX + transformedPoints[0].x * scale, centerY - transformedPoints[0].y * scale);
        ctx.lineTo(centerX + transformedPoints[1].x * scale, centerY - transformedPoints[1].y * scale);
        ctx.lineTo(centerX + transformedPoints[2].x * scale, centerY - transformedPoints[2].y * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Draw connecting lines to show transformation
        ctx.strokeStyle = 'rgba(128, 128, 128, 0.5)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(centerX + originalPoints[i].x * scale, centerY - originalPoints[i].y * scale);
            ctx.lineTo(centerX + transformedPoints[i].x * scale, centerY - transformedPoints[i].y * scale);
            ctx.stroke();
        }
        ctx.setLineDash([]);
    }
    
    updateMatrixDisplay() {
        const type = document.getElementById('transform-type').value;
        const param1 = parseFloat(document.getElementById('transform-param1').value);
        const param2 = parseFloat(document.getElementById('transform-param2').value);
        
        let matrix;
        switch(type) {
            case 'translation':
                matrix = `[[1, 0, ${param1.toFixed(1)}], [0, 1, ${(param2/5).toFixed(1)}], [0, 0, 1]]`;
                break;
            case 'rotation':
                const angle = param2 * Math.PI / 180;
                const cos = Math.cos(angle).toFixed(2);
                const sin = Math.sin(angle).toFixed(2);
                matrix = `[[${cos}, ${-sin}], [${sin}, ${cos}]]`;
                break;
            case 'reflection':
                matrix = param1 > 0 ? '[[1, 0], [0, -1]]' : '[[-1, 0], [0, 1]]';
                break;
            case 'dilation':
                const factor = Math.max(0.1, 1 + param1/5).toFixed(2);
                matrix = `[[${factor}, 0], [0, ${factor}]]`;
                break;
            default:
                matrix = '[[1, 0], [0, 1]]';
        }
        
        document.getElementById('matrix-display').innerHTML = matrix;
    }
    
    // 3D Coordinates Module
    init3DCoordinates() {
        if (this.threeDCanvas) {
            this.threeDCtx = this.threeDCanvas.getContext('2d');
            this.draw3DCoordinateSystem();
            this.draw3DObject();
        }
    }
    
    update3DObject() {
        const x = parseInt(document.getElementById('3d-x').value);
        const y = parseInt(document.getElementById('3d-y').value);
        const z = parseInt(document.getElementById('3d-z').value);
        const objectType = document.getElementById('3d-object-type').value;
        
        document.getElementById('3d-coordinates').textContent = `(${x}, ${y}, ${z})`;
        
        const distance = Math.sqrt(x*x + y*y + z*z);
        document.getElementById('3d-distance').textContent = distance.toFixed(2);
        
        this.draw3DCoordinateSystem();
        this.draw3DObject();
    }
    
    draw3DCoordinateSystem() {
        if (!this.threeDCtx) return;
        
        const canvas = this.threeDCanvas;
        const ctx = this.threeDCtx;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 15;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid (xy-plane projection)
        ctx.strokeStyle = '#e1e8ed';
        ctx.lineWidth = 1;
        
        // Grid lines
        for (let i = -8; i <= 8; i++) {
            // Vertical grid lines
            ctx.beginPath();
            ctx.moveTo(centerX + i * scale, centerY - 8 * scale);
            ctx.lineTo(centerX + i * scale, centerY + 8 * scale);
            ctx.stroke();
            
            // Horizontal grid lines
            ctx.beginPath();
            ctx.moveTo(centerX - 8 * scale, centerY + i * scale);
            ctx.lineTo(centerX + 8 * scale, centerY + i * scale);
            ctx.stroke();
        }
        
        // Draw coordinate axes (isometric projection)
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        
        // X-axis (red)
        ctx.strokeStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + 6 * scale, centerY - 3 * scale);
        ctx.stroke();
        
        // Y-axis (green)
        ctx.strokeStyle = '#27ae60';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX - 6 * scale, centerY - 3 * scale);
        ctx.stroke();
        
        // Z-axis (blue)
        ctx.strokeStyle = '#3498db';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX, centerY - 7 * scale);
        ctx.stroke();
        
        // Axis labels
        ctx.fillStyle = '#e74c3c';
        ctx.font = 'bold 16px Arial';
        ctx.fillText('X', centerX + 6.5 * scale, centerY - 3 * scale);
        
        ctx.fillStyle = '#27ae60';
        ctx.fillText('Y', centerX - 7 * scale, centerY - 3 * scale);
        
        ctx.fillStyle = '#3498db';
        ctx.fillText('Z', centerX - 10, centerY - 7.5 * scale);
    }
    
    draw3DObject() {
        if (!this.threeDCtx) return;
        
        const x = parseInt(document.getElementById('3d-x').value);
        const y = parseInt(document.getElementById('3d-y').value);
        const z = parseInt(document.getElementById('3d-z').value);
        const objectType = document.getElementById('3d-object-type').value;
        
        const canvas = this.threeDCanvas;
        const ctx = this.threeDCtx;
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = 15;
        
        // Convert 3D to 2D isometric projection
        const projX = centerX + (x - y) * scale * 0.7;
        const projY = centerY - z * scale - (x + y) * scale * 0.35;
        
        ctx.fillStyle = '#667eea';
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        
        switch(objectType) {
            case 'point':
                ctx.beginPath();
                ctx.arc(projX, projY, 8, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
                
                // Draw coordinate lines
                this.drawCoordinateLines(ctx, centerX, centerY, projX, projY, scale, x, y, z);
                break;
                
            case 'line':
                // Draw a line from origin to point
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(projX, projY);
                ctx.stroke();
                
                // Draw endpoint
                ctx.beginPath();
                ctx.arc(projX, projY, 6, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
                break;
                
            case 'plane':
                // Draw a portion of the plane
                ctx.globalAlpha = 0.3;
                ctx.fillStyle = '#667eea';
                ctx.beginPath();
                ctx.moveTo(centerX - 3 * scale, centerY);
                ctx.lineTo(centerX, centerY - 2 * scale);
                ctx.lineTo(centerX + 3 * scale, centerY);
                ctx.lineTo(centerX, centerY + 2 * scale);
                ctx.closePath();
                ctx.fill();
                ctx.globalAlpha = 1.0;
                ctx.stroke();
                break;
                
            case 'sphere':
                // Draw a sphere (circle representation)
                const radius = Math.max(10, 20 - Math.abs(z)/2);
                ctx.beginPath();
                ctx.arc(projX, projY, radius, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
                
                // Draw some latitude/longitude lines for 3D effect
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
                ctx.lineWidth = 1;
                
                // Latitude lines
                for (let i = 1; i < 4; i++) {
                    const r = radius * Math.sqrt(1 - (i/4)*(i/4));
                    ctx.beginPath();
                    ctx.arc(projX, projY, r, 0, 2 * Math.PI);
                    ctx.stroke();
                }
                
                // Longitude lines
                ctx.beginPath();
                ctx.moveTo(projX - radius, projY);
                ctx.lineTo(projX + radius, projY);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(projX, projY - radius);
                ctx.lineTo(projX, projY + radius);
                ctx.stroke();
                break;
        }
        
        // Draw coordinate values
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.fillText(`(${x}, ${y}, ${z})`, projX + 15, projY - 15);
    }
    
    drawCoordinateLines(ctx, centerX, centerY, projX, projY, scale, x, y, z) {
        ctx.strokeStyle = 'rgba(128, 128, 128, 0.7)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        
        // Line to xy-plane projection
        const xyProjX = centerX + (x - y) * scale * 0.7;
        const xyProjY = centerY - (x + y) * scale * 0.35;
        
        ctx.beginPath();
        ctx.moveTo(projX, projY);
        ctx.lineTo(xyProjX, xyProjY);
        ctx.stroke();
        
        // Lines to axes projections
        // To x-axis projection
        ctx.beginPath();
        ctx.moveTo(xyProjX, xyProjY);
        ctx.lineTo(centerX + x * scale * 0.7, centerY - x * scale * 0.35);
        ctx.stroke();
        
        // To y-axis projection
        ctx.beginPath();
        ctx.moveTo(xyProjX, xyProjY);
        ctx.lineTo(centerX - y * scale * 0.7, centerY - y * scale * 0.35);
        ctx.stroke();
        
        ctx.setLineDash([]);
    }
}

// Module activation system
function activateModule(moduleId) {
    // Remove active class from all cards
    document.querySelectorAll('.module-card').forEach(card => {
        card.classList.remove('active-module');
    });
    
    // Add active class to clicked card
    event.currentTarget.classList.add('active-module');
    
    // Hide all content sections
    document.querySelectorAll('.module-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected content
    const contentId = `${moduleId}-content`;
    const contentElement = document.getElementById(contentId);
    if (contentElement) {
        contentElement.classList.add('active');
    }
    
    // Initialize the module if needed
    if (typeof window.geometryExplorer === 'undefined') {
        window.geometryExplorer = new AdvancedGeometryExplorer();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Auto-activate the first module (conic sections)
    const firstCard = document.querySelector('.module-card');
    if (firstCard) {
        firstCard.click();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.geometryExplorer) {
        // Redraw all canvases
        window.geometryExplorer.drawConicSection();
        window.geometryExplorer.drawOriginalShape();
        window.geometryExplorer.applyTransformation();
        window.geometryExplorer.draw3DCoordinateSystem();
        window.geometryExplorer.draw3DObject();
    }
});