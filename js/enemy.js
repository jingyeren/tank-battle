/**
 * Enemy tank with simple AI
 */
class Enemy {
    constructor(x, y, type = 'basic') {
        this.x = x;
        this.y = y;
        this.type = type;
        this.angle = Math.random() * Math.PI * 2;
        this.width = 26;
        this.height = 26;
        this.radius = 13;

        switch (type) {
            case 'fast':
                this.speed = 2.2;
                this.maxHealth = 40;
                this.color = '#ff9500';
                this.score = 20;
                break;
            case 'heavy':
                this.speed = 1.0;
                this.maxHealth = 120;
                this.color = '#b03a5b';
                this.score = 30;
                break;
            default:
                this.speed = 1.5;
                this.maxHealth = 60;
                this.color = '#e74c3c';
                this.score = 10;
        }

        this.health = this.maxHealth;
        this.cooldown = Math.floor(Math.random() * 60);
        this.cooldownMax = type === 'fast' ? 50 : 80;
        this.active = true;
    }

    update(player, map, bullets) {
        if (!this.active) return;

        // Simple AI: rotate toward player
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const targetAngle = Math.atan2(dy, dx);

        let angleDiff = targetAngle - this.angle;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        if (angleDiff > 0.05) this.angle += 0.03;
        else if (angleDiff < -0.05) this.angle -= 0.03;

        // Move toward player if far enough
        const dist = Math.hypot(dx, dy);
        if (dist > 120) {
            const moveX = Math.cos(this.angle) * this.speed;
            const moveY = Math.sin(this.angle) * this.speed;

            if (!map.rectCollidesWall({
                x: this.x + moveX - this.width / 2,
                y: this.y - this.height / 2,
                w: this.width,
                h: this.height
            })) {
                this.x += moveX;
            }
            if (!map.rectCollidesWall({
                x: this.x - this.width / 2,
                y: this.y + moveY - this.height / 2,
                w: this.width,
                h: this.height
            })) {
                this.y += moveY;
            }
        }

        // Shoot at player
        this.cooldown--;
        if (this.cooldown <= 0 && dist < 350 && Math.abs(angleDiff) < 0.3) {
            this.shoot(bullets);
            this.cooldown = this.cooldownMax;
        }

        // Bounds
        this.x = Math.max(this.radius, Math.min(map.width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(map.height - this.radius, this.y));
    }

    shoot(bullets) {
        const barrelLen = 18;
        const bx = this.x + Math.cos(this.angle) * barrelLen;
        const by = this.y + Math.sin(this.angle) * barrelLen;
        bullets.add(new Bullet(bx, by, this.angle, 5, 15, false));
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.active = false;
            return true;
        }
        return false;
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        ctx.fillStyle = '#8b0000';
        ctx.fillRect(-this.width / 2 - 2, -this.height / 2 + 2, 2, this.height - 4);
        ctx.fillRect(this.width / 2, -this.height / 2 + 2, 2, this.height - 4);

        ctx.fillStyle = '#fff';
        ctx.fillRect(0, -3, 20, 6);

        ctx.restore();

        // Health bar
        const barW = 26;
        const barH = 3;
        const x = this.x - barW / 2;
        const y = this.y - this.height / 2 - 8;
        ctx.fillStyle = '#333';
        ctx.fillRect(x, y, barW, barH);
        ctx.fillStyle = '#f00';
        ctx.fillRect(x, y, barW * (this.health / this.maxHealth), barH);
    }
}

class EnemyManager {
    constructor() {
        this.enemies = [];
        this.spawnTimer = 0;
        this.spawnInterval = 150;
        this.wave = 1;
        this.kills = 0;
    }

    update(player, map, bullets, particles) {
        // Spawn enemies
        this.spawnTimer--;
        if (this.spawnTimer <= 0) {
            this.spawn(map);
            this.spawnTimer = Math.max(60, this.spawnInterval - this.wave * 10);
        }

        for (const e of this.enemies) {
            e.update(player, map, bullets);
        }

        // Remove dead
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            if (!this.enemies[i].active) {
                particles.explode(this.enemies[i].x, this.enemies[i].y, 15, this.enemies[i].color);
                this.kills++;
                if (this.kills % 5 === 0) this.wave++;
                this.enemies.splice(i, 1);
            }
        }
    }

    spawn(map) {
        let x, y;
        let attempts = 0;
        do {
            x = Math.random() * (map.width - 100) + 50;
            y = Math.random() * (map.height - 100) + 50;
            attempts++;
        } while (map.isWall(x, y, 20) && attempts < 50);

        const r = Math.random();
        let type = 'basic';
        if (r < 0.15 + this.wave * 0.02) type = 'fast';
        else if (r < 0.25 + this.wave * 0.02) type = 'heavy';

        this.enemies.push(new Enemy(x, y, type));
    }

    draw(ctx) {
        for (const e of this.enemies) {
            e.draw(ctx);
        }
    }

    reset() {
        this.enemies = [];
        this.spawnTimer = 0;
        this.spawnInterval = 150;
        this.wave = 1;
        this.kills = 0;
    }
}
