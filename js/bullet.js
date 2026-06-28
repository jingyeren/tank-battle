/**
 * Bullet logic
 */
class Bullet {
    constructor(x, y, angle, speed, damage, isPlayer) {
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.radius = 3;
        this.damage = damage;
        this.isPlayer = isPlayer;
        this.active = true;
        this.bounces = 0;
    }

    update(map) {
        if (!this.active) return;

        this.x += this.vx;
        this.y += this.vy;

        // Boundary check
        if (this.x < 0 || this.x > map.width || this.y < 0 || this.y > map.height) {
            this.active = false;
            return;
        }

        // Wall collision
        if (map.isWall(this.x, this.y, this.radius)) {
            this.active = false;
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.fillStyle = this.isPlayer ? '#ffff00' : '#ff4444';
        ctx.shadowBlur = 6;
        ctx.shadowColor = ctx.fillStyle;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class BulletManager {
    constructor() {
        this.bullets = [];
    }

    add(bullet) {
        this.bullets.push(bullet);
    }

    update(map) {
        for (const b of this.bullets) {
            b.update(map);
        }
        this.bullets = this.bullets.filter(b => b.active);
    }

    draw(ctx) {
        for (const b of this.bullets) {
            b.draw(ctx);
        }
    }
}
