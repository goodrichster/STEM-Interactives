/**
 * Shared Zoom Controls for Canvas Elements in STEM-Interactives
 * Provides consistent zoom in/out/reset functionality across all modules
 */

class STEMZoomControls {
    constructor() {
        this.zoomLevels = new Map();
        this.defaultZoom = 1.0;
        this.minZoom = 0.25;
        this.maxZoom = 4.0;
        this.zoomStep = 0.25;
    }

    /**
     * Initialize zoom controls for a canvas element
     * @param {string} canvasId - ID of the canvas element
     * @param {Object} options - Configuration options
     */
    initializeZoomControls(canvasId, options = {}) {
        const {
            containerId = null,
            position = 'top-right',
            onZoomChange = null,
            customRedrawFunction = null
        } = options;

        // Initialize zoom level
        this.zoomLevels.set(canvasId, this.defaultZoom);

        // Find the container element
        let container;
        if (containerId) {
            container = document.getElementById(containerId);
        } else {
            // Try to find a good container element
            const canvas = document.getElementById(canvasId);
            if (canvas) {
                container = canvas.parentElement;
                // Add relative positioning if not already present
                if (getComputedStyle(container).position === 'static') {
                    container.style.position = 'relative';
                }
            }
        }

        if (!container) {
            console.error(`Could not find container for canvas ${canvasId}`);
            return;
        }

        // Create zoom control panel
        const zoomPanel = this.createZoomPanel(canvasId, position, customRedrawFunction, onZoomChange);
        container.appendChild(zoomPanel);

        // Add mouse wheel zoom support
        this.addMouseWheelZoom(canvasId, customRedrawFunction, onZoomChange);

        return zoomPanel;
    }

    /**
     * Create the zoom control panel HTML element
     * @param {string} canvasId - Canvas ID
     * @param {string} position - Position (top-right, top-left, bottom-right, bottom-left)
     * @param {Function} redrawFunction - Function to call when zoom changes
     * @param {Function} onZoomChange - Callback for zoom changes
     * @returns {HTMLElement} The zoom panel element
     */
    createZoomPanel(canvasId, position = 'top-right', redrawFunction = null, onZoomChange = null) {
        const panel = document.createElement('div');
        panel.className = 'zoom-controls';
        panel.setAttribute('data-canvas', canvasId);
        
        // Position the panel
        const positions = {
            'top-right': { top: '10px', right: '10px' },
            'top-left': { top: '10px', left: '10px' },
            'bottom-right': { bottom: '10px', right: '10px' },
            'bottom-left': { bottom: '10px', left: '10px' }
        };
        
        const pos = positions[position] || positions['top-right'];
        
        panel.style.cssText = `
            position: absolute;
            ${Object.entries(pos).map(([key, value]) => `${key}: ${value}`).join('; ')};
            display: flex;
            gap: 4px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #ddd;
            border-radius: 6px;
            padding: 4px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            font-size: 12px;
        `;

        // Zoom In Button
        const zoomInBtn = this.createZoomButton('+', 'Zoom In', () => {
            this.zoomIn(canvasId, redrawFunction, onZoomChange);
        });

        // Zoom Level Display
        const zoomDisplay = document.createElement('span');
        zoomDisplay.className = 'zoom-display';
        zoomDisplay.style.cssText = `
            padding: 4px 8px;
            font-weight: bold;
            color: #333;
            min-width: 40px;
            text-align: center;
            background: #f5f5f5;
            border-radius: 3px;
        `;
        zoomDisplay.textContent = '100%';

        // Zoom Out Button
        const zoomOutBtn = this.createZoomButton('−', 'Zoom Out', () => {
            this.zoomOut(canvasId, redrawFunction, onZoomChange);
        });

        // Reset Button
        const resetBtn = this.createZoomButton('⌂', 'Reset Zoom', () => {
            this.resetZoom(canvasId, redrawFunction, onZoomChange);
        });

        panel.appendChild(zoomOutBtn);
        panel.appendChild(zoomDisplay);
        panel.appendChild(zoomInBtn);
        panel.appendChild(resetBtn);

        return panel;
    }

    /**
     * Create a zoom button
     * @param {string} text - Button text
     * @param {string} title - Button tooltip
     * @param {Function} onClick - Click handler
     * @returns {HTMLElement} Button element
     */
    createZoomButton(text, title, onClick) {
        const button = document.createElement('button');
        button.textContent = text;
        button.title = title;
        button.style.cssText = `
            background: #fff;
            border: 1px solid #ccc;
            border-radius: 3px;
            width: 24px;
            height: 24px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
        `;

        button.addEventListener('mouseenter', () => {
            button.style.background = '#f0f0f0';
            button.style.borderColor = '#999';
        });

        button.addEventListener('mouseleave', () => {
            button.style.background = '#fff';
            button.style.borderColor = '#ccc';
        });

        button.addEventListener('click', onClick);

        return button;
    }

