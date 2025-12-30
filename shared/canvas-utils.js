/**
 * Shared Canvas Utilities for STEM-Interactives
 * Common canvas operations and mathematical drawing functions
 */

class STEMCanvasUtils {
    constructor() {
        this.defaultScale = 40;
        this.defaultGridColor = '#e0e0e0';
        this.defaultAxisColor = '#333';
    }

    /**
     * Initialize a canvas with mathematical coordinate system
     * @param {HTMLCanvasElement} canvas - Canvas element to initialize
     * @param {Object} options - Configuration options
     * @returns {CanvasRenderingContext2D} The 2D context
     */
    initializeCanvas(canvas, options = {}) {
        if (!canvas) {
            throw new Error('Canvas element is required');
        }

        const {
            width = canvas.parentElement ? canvas.parentElement.offsetWidth : 600,
            height = canvas.parentElement ? canvas.parentElement.offsetHeight : 400,
            scale = this.defaultScale,
            flipY = true
        } = options;

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        
        // Set up coordinate system
        ctx.translate(width / 2, height / 2);
        
        if (flipY) {
            ctx.scale(1, -1); // Flip Y axis for mathematical coordinates
        }

        return ctx;
    }

    /**
     * Draw coordinate grid on canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas 2D context
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {Object} options - Grid options
     */
    drawGrid(ctx, canvas, options = {}) {
        const {
            scale = this.defaultScale,
            gridColor = this.defaultGridColor,
            axisColor = this.defaultAxisColor,
            showNumbers = true,
            gridSpacing = 1
        } = options;

        const width = canvas.width;
        const height = canvas.height;
        
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, width, height);
        
        // Reset transform for grid drawing
        ctx.translate(width / 2, height / 2);
        ctx.scale(1, -1);
        
        // Grid lines
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        
        // Vertical lines
        for (let x = -width/2; x <= width/2; x += scale * gridSpacing) {
            ctx.moveTo(x, -height/2);
            ctx.lineTo(x, height/2);
        }
        
        // Horizontal lines
        for (let y = -height/2; y <= height/2; y += scale * gridSpacing) {
            ctx.moveTo(-width/2, y);
            ctx.lineTo(width/2, y);
        }
        ctx.stroke();
        
        // Axes
        ctx.strokeStyle = axisColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        // X-axis
        ctx.moveTo(-width/2, 0);
        ctx.lineTo(width/2, 0);
        
        // Y-axis
        ctx.moveTo(0, -height/2);
        ctx.lineTo(0, height/2);
        ctx.stroke();
        
        if (showNumbers) {
            this.drawAxisNumbers(ctx, canvas, scale, gridSpacing);
        }
        
        ctx.restore();
    }

    /**
     * Draw numbers on axes
     * @param {CanvasRenderingContext2D} ctx - Canvas 2D context
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {number} scale - Scale factor
     * @param {number} gridSpacing - Grid spacing
     */
    drawAxisNumbers(ctx, canvas, scale, gridSpacing) {
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.save();
        ctx.scale(1, -1); // Flip text back to normal orientation
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        
        // X-axis numbers
        for (let x = -width/2; x <= width/2; x += scale * gridSpacing) {
            const value = x / scale;
            if (value !== 0 && Math.abs(value) < 20) {
                ctx.fillText(value.toString(), x, 5);
            }
        }
        
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        
        // Y-axis numbers
        for (let y = -height/2; y <= height/2; y += scale * gridSpacing) {
            const value = -y / scale; // Negative because we flipped Y
            if (value !== 0 && Math.abs(value) < 15) {
                ctx.fillText(value.toString(), -5, y);
            }
        }
        
        ctx.restore();
    }

    /**
     * Draw a mathematical function on canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas 2D context
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {Function} fn - Function to draw (takes x, returns y)
     * @param {Object} options - Drawing options
     */
    drawFunction(ctx, canvas, fn, options = {}) {
        const {
            color = '#667eea',
            lineWidth = 3,
            scale = this.defaultScale,
            domain = null,
            step = 0.1
        } = options;

        const width = canvas.width;
        const height = canvas.height;
        
        const startX = domain ? domain.min : -width / (2 * scale);
        const endX = domain ? domain.max : width / (2 * scale);
        
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        
        let first = true;
        let lastValidY = null;
        
        for (let x = startX; x <= endX; x += step) {
            try {
                const y = fn(x);
                
                // Check if y is valid and within reasonable bounds
                if (isFinite(y) && Math.abs(y) < height / (2 * scale)) {
                    const canvasX = x * scale;
                    const canvasY = y * scale;
                    
                    if (first || (lastValidY !== null && Math.abs(y - lastValidY) < 10)) {
                        if (first) {
                            ctx.moveTo(canvasX, canvasY);
                            first = false;
                        } else {
                            ctx.lineTo(canvasX, canvasY);
                        }
                        lastValidY = y;
                    } else {
                        // Discontinuity detected, start new path
                        ctx.stroke();
                        ctx.beginPath();
                        ctx.moveTo(canvasX, canvasY);
                        lastValidY = y;
                    }
                } else {
                    lastValidY = null;
                }
            } catch (error) {
                // Skip invalid points
                lastValidY = null;
            }
        }
        
        ctx.stroke();
        ctx.restore();
    }

    /**
     * Draw a point on the canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas 2D context
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {Object} options - Point options
     */
    drawPoint(ctx, x, y, options = {}) {
        const {
            color = '#e74c3c',
            radius = 4,
            scale = this.defaultScale,
            label = null
        } = options;

        ctx.save();
        ctx.fillStyle = color;
        
        ctx.beginPath();
        ctx.arc(x * scale, y * scale, radius, 0, 2 * Math.PI);
        ctx.fill();
        
        if (label) {
            ctx.scale(1, -1); // Flip text back to normal orientation
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(label, x * scale, -(y * scale + 15));
        }
        
        ctx.restore();
    }

    /**
     * Clear the canvas
     * @param {CanvasRenderingContext2D} ctx - Canvas 2D context
     * @param {HTMLCanvasElement} canvas - Canvas element
     */
    clearCanvas(ctx, canvas) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }

    /**
     * Convert screen coordinates to mathematical coordinates
     * @param {number} screenX - Screen X coordinate
     * @param {number} screenY - Screen Y coordinate
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {number} scale - Scale factor
     * @returns {Object} Mathematical coordinates {x, y}
     */
    screenToMath(screenX, screenY, canvas, scale = this.defaultScale) {
        const rect = canvas.getBoundingClientRect();
        const x = (screenX - rect.left - canvas.width / 2) / scale;
        const y = -(screenY - rect.top - canvas.height / 2) / scale;
        return { x, y };
    }

    /**
     * Convert mathematical coordinates to screen coordinates
     * @param {number} mathX - Mathematical X coordinate
     * @param {number} mathY - Mathematical Y coordinate
     * @param {HTMLCanvasElement} canvas - Canvas element
     * @param {number} scale - Scale factor
     * @returns {Object} Screen coordinates {x, y}
     */
    mathToScreen(mathX, mathY, canvas, scale = this.defaultScale) {
        const x = mathX * scale + canvas.width / 2;
        const y = -mathY * scale + canvas.height / 2;
        return { x, y };
    }
}

// Create global instance
window.STEMCanvasUtils = window.STEMCanvasUtils || new STEMCanvasUtils();
