class PixelArtApp {
    constructor() {
        this.gridSize = 24;
        this.currentColor = '#2D3748';
        this.currentTool = 'pen';
        this.isMouseDown = false;
        this.pixels = new Map();

        this.initializeElements();
        this.createGrid();
        this.bindEvents();
    }

    initializeElements() {
        this.pixelGrid = document.getElementById('pixel-grid');
        this.colorButtons = document.querySelectorAll('.color-btn');
        this.customColorPicker = document.getElementById('custom-color');
        this.penTool = document.getElementById('pen-tool');
        this.eraserTool = document.getElementById('eraser-tool');
        this.fillTool = document.getElementById('fill-tool');
        this.clearBtn = document.getElementById('clear-btn');
        this.exportBtn = document.getElementById('export-btn');
        this.gridSizeSelect = document.getElementById('grid-size');
        this.toggleGridBtn = document.getElementById('toggle-grid');
        this.showGrid = true;
    }

    createGrid() {
        this.pixelGrid.innerHTML = '';
        this.pixelGrid.style.gridTemplateColumns = `repeat(${this.gridSize}, 1fr)`;

        for (let i = 0; i < this.gridSize * this.gridSize; i++) {
            const pixel = document.createElement('div');
            pixel.className = 'pixel';
            pixel.dataset.index = i;

            // Restore saved color if exists
            const savedColor = this.pixels.get(i);
            if (savedColor) {
                pixel.style.backgroundColor = savedColor;
            }

            this.pixelGrid.appendChild(pixel);
        }

        // Update pixel size for different grid sizes
        const pixelSize = this.gridSize <= 16 ? '20px' :
                         this.gridSize <= 24 ? '18px' :
                         this.gridSize <= 32 ? '15px' : '10px';

        document.querySelectorAll('.pixel').forEach(pixel => {
            pixel.style.width = pixelSize;
            pixel.style.height = pixelSize;
        });
    }

    bindEvents() {
        // Color picker events
        this.colorButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.currentColor = e.target.dataset.color;
                this.colorButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        this.customColorPicker.addEventListener('input', (e) => {
            this.currentColor = e.target.value;
            this.colorButtons.forEach(b => b.classList.remove('active'));
        });

        // Tool events
        this.penTool.addEventListener('click', () => {
            this.currentTool = 'pen';
            this.updateActiveTool();
        });

        this.eraserTool.addEventListener('click', () => {
            this.currentTool = 'eraser';
            this.updateActiveTool();
        });

        this.fillTool.addEventListener('click', () => {
            this.currentTool = 'fill';
            this.updateActiveTool();
        });

        // Action events
        this.clearBtn.addEventListener('click', () => this.clearGrid());
        this.exportBtn.addEventListener('click', () => this.exportArt());
        this.gridSizeSelect.addEventListener('change', (e) => this.changeGridSize(e.target.value));
        this.toggleGridBtn.addEventListener('click', () => this.toggleGridLines());

        // Canvas events
        this.pixelGrid.addEventListener('mousedown', (e) => this.handlePixelInteraction(e));
        this.pixelGrid.addEventListener('mousemove', (e) => {
            if (this.isMouseDown) this.handlePixelInteraction(e);
        });

        document.addEventListener('mouseup', () => {
            this.isMouseDown = false;
        });

        // Prevent default drag behavior
        this.pixelGrid.addEventListener('dragstart', (e) => e.preventDefault());
    }

    handlePixelInteraction(e) {
        const pixel = e.target.closest('.pixel');
        if (!pixel) return;

        const index = parseInt(pixel.dataset.index);
        this.isMouseDown = true;

        switch (this.currentTool) {
            case 'pen':
                this.drawPixel(index);
                break;
            case 'eraser':
                this.erasePixel(index);
                break;
            case 'fill':
                this.fillArea(index);
                break;
        }
    }

    drawPixel(index) {
        const pixel = document.querySelector(`[data-index="${index}"]`);
        pixel.style.backgroundColor = this.currentColor;
        this.pixels.set(index, this.currentColor);
    }

    erasePixel(index) {
        const pixel = document.querySelector(`[data-index="${index}"]`);
        pixel.style.backgroundColor = 'white';
        this.pixels.delete(index);
    }

    fillArea(startIndex) {
        const targetColor = document.querySelector(`[data-index="${startIndex}"]`).style.backgroundColor;
        if (targetColor === this.currentColor) return;

        const queue = [startIndex];
        const visited = new Set();

        while (queue.length > 0) {
            const index = queue.shift();
            if (visited.has(index)) continue;

            const pixel = document.querySelector(`[data-index="${index}"]`);
            if (pixel.style.backgroundColor === targetColor) {
                pixel.style.backgroundColor = this.currentColor;
                this.pixels.set(index, this.currentColor);

                visited.add(index);

                // Add adjacent pixels to queue
                const neighbors = this.getNeighbors(index);
                queue.push(...neighbors);
            }
        }
    }

    getNeighbors(index) {
        const neighbors = [];
        const row = Math.floor(index / this.gridSize);
        const col = index % this.gridSize;

        // Check all 4 directions
        if (row > 0) neighbors.push(index - this.gridSize); // top
        if (row < this.gridSize - 1) neighbors.push(index + this.gridSize); // bottom
        if (col > 0) neighbors.push(index - 1); // left
        if (col < this.gridSize - 1) neighbors.push(index + 1); // right

        return neighbors;
    }

    clearGrid() {
        this.pixels.clear();
        document.querySelectorAll('.pixel').forEach(pixel => {
            pixel.style.backgroundColor = 'white';
        });
    }

    exportArt() {
        // Create a temporary canvas to export the pixel art
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const pixelSize = 20;
        canvas.width = this.gridSize * pixelSize;
        canvas.height = this.gridSize * pixelSize;

        // Fill with white background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw each pixel
        for (let i = 0; i < this.gridSize * this.gridSize; i++) {
            const color = this.pixels.get(i);
            if (color) {
                const row = Math.floor(i / this.gridSize);
                const col = i % this.gridSize;
                ctx.fillStyle = color;
                ctx.fillRect(col * pixelSize, row * pixelSize, pixelSize, pixelSize);
            }
        }

        // Create download link
        const link = document.createElement('a');
        link.download = `pixel-art-${new Date().getTime()}.png`;
        link.href = canvas.toDataURL();
        link.click();
    }

    changeGridSize(newSize) {
        this.gridSize = parseInt(newSize);
        this.createGrid();
    }

    toggleGridLines() {
        this.showGrid = !this.showGrid;
        const gridElement = document.querySelector('.pixel-grid');
        gridElement.style.background = this.showGrid ? '#e2e8f0' : 'transparent';
        this.toggleGridBtn.textContent = this.showGrid ? 'Hide Grid' : 'Show Grid';
    }

    updateActiveTool() {
        // Remove active class from all tools
        this.penTool.classList.remove('active');
        this.eraserTool.classList.remove('active');
        this.fillTool.classList.remove('active');

        // Add active class to current tool
        switch (this.currentTool) {
            case 'pen':
                this.penTool.classList.add('active');
                break;
            case 'eraser':
                this.eraserTool.classList.add('active');
                break;
            case 'fill':
                this.fillTool.classList.add('active');
                break;
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PixelArtApp();
});