    /**
     * Add mouse wheel zoom support
     * @param {string} canvasId - Canvas ID
     * @param {Function} redrawFunction - Function to call when zoom changes
     * @param {Function} onZoomChange - Callback for zoom changes
     */
    addMouseWheelZoom(canvasId, redrawFunction = null, onZoomChange = null) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        canvas.addEventListener('wheel', (event) => {
            event.preventDefault();
            
            if (event.deltaY < 0) {
                this.zoomIn(canvasId, redrawFunction, onZoomChange);
            } else {
                this.zoomOut(canvasId, redrawFunction, onZoomChange);
            }
        });
    }

    /**
     * Zoom in on a canvas
     * @param {string} canvasId - Canvas ID
     * @param {Function} redrawFunction - Function to call after zoom
     * @param {Function} onZoomChange - Callback for zoom changes
     */
    zoomIn(canvasId, redrawFunction = null, onZoomChange = null) {
        const currentZoom = this.zoomLevels.get(canvasId) || this.defaultZoom;
        const newZoom = Math.min(currentZoom + this.zoomStep, this.maxZoom);
        this.setZoom(canvasId, newZoom, redrawFunction, onZoomChange);
    }

    /**
     * Zoom out on a canvas
     * @param {string} canvasId - Canvas ID
     * @param {Function} redrawFunction - Function to call after zoom
     * @param {Function} onZoomChange - Callback for zoom changes
     */
    zoomOut(canvasId, redrawFunction = null, onZoomChange = null) {
        const currentZoom = this.zoomLevels.get(canvasId) || this.defaultZoom;
        const newZoom = Math.max(currentZoom - this.zoomStep, this.minZoom);
        this.setZoom(canvasId, newZoom, redrawFunction, onZoomChange);
    }

    /**
     * Reset zoom to default
     * @param {string} canvasId - Canvas ID
     * @param {Function} redrawFunction - Function to call after zoom
     * @param {Function} onZoomChange - Callback for zoom changes
     */
    resetZoom(canvasId, redrawFunction = null, onZoomChange = null) {
        this.setZoom(canvasId, this.defaultZoom, redrawFunction, onZoomChange);
    }

    /**
     * Set specific zoom level
     * @param {string} canvasId - Canvas ID
     * @param {number} zoom - Zoom level
     * @param {Function} redrawFunction - Function to call after zoom
     * @param {Function} onZoomChange - Callback for zoom changes
     */
    setZoom(canvasId, zoom, redrawFunction = null, onZoomChange = null) {
        zoom = Math.max(this.minZoom, Math.min(this.maxZoom, zoom));
        this.zoomLevels.set(canvasId, zoom);

        // Update zoom display
        this.updateZoomDisplay(canvasId, zoom);

        // Apply zoom to canvas
        this.applyZoomToCanvas(canvasId, zoom);

        // Call custom redraw function if provided
        if (redrawFunction && typeof redrawFunction === 'function') {
            try {
                redrawFunction(canvasId, zoom);
            } catch (error) {
                console.error('Error in zoom redraw function:', error);
            }
        }

        // Call zoom change callback
        if (onZoomChange && typeof onZoomChange === 'function') {
            onZoomChange(canvasId, zoom);
        }
    }

    /**
     * Update the zoom percentage display
     * @param {string} canvasId - Canvas ID
     * @param {number} zoom - Current zoom level
     */
    updateZoomDisplay(canvasId, zoom) {
        const panel = document.querySelector(`.zoom-controls[data-canvas="${canvasId}"]`);
        if (panel) {
            const display = panel.querySelector('.zoom-display');
            if (display) {
                display.textContent = Math.round(zoom * 100) + '%';
            }
        }
    }

    /**
     * Apply zoom scaling to canvas context
     * @param {string} canvasId - Canvas ID
     * @param {number} zoom - Zoom level
     */
    applyZoomToCanvas(canvasId, zoom) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Store the zoom level as a property on the canvas for use by drawing functions
        canvas.zoomLevel = zoom;
        
        // Reset transform and apply zoom
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(zoom, zoom);
        
        // Re-center if the canvas uses mathematical coordinate system
        if (canvas.classList.contains('algebra-canvas') || canvas.hasAttribute('data-math-coords')) {
            ctx.translate(canvas.width / (2 * zoom), canvas.height / (2 * zoom));
            ctx.scale(1, -1);
        }
    }

    /**
     * Get current zoom level for a canvas
     * @param {string} canvasId - Canvas ID
     * @returns {number} Current zoom level
     */
    getZoom(canvasId) {
        return this.zoomLevels.get(canvasId) || this.defaultZoom;
    }

    /**
     * Initialize zoom controls for all canvases with a specific class
     * @param {string} className - Class name to search for
     * @param {Object} options - Configuration options
     */
    initializeAllCanvases(className = 'algebra-canvas', options = {}) {
        const canvases = document.querySelectorAll(`canvas.${className}`);
        canvases.forEach(canvas => {
            if (canvas.id) {
                this.initializeZoomControls(canvas.id, options);
            }
        });
    }

    /**
     * Remove zoom controls for a canvas
     * @param {string} canvasId - Canvas ID
     */
    removeZoomControls(canvasId) {
        const panel = document.querySelector(`.zoom-controls[data-canvas="${canvasId}"]`);
        if (panel) {
            panel.remove();
        }
        this.zoomLevels.delete(canvasId);
    }
}

// Create global instance
window.STEMZoomControls = window.STEMZoomControls || new STEMZoomControls();
