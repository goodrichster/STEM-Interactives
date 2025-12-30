/**
 * Shared Mathematical Utilities for STEM-Interactives
 * Common mathematical functions and calculations used across modules
 */

class STEMMathUtils {
    constructor() {
        this.EPSILON = 1e-10; // For floating point comparisons
    }

    /**
     * Check if two floating point numbers are approximately equal
     * @param {number} a - First number
     * @param {number} b - Second number
     * @param {number} epsilon - Tolerance (optional)
     * @returns {boolean} True if numbers are approximately equal
     */
    isApproximatelyEqual(a, b, epsilon = this.EPSILON) {
        return Math.abs(a - b) < epsilon;
    }

    /**
     * Safely divide two numbers, handling division by zero
     * @param {number} numerator - Numerator
     * @param {number} denominator - Denominator
     * @returns {number|null} Result or null if division by zero
     */
    safeDivide(numerator, denominator) {
        if (Math.abs(denominator) < this.EPSILON) {
            return null; // Division by zero
        }
        return numerator / denominator;
    }

    /**
     * Clamp a value between min and max
     * @param {number} value - Value to clamp
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Clamped value
     */
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    /**
     * Linear interpolation between two values
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor (0-1)
     * @returns {number} Interpolated value
     */
    lerp(a, b, t) {
        return a + (b - a) * this.clamp(t, 0, 1);
    }

    /**
     * Convert degrees to radians
     * @param {number} degrees - Angle in degrees
     * @returns {number} Angle in radians
     */
    degreesToRadians(degrees) {
        return degrees * Math.PI / 180;
    }

    /**
     * Convert radians to degrees
     * @param {number} radians - Angle in radians
     * @returns {number} Angle in degrees
     */
    radiansToDegrees(radians) {
        return radians * 180 / Math.PI;
    }

