/**
 * Player tank
 */
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 28;
        this.height = 28;
        this.angle = 0;
        this.speed = 2.8;
        this.rotationSpeed = 0.06;
        this.color = '#4deeea';
        this.maxHealth = 100;
        this.health = this.maxHealth;
        this.radius = 14;
        this.cooldown = 0;
        this.cooldownMax = 18;
        this.lives = 3;
    }

    update(map, bullets) {
        // Rotation
        if (Input.isDown('ArrowLeft') || Input.isDown('KeyA')) {
            this.angle -= this.rotationSpeed;
        }
        if (Input.isDown('ArrowRight') || Input.isDown('KeyD')) {
            this.angle += this.rotationSpeed;
        }

        // Movement
        let moved = false;
        let dx = 0;
        let dy = 0;
        if (Input.isDown('ArrowUp') || Input.isDown('KeyW')) {
            dx = Math.cos(this.angle) * this.speed;
            dy = Math.sin(this.angle) * this.speed;
            moved = true;
        }
        if (Input.isDown('ArrowDown') || Input.isDown('KeyS')) {
            dx = -Math.cos(this.angle) * this.speed * 0.6;
            dy = -Math.sin(this.angle) * this.speed * 0.6;
            moved = true;
        }

        if (moved) {
            const newX = this.x + dx;
            const newY = this.y + dy;
            if (!map.rectCollidesWall({
                x: newX - this.width / 2,
                y: this.y - this.height / 2,
                w: this.width,
                h: this.height
            })) {
                this.x = newX;
            }
            if (!map.rectCollidesWall({
                x: this.x - this.width / 2,
                y: newY - this.height / 2,
                w: this.width,
                h: this.height
            })) {
                this.y = newY;
            }
        }

        // Keep in bounds
        this.x = Math.max(this.radius, Math.min(map.width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(map.height - this.radius, this.y));

        // Shooting
        if (this.cooldown > 0) this.cooldown--;
        if (Input.isDown('Space') && this.cooldown <= 0) {
            this.shoot(bullets);
            this.cooldown = this.cooldownMax;
        }
    }

    shoot(bullets) {
        const barrelLen = 20;
        const bx = this.x + Math.cos(this.angle) * barrelLen;
        const by = this.y + Math.sin(this.angle) * barrelLen;
        bullets.add(new Bullet(bx, by, this.angle, 7, 25, true));
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.lives--;
            this.health = this.maxHealth;
            return true;
        }
        return false;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Tank body
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        // Tank tracks
        ctx.fillStyle = '#2a9d8f';
        ctx.fillRect(-this.width / 2 - 3, -this.height / 2 + 2, 3, this.height - 4);
        ctx.fillRect(this.width / 2, -this.height / 2 + 2, 3, this.height - 4);

        // Barrel
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, -3, 22, 6);

        ctx.restore();

        // Health bar
        this.drawHealthBar(ctx);
    }

    drawHealthBar(ctx) {
        const barW = 30;
        const barH = 4;
        const x = this.x - barW / 2;
        const y = this.y - this.height / 2 - 10;
        ctx.fillStyle = '#333';
        ctx.fillRect(x, y, barW, barH);
        ctx.fillStyle = '#0f0';
        ctx.fillRect(x, y, barW * (this.health / this.maxHealth), barH);
    }
}
