/**
 * Main game engine
 */
const Game = {
    canvas: document.getElementById('gameCanvas'),
    ctx: null,
    state: 'start', // start, playing, paused, gameover
    width: 800,
    height: 600,
    map: null,
    player: null,
    bullets: null,
    enemies: null,
    particles: null,
    score: 0,
    highScore: 0,

    init() {
        this.ctx = this.canvas.getContext('2d');
        Input.init();
        this.reset();
        UI.showStart();
        requestAnimationFrame(() => this.loop());
    },

    reset() {
        this.map = new GameMap(this.width, this.height, 40);
        this.player = new Player(80, 80);
        this.bullets = new BulletManager();
        this.enemies = new EnemyManager();
        this.particles = new ParticleSystem();
        this.score = 0;
    },

    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    },

    update() {
        if (this.state === 'start') {
            if (Input.wasPressed('Space')) {
                this.startGame();
            }
            return;
        }

        if (this.state === 'gameover') {
            if (Input.wasPressed('KeyR')) {
                this.reset();
                this.state = 'start';
                UI.showStart();
            }
            return;
        }

        if (Input.wasPressed('KeyP')) {
            this.state = this.state === 'paused' ? 'playing' : 'paused';
            if (this.state === 'paused') UI.showPaused();
            else UI.hide();
        }

        if (this.state !== 'playing') return;

        this.player.update(this.map, this.bullets);
        this.bullets.update(this.map);
        this.enemies.update(this.player, this.map, this.bullets, this.particles);
        this.particles.update();

        this.checkCollisions();

        if (this.player.lives <= 0) {
            this.state = 'gameover';
            if (this.score > this.highScore) this.highScore = this.score;
            UI.showGameOver(this.score);
        }
    },

    startGame() {
        this.reset();
        this.state = 'playing';
        UI.hide();
    },

    checkCollisions() {
        // Player bullets hitting enemies
        for (const b of this.bullets.bullets) {
            if (!b.active || !b.isPlayer) continue;
            for (const e of this.enemies.enemies) {
                if (!e.active) continue;
                const dist = Math.hypot(b.x - e.x, b.y - e.y);
                if (dist < e.radius + b.radius) {
                    b.active = false;
                    if (e.takeDamage(b.damage)) {
                        this.score += e.score;
                    }
                    break;
                }
            }
        }

        // Enemy bullets hitting player
        for (const b of this.bullets.bullets) {
            if (!b.active || b.isPlayer) continue;
            const dist = Math.hypot(b.x - this.player.x, b.y - this.player.y);
            if (dist < this.player.radius + b.radius) {
                b.active = false;
                if (this.player.takeDamage(b.damage)) {
                    this.particles.explode(this.player.x, this.player.y, 25, this.player.color);
                }
                break;
            }
        }

        // Enemy tanks ramming player
        for (const e of this.enemies.enemies) {
            if (!e.active) continue;
            const dist = Math.hypot(e.x - this.player.x, e.y - this.player.y);
            if (dist < e.radius + this.player.radius) {
                if (this.player.takeDamage(2)) {
                    this.particles.explode(this.player.x, this.player.y, 25, this.player.color);
                }
            }
        }
    },

    draw() {
        // Clear background
        this.ctx.fillStyle = '#2b2b2b';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.map.draw(this.ctx);
        this.bullets.draw(this.ctx);
        this.enemies.draw(this.ctx);
        this.player.draw(this.ctx);
        this.particles.draw(this.ctx);

        if (this.state === 'playing' || this.state === 'paused') {
            UI.drawHUD(this.ctx, this.score, this.player.lives, this.player.health, this.enemies.wave);
        }
    }
};

// Start the game when page loads
window.addEventListener('load', () => {
    Game.init();
});