    /**
     * Calculate the greatest common divisor of two numbers
     * @param {number} a - First number
     * @param {number} b - Second number
     * @returns {number} Greatest common divisor
     */
    gcd(a, b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b !== 0) {
            const temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    /**
     * Calculate the least common multiple of two numbers
     * @param {number} a - First number
     * @param {number} b - Second number
     * @returns {number} Least common multiple
     */
    lcm(a, b) {
        return Math.abs(a * b) / this.gcd(a, b);
    }

    /**
     * Simplify a fraction
     * @param {number} numerator - Numerator
     * @param {number} denominator - Denominator
     * @returns {Object} Simplified fraction {numerator, denominator}
     */
    simplifyFraction(numerator, denominator) {
        const gcdValue = this.gcd(numerator, denominator);
        return {
            numerator: numerator / gcdValue,
            denominator: denominator / gcdValue
        };
    }

    /**
     * Check if a number is prime
     * @param {number} n - Number to check
     * @returns {boolean} True if number is prime
     */
    isPrime(n) {
        if (n < 2) return false;
        if (n === 2) return true;
        if (n % 2 === 0) return false;
        
        for (let i = 3; i <= Math.sqrt(n); i += 2) {
            if (n % i === 0) return false;
        }
        return true;
    }

    /**
     * Calculate factorial of a number
     * @param {number} n - Number (non-negative integer)
     * @returns {number} Factorial
     */
    factorial(n) {
        if (n < 0) throw new Error('Factorial is not defined for negative numbers');
        if (n === 0 || n === 1) return 1;
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    /**
     * Calculate binomial coefficient (n choose k)
     * @param {number} n - Total number of items
     * @param {number} k - Number of items to choose
     * @returns {number} Binomial coefficient
     */
    binomialCoefficient(n, k) {
        if (k > n || k < 0) return 0;
        if (k === 0 || k === n) return 1;
        
        // Use the more efficient formula: n! / (k! * (n-k)!)
        // But calculate it more efficiently to avoid large factorials
        k = Math.min(k, n - k); // Take advantage of symmetry
        
        let result = 1;
        for (let i = 0; i < k; i++) {
            result = result * (n - i) / (i + 1);
        }
        return Math.round(result);
    }

    /**
     * Solve quadratic equation ax² + bx + c = 0
     * @param {number} a - Coefficient of x²
     * @param {number} b - Coefficient of x
     * @param {number} c - Constant term
     * @returns {Object} Solution with discriminant and roots
     */
    solveQuadratic(a, b, c) {
        if (Math.abs(a) < this.EPSILON) {
            throw new Error('Not a quadratic equation (a = 0)');
        }

        const discriminant = b * b - 4 * a * c;
        
        if (discriminant < 0) {
            return {
                discriminant,
                roots: [],
                type: 'no real roots',
                complexRoots: [
                    { real: -b / (2 * a), imaginary: Math.sqrt(-discriminant) / (2 * a) },
                    { real: -b / (2 * a), imaginary: -Math.sqrt(-discriminant) / (2 * a) }
                ]
            };
        } else if (this.isApproximatelyEqual(discriminant, 0)) {
            const root = -b / (2 * a);
            return {
                discriminant,
                roots: [root],
                type: 'one repeated root'
            };
        } else {
            const sqrtDiscriminant = Math.sqrt(discriminant);
            const root1 = (-b + sqrtDiscriminant) / (2 * a);
            const root2 = (-b - sqrtDiscriminant) / (2 * a);
            return {
                discriminant,
                roots: [root1, root2],
                type: 'two distinct roots'
            };
        }
    }

    /**
     * Calculate distance between two points
     * @param {Object} point1 - First point {x, y}
     * @param {Object} point2 - Second point {x, y}
     * @returns {number} Distance
     */
    distance(point1, point2) {
        const dx = point2.x - point1.x;
        const dy = point2.y - point1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Calculate slope between two points
     * @param {Object} point1 - First point {x, y}
     * @param {Object} point2 - Second point {x, y}
     * @returns {number|null} Slope or null if vertical line
     */
    slope(point1, point2) {
        const dx = point2.x - point1.x;
        if (Math.abs(dx) < this.EPSILON) {
            return null; // Vertical line
        }
        return (point2.y - point1.y) / dx;
    }

    /**
     * Format a number to a specified number of decimal places
     * @param {number} num - Number to format
     * @param {number} decimals - Number of decimal places
     * @returns {string} Formatted number
     */
    formatNumber(num, decimals = 2) {
        if (!isFinite(num)) return num.toString();
        
        // Round to avoid floating point precision issues
        const factor = Math.pow(10, decimals);
        const rounded = Math.round(num * factor) / factor;
        
        return rounded.toFixed(decimals).replace(/\.?0+$/, '');
    }

    /**
     * Calculate statistical measures for an array of numbers
     * @param {number[]} data - Array of numbers
     * @returns {Object} Statistical measures
     */
    calculateStatistics(data) {
        if (!data || data.length === 0) {
            throw new Error('Data array cannot be empty');
        }

        const sorted = [...data].sort((a, b) => a - b);
        const n = data.length;
        const sum = data.reduce((acc, val) => acc + val, 0);
        const mean = sum / n;
        
        // Calculate variance and standard deviation
        const variance = data.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / n;
        const standardDeviation = Math.sqrt(variance);
        
        // Calculate median
        let median;
        if (n % 2 === 0) {
            median = (sorted[n/2 - 1] + sorted[n/2]) / 2;
        } else {
            median = sorted[Math.floor(n/2)];
        }
        
        // Calculate mode (most frequent value)
        const frequency = {};
        let maxFreq = 0;
        let modes = [];
        
        data.forEach(val => {
            frequency[val] = (frequency[val] || 0) + 1;
            if (frequency[val] > maxFreq) {
                maxFreq = frequency[val];
                modes = [val];
            } else if (frequency[val] === maxFreq && !modes.includes(val)) {
                modes.push(val);
            }
        });

        return {
            count: n,
            sum,
            mean,
            median,
            mode: modes.length === n ? null : modes, // No mode if all values are unique
            variance,
            standardDeviation,
            min: sorted[0],
            max: sorted[n - 1],
            range: sorted[n - 1] - sorted[0]
        };
    }
}

// Create global instance
window.STEMMathUtils = window.STEMMathUtils || new STEMMathUtils();
