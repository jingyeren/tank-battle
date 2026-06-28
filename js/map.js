/**
 * Game map with walls and collision helpers
 */
class GameMap {
    constructor(width, height, tileSize) {
        this.width = width;
        this.height = height;
        this.tileSize = tileSize;
        this.cols = Math.floor(width / tileSize);
        this.rows = Math.floor(height / tileSize);
        this.walls = [];
        this.generate();
    }

    generate() {
        // Initialize empty grid
        this.grid = Array(this.rows).fill(null).map(() => Array(this.cols).fill(0));

        // Build border walls
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (r === 0 || r === this.rows - 1 || c === 0 || c === this.cols - 1) {
                    this.grid[r][c] = 1;
                }
            }
        }

        // Random inner walls, avoiding player spawn area
        const safeRows = [1, 2, 3];
        const safeCols = [1, 2, 3];

        for (let r = 2; r < this.rows - 2; r++) {
            for (let c = 2; c < this.cols - 2; c++) {
                if (safeRows.includes(r) && safeCols.includes(c)) continue;
                if (Math.random() < 0.12) {
                    this.grid[r][c] = 1;
                }
            }
        }

        // Build wall rectangles list for efficient rendering
        this.walls = [];
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.grid[r][c] === 1) {
                    this.walls.push({
                        x: c * this.tileSize,
                        y: r * this.tileSize,
                        w: this.tileSize,
                        h: this.tileSize
                    });
                }
            }
        }
    }

    isWall(x, y, radius = 0) {
        const points = [
            { x: x - radius, y: y - radius },
            { x: x + radius, y: y - radius },
            { x: x - radius, y: y + radius },
            { x: x + radius, y: y + radius }
        ];

        for (const p of points) {
            const c = Math.floor(p.x / this.tileSize);
            const r = Math.floor(p.y / this.tileSize);
            if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
                if (this.grid[r][c] === 1) return true;
            }
        }
        return false;
    }

    rectCollidesWall(rect) {
        const startC = Math.floor(rect.x / this.tileSize);
        const endC = Math.floor((rect.x + rect.w) / this.tileSize);
        const startR = Math.floor(rect.y / this.tileSize);
        const endR = Math.floor((rect.y + rect.h) / this.tileSize);

        for (let r = startR; r <= endR; r++) {
            for (let c = startC; c <= endC; c++) {
                if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
                    if (this.grid[r][c] === 1) return true;
                }
            }
        }
        return false;
    }

    draw(ctx) {
        ctx.fillStyle = '#555';
        for (const w of this.walls) {
            ctx.fillRect(w.x, w.y, w.w, w.h);
            // Slight border for tile look
            ctx.strokeStyle = '#444';
            ctx.strokeRect(w.x, w.y, w.w, w.h);
        }
    }
}
