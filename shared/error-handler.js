/**
 * Shared Error Handling Utilities for STEM-Interactives
 * Provides consistent error handling across all modules
 */

class STEMErrorHandler {
    constructor() {
        this.errorLog = [];
        this.debugMode = false;
    }

    /**
     * Handle DOM element not found errors
     * @param {string} elementId - The ID of the missing element
     * @param {string} context - The context where the error occurred
     * @param {string} displayElementId - Element to show user-friendly message (optional)
     */
    handleMissingElement(elementId, context = 'operation', displayElementId = null) {
        const userMessage = `Unable to find required interface element. Please refresh the page and try again.`;
        const developerMessage = `Element with ID "${elementId}" not found in ${context}`;
        
        this.logError(developerMessage, 'MISSING_ELEMENT');
        
        if (displayElementId) {
            this.showUserError(userMessage, displayElementId);
        }
        
        if (this.debugMode) {
            console.error(developerMessage);
        }
    }

    /**
     * Handle mathematical calculation errors
     * @param {Error} error - The error object
     * @param {string} operation - The mathematical operation being performed
     * @param {string} displayElementId - Element to show user-friendly message (optional)
     */
    handleCalculationError(error, operation = 'calculation', displayElementId = null) {
        const userMessage = `Invalid input for ${operation}. Please check your values and try again.`;
        const developerMessage = `Calculation error in ${operation}: ${error.message}`;
        
        this.logError(developerMessage, 'CALCULATION_ERROR', error);
        
        if (displayElementId) {
            this.showUserError(userMessage, displayElementId);
        }
        
        if (this.debugMode) {
            console.error(developerMessage, error);
        }
    }

    /**
     * Handle canvas/rendering errors
     * @param {Error} error - The error object
     * @param {string} context - The rendering context
     * @param {string} displayElementId - Element to show user-friendly message (optional)
     */
    handleRenderingError(error, context = 'rendering', displayElementId = null) {
        const userMessage = `Unable to display visualization. Please refresh the page and try again.`;
        const developerMessage = `Rendering error in ${context}: ${error.message}`;
        
        this.logError(developerMessage, 'RENDERING_ERROR', error);
        
        if (displayElementId) {
            this.showUserError(userMessage, displayElementId);
        }
        
        if (this.debugMode) {
            console.error(developerMessage, error);
        }
    }

    /**
     * Handle input validation errors
     * @param {string} inputName - Name of the invalid input
     * @param {string} expectedFormat - Expected format description
     * @param {string} displayElementId - Element to show user-friendly message (optional)
     */
    handleInputError(inputName, expectedFormat, displayElementId = null) {
        const userMessage = `Invalid ${inputName}. Expected: ${expectedFormat}`;
        const developerMessage = `Input validation failed for ${inputName}: expected ${expectedFormat}`;
        
        this.logError(developerMessage, 'INPUT_ERROR');
        
        if (displayElementId) {
            this.showUserError(userMessage, displayElementId);
        }
    }

    /**
     * Show user-friendly error message in UI
     * @param {string} message - User-friendly error message
     * @param {string} elementId - ID of element to display message in
     */
    showUserError(message, elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = `<div class="error-message" style="color: #e74c3c; padding: 10px; border: 1px solid #e74c3c; border-radius: 5px; background-color: #fdf2f2; margin: 10px 0;">
                <strong>⚠️ Error:</strong> ${message}
            </div>`;
        }
    }

    /**
     * Clear error message from UI
     * @param {string} elementId - ID of element to clear
     */
    clearError(elementId) {
        const element = document.getElementById(elementId);
        if (element && element.querySelector('.error-message')) {
            const errorMsg = element.querySelector('.error-message');
            errorMsg.remove();
        }
    }

    /**
     * Log error for debugging and analytics
     * @param {string} message - Error message
     * @param {string} type - Error type
     * @param {Error} error - Original error object (optional)
     */
    logError(message, type = 'GENERAL', error = null) {
        const errorEntry = {
            timestamp: new Date().toISOString(),
            type: type,
            message: message,
            stack: error ? error.stack : null,
            url: window.location.href,
            userAgent: navigator.userAgent
        };
        
        this.errorLog.push(errorEntry);
        
        // Keep only last 50 errors to prevent memory issues
        if (this.errorLog.length > 50) {
            this.errorLog.shift();
        }
    }

    /**
     * Wrap a function with error handling
     * @param {Function} fn - Function to wrap
     * @param {string} context - Context description for errors
     * @param {string} displayElementId - Element to show errors (optional)
     * @returns {Function} Wrapped function
     */
    wrapFunction(fn, context, displayElementId = null) {
        return (...args) => {
            try {
                return fn.apply(this, args);
            } catch (error) {
                this.handleCalculationError(error, context, displayElementId);
                return null;
            }
        };
    }

    /**
     * Enable or disable debug mode
     * @param {boolean} enabled - Whether to enable debug mode
     */
    setDebugMode(enabled) {
        this.debugMode = enabled;
    }

    /**
     * Get error log for debugging
     * @returns {Array} Array of error entries
     */
    getErrorLog() {
        return [...this.errorLog];
    }

    /**
     * Clear error log
     */
    clearErrorLog() {
        this.errorLog = [];
    }
}

// Create global instance
window.STEMErrorHandler = window.STEMErrorHandler || new STEMErrorHandler();

// Enable debug mode in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.STEMErrorHandler.setDebugMode(true);
}
