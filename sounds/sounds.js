/**
 * Sounds & Musical Frequencies Module
 * Interactive exploration of sound waves and musical notes
 */

// Audio context for sound generation
let audioContext = null;
let oscillator = null;
let gainNode = null;

// Canvas context for visualization
const canvasContexts = {};

// Initialize the module
window.Sounds = {
    init: function() {
        this.initializeAudio();
        this.initializeCanvas();
        this.setupEventListeners();
        this.updateVisualization();
    },
    
    // Initialize Web Audio API
    initializeAudio: function() {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            gainNode = audioContext.createGain();
            gainNode.connect(audioContext.destination);
            gainNode.gain.value = 0.1; // Set volume to 10% to prevent ear damage
        } catch (e) {
            console.error('Web Audio API is not supported in this browser', e);
        }
    },
    
    // Initialize canvas for visualization
    initializeCanvas: function() {
        const canvas = document.getElementById('soundCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvasContexts.soundCanvas = ctx;
        
        // Set canvas size based on parent container
        canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : 600;
        canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : 400;
        
        this.drawGrid(ctx, canvas);
    },
    
    // Set up event listeners
    setupEventListeners: function() {
        // Update frequency when note selection changes
        const noteSelect = document.getElementById('noteSelect');
        if (noteSelect) {
            noteSelect.addEventListener('change', () => {
                const frequencies = {
                    'C4': 261.63,
                    'D4': 293.66,
                    'E4': 329.63,
                    'F4': 349.23,
                    'G4': 392.00,
                    'A4': 440.00,
                    'B4': 493.88,
                    'C5': 523.25
                };
                
                const frequencyInput = document.getElementById('frequencyInput');
                if (frequencyInput) {
                    frequencyInput.value = frequencies[noteSelect.value] || 261.63;
                    this.updateVisualization();
                }
            });
        }
        
        // Update note selection when frequency changes manually
        const frequencyInput = document.getElementById('frequencyInput');
        if (frequencyInput) {
            frequencyInput.addEventListener('input', () => {
                this.updateVisualization();
            });
        }
    },
    
    // Draw coordinate grid
    drawGrid: function(ctx, canvas) {
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, width, height);
        
        // Draw background
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, width, height);
        
        // Draw grid lines
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;
        
        // Vertical grid lines (time axis)
        for (let x = 0; x <= width; x += width / 20) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        // Horizontal grid lines (amplitude axis)
        for (let y = 0; y <= height; y += height / 10) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        
        // Draw center line (zero amplitude)
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
        
        ctx.restore();
    },
    
    // Update visualization based on current settings
    updateVisualization: function() {
        const canvas = document.getElementById('soundCanvas');
        if (!canvas) return;
        
        const ctx = canvasContexts.soundCanvas;
        if (!ctx) return;
        
        this.drawGrid(ctx, canvas);
        
        // Get current settings
        const frequencyInput = document.getElementById('frequencyInput');
        const waveTypeSelect = document.getElementById('waveType');
        
        const frequency = parseFloat(frequencyInput?.value) || 261.63;
        const waveType = waveTypeSelect?.value || 'sine';
        
        // Draw wave
        this.drawWave(ctx, canvas, frequency, waveType);
        
        // Update info panel
        this.updateInfoPanel(frequency, waveType);
    },
    
    // Draw wave on canvas
    drawWave: function(ctx, canvas, frequency, waveType) {
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.save();
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        // Draw one cycle of the wave (scaled to fit)
        const samples = 500;
        const amplitude = height / 4; // Wave amplitude
        
        for (let i = 0; i <= samples; i++) {
            const x = (i / samples) * width;
            let y;
            
            // Normalize x to [0, 2π] for one cycle
            const t = (i / samples) * 2 * Math.PI;
            
            // Calculate y based on wave type
            switch (waveType) {
                case 'sine':
                    y = Math.sin(t);
                    break;
                case 'square':
                    y = Math.sin(t) >= 0 ? 1 : -1;
                    break;
                case 'sawtooth':
                    y = (2 / Math.PI) * (t % (2 * Math.PI) - Math.PI);
                    break;
                case 'triangle':
                    const triPhase = t % (2 * Math.PI);
                    if (triPhase < Math.PI / 2) {
                        y = (2 / Math.PI) * triPhase;
                    } else if (triPhase < 3 * Math.PI / 2) {
                        y = 2 - (2 / Math.PI) * triPhase;
                    } else {
                        y = -2 + (2 / Math.PI) * triPhase;
                    }
                    break;
                default:
                    y = Math.sin(t);
            }
            
            // Convert to canvas coordinates
            const canvasY = height / 2 - y * amplitude;
            
            if (i === 0) {
                ctx.moveTo(x, canvasY);
            } else {
                ctx.lineTo(x, canvasY);
            }
        }
        
        ctx.stroke();
        ctx.restore();
        
        // Draw frequency label
        ctx.save();
        ctx.fillStyle = '#333';
        ctx.font = '16px Arial';
        ctx.fillText(`${frequency.toFixed(2)} Hz - ${waveType.charAt(0).toUpperCase() + waveType.slice(1)} Wave`, 20, 30);
        ctx.restore();
    },
    
    // Update information panel
    updateInfoPanel: function(frequency, waveType) {
        const infoDiv = document.getElementById('soundInfo');
        if (!infoDiv) return;
        
        // Calculate period in milliseconds
        const period = (1 / frequency) * 1000;
        
        // Calculate wavelength in air (assuming speed of sound = 343 m/s)
        const wavelength = 343 / frequency;
        
        infoDiv.innerHTML = `
            <div><strong>Frequency:</strong> ${frequency.toFixed(2)} Hz</div>
            <div><strong>Period:</strong> ${period.toFixed(2)} ms</div>
            <div><strong>Wavelength:</strong> ${wavelength.toFixed(2)} m</div>
            <div><strong>Wave Type:</strong> ${waveType.charAt(0).toUpperCase() + waveType.slice(1)}</div>
            <div><strong>Note:</strong> ${this.getNoteName(frequency)}</div>
        `;
    },
    
    // Get note name from frequency
    getNoteName: function(frequency) {
        // A4 = 440 Hz is our reference point
        const A4 = 440;
        const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
        
        // Calculate how many half steps away from A4
        const halfSteps = Math.round(12 * Math.log2(frequency / A4));
        
        // Calculate note index (0-11)
        let noteIndex = (9 + halfSteps) % 12; // A is index 9
        if (noteIndex < 0) noteIndex += 12;
        
        // Calculate octave
        const octave = Math.floor((12 + 9 + halfSteps) / 12);
        
        return `${noteNames[noteIndex]}${octave}`;
    },
    
    // Play sound
    playSound: function() {
        if (!audioContext) {
            console.error('Audio context not initialized');
            return;
        }
        
        // Stop any currently playing sound
        this.stopSound();
        
        // Get current settings
        const frequencyInput = document.getElementById('frequencyInput');
        const waveTypeSelect = document.getElementById('waveType');
        
        const frequency = parseFloat(frequencyInput?.value) || 261.63;
        const waveType = waveTypeSelect?.value || 'sine';
        
        try {
            // Create oscillator
            oscillator = audioContext.createOscillator();
            oscillator.type = waveType;
            oscillator.frequency.value = frequency;
            
            // Connect to gain node and start
            oscillator.connect(gainNode);
            oscillator.start();
        } catch (e) {
            console.error('Error playing sound:', e);
        }
    },
    
    // Stop sound
    stopSound: function() {
        if (oscillator) {
            try {
                oscillator.stop();
                oscillator.disconnect();
                oscillator = null;
            } catch (e) {
                console.error('Error stopping sound:', e);
            }
        }
    }
};

// Clean up audio resources when page is unloaded
window.addEventListener('beforeunload', function() {
    if (window.Sounds) {
        window.Sounds.stopSound();
    }
    
    if (audioContext) {
        try {
            audioContext.close();
        } catch (e) {
            console.error('Error closing audio context:', e);
        }
    }
});