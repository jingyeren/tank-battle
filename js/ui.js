/**
 * UI overlay and HUD management
 */
const UI = {
    overlay: document.getElementById('overlay'),
    title: document.getElementById('title'),
    subtitle: document.getElementById('subtitle'),
    hint: document.getElementById('hint'),

    showStart() {
        this.overlay.classList.remove('hidden');
        this.title.textContent = '坦克大战';
        this.subtitle.textContent = '按空格键开始';
        this.hint.textContent = 'WASD / 方向键移动，空格射击，P 暂停';
    },

    showPaused() {
        this.overlay.classList.remove('hidden');
        this.title.textContent = '暂停';
        this.subtitle.textContent = '按 P 继续';
        this.hint.textContent = '';
    },

    showGameOver(score) {
        this.overlay.classList.remove('hidden');
        this.title.textContent = '游戏结束';
        this.subtitle.textContent = `最终得分：${score}`;
        this.hint.textContent = '按 R 重新开始';
    },

    hide() {
        this.overlay.classList.add('hidden');
    },

    drawHUD(ctx, score, lives, health, wave) {
        ctx.save();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 18px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`得分: ${score}`, 15, 28);
        ctx.fillText(`生命: ${lives}`, 15, 52);
        ctx.fillText(`波次: ${wave}`, 15, 76);

        // Health bar near top-right
        const barW = 150;
        const barH = 14;
        const x = ctx.canvas.width - barW - 15;
        const y = 15;
        ctx.fillStyle = '#333';
        ctx.fillRect(x, y, barW, barH);
        ctx.fillStyle = health > 50 ? '#0f0' : health > 25 ? '#ff0' : '#f00';
        ctx.fillRect(x, y, barW * (health / 100), barH);
        ctx.strokeStyle = '#fff';
        ctx.strokeRect(x, y, barW, barH);
        ctx.fillStyle = '#fff';
        ctx.font = '12px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HP', x - 18, y + 11);

        ctx.restore();
    }
};
